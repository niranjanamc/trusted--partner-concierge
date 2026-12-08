const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');
const { spawn } = require('child_process');

const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
    console.error('Error: dist/index.html not found. Run vite build first.');
    process.exit(1);
}

const ROUTES = [
    '/',
    '/corporate-travel',
    '/luxury-concierge',
    '/car-rental',
    '/corporate-events',
    '/flight-booking',
    '/hotels',
    '/visa',
    '/about',
    '/promise',
    '/contact',
    '/privacy',
    '/terms',
];

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.txt': 'text/plain; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
};

function findChromeBinary() {
    const candidates = [
        process.env.CHROME_PATH,
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Chromium.app/Contents/MacOS/Chromium',
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
    ].filter(Boolean);

    return candidates.find((p) => fs.existsSync(p)) || null;
}

function startStaticServer(rootDir, templateHtml) {
    return new Promise((resolve) => {
        const server = http.createServer((req, res) => {
            const urlPath = (req.url || '/').split('?')[0];
            const safeRel = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, '');
            const candidate = path.join(rootDir, safeRel);

            if (urlPath !== '/' && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
                const ext = path.extname(candidate).toLowerCase();
                res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
                fs.createReadStream(candidate).pipe(res);
                return;
            }

            // Serve fresh Vite template for SPA route rendering (avoids reading already-written route HTML)
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(templateHtml);
        });

        server.listen(0, '127.0.0.1', () => {
            const addr = server.address();
            resolve({ server, port: addr.port });
        });
    });
}

function launchChrome(chromePath, userDataDir) {
    return new Promise((resolve, reject) => {
        const args = [
            '--headless=new',
            '--disable-gpu',
            '--no-sandbox',
            '--no-first-run',
            '--no-default-browser-check',
            '--remote-debugging-port=0',
            `--user-data-dir=${userDataDir}`,
            'about:blank',
        ];

        const proc = spawn(chromePath, args, { stdio: ['ignore', 'ignore', 'pipe'] });
        let stderr = '';
        const timer = setTimeout(() => {
            proc.kill('SIGKILL');
            reject(new Error(`Timed out waiting for Chrome DevTools WS URL. stderr: ${stderr}`));
        }, 15000);

        proc.stderr.on('data', (chunk) => {
            stderr += chunk.toString();
            const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
            if (match) {
                clearTimeout(timer);
                resolve({ proc, wsUrl: match[1] });
            }
        });

        proc.on('exit', (code) => {
            clearTimeout(timer);
            if (!stderr.includes('DevTools listening on')) {
                reject(new Error(`Chrome exited early (${code}): ${stderr}`));
            }
        });
    });
}

class CDPClient {
    constructor(wsUrl) {
        this.ws = new WebSocket(wsUrl);
        this.nextId = 1;
        this.pending = new Map();
    }

    async connect() {
        await new Promise((resolve, reject) => {
            this.ws.addEventListener('open', resolve, { once: true });
            this.ws.addEventListener('error', reject, { once: true });
        });
        this.ws.addEventListener('message', (event) => {
            const msg = JSON.parse(event.data);
            if (msg.id && this.pending.has(msg.id)) {
                const { resolve, reject } = this.pending.get(msg.id);
                this.pending.delete(msg.id);
                if (msg.error) {
                    reject(new Error(msg.error.message));
                } else {
                    resolve(msg.result);
                }
            }
        });
    }

    send(method, params = {}, sessionId = undefined) {
        const id = this.nextId++;
        const payload = { id, method, params };
        if (sessionId) payload.sessionId = sessionId;

        return new Promise((resolve, reject) => {
            this.pending.set(id, { resolve, reject });
            this.ws.send(JSON.stringify(payload));
        });
    }

    close() {
        this.ws.close();
    }
}

async function renderRouteWithCDP(cdp, baseUrl, routePath) {
    const expectedCanonical = `https://voyagemonk.com${routePath === '/' ? '/' : routePath}`;
    const targetUrl = `${baseUrl}${routePath}`;
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });

    try {
        await cdp.send('Page.enable', {}, sessionId);
        await cdp.send('Runtime.enable', {}, sessionId);
        await cdp.send('Page.navigate', { url: targetUrl }, sessionId);

        const deadline = Date.now() + 15000;
        let snapshotHtml = null;

        while (Date.now() < deadline) {
            const evalRes = await cdp.send(
                'Runtime.evaluate',
                {
                    expression: `(() => {
                        const root = document.getElementById('root');
                        const h1 = root ? root.querySelector('h1') : null;
                        const canonicals = Array.from(document.querySelectorAll('link[rel="canonical"]'));
                        const hasExpectedCanonical = canonicals.some((el) => !el.hasAttribute('data-static-seo') && el.getAttribute('href') === ${JSON.stringify(expectedCanonical)});
                        if (!h1 || !hasExpectedCanonical) {
                            return null;
                        }
                        // Remove static fallback tags once route-specific SEO tags are mounted
                        document.head.querySelectorAll('[data-static-seo]').forEach((el) => el.remove());
                        document.head.querySelectorAll('[data-rh]').forEach((el) => el.removeAttribute('data-rh'));
                        const titleEl = document.head.querySelector('title');
                        return {
                            title: titleEl ? titleEl.textContent : '',
                            html: '<!doctype html>\\n' + document.documentElement.outerHTML,
                        };
                    })()`,
                    returnByValue: true,
                },
                sessionId
            );

            if (evalRes?.result?.value?.html) {
                snapshotHtml = evalRes.result.value;
                break;
            }
            await new Promise((r) => setTimeout(r, 100));
        }

        if (!snapshotHtml) {
            const debugRes = await cdp.send(
                'Runtime.evaluate',
                {
                    expression: `({
                        url: location.href,
                        h1: document.querySelector('h1')?.textContent || null,
                        bodyText: document.body?.innerText?.slice(0, 400) || null,
                        canonicals: Array.from(document.querySelectorAll('link[rel="canonical"]')).map(el => ({ href: el.getAttribute('href'), rh: el.getAttribute('data-rh') })),
                        titles: Array.from(document.querySelectorAll('title')).map(el => ({ text: el.textContent, rh: el.getAttribute('data-rh') })),
                    })`,
                    returnByValue: true,
                },
                sessionId
            );
            throw new Error(`Timed out waiting for route hydration: ${routePath} -> ${JSON.stringify(debugRes?.result?.value)}`);
        }

        return snapshotHtml;
    } finally {
        await cdp.send('Target.closeTarget', { targetId }).catch(() => {});
    }
}

async function main() {
    const templateHtml = fs.readFileSync(templatePath, 'utf8');
    const chromePath = findChromeBinary();

    if (!chromePath) {
        console.error('[prerender] Error: Chrome/Chromium binary not found. Set CHROME_PATH to enable Option A full-DOM prerendering.');
        process.exit(1);
    }

    const { server, port } = await startStaticServer(distDir, templateHtml);
    const baseUrl = `http://127.0.0.1:${port}`;
    const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vm-prerender-'));

    let chromeProc = null;
    let cdp = null;

    try {
        const chrome = await launchChrome(chromePath, userDataDir);
        chromeProc = chrome.proc;
        cdp = new CDPClient(chrome.wsUrl);
        await cdp.connect();

        for (const routePath of ROUTES) {
            const { title, html } = await renderRouteWithCDP(cdp, baseUrl, routePath);
            if (routePath === '/') {
                fs.writeFileSync(templatePath, html, 'utf8');
                console.log(`[prerender] Rendered / -> index.html (${title})`);
            } else {
                const routeDir = path.join(distDir, routePath.slice(1));
                fs.mkdirSync(routeDir, { recursive: true });
                fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
                console.log(`[prerender] Rendered ${routePath} -> ${routePath.slice(1)}/index.html (${title})`);
            }
        }

        console.log('[prerender] Option A full-DOM static prerendering completed cleanly.');
    } finally {
        if (cdp) cdp.close();
        if (chromeProc) {
            await new Promise((resolve) => {
                chromeProc.once('exit', resolve);
                chromeProc.kill('SIGTERM');
                setTimeout(() => {
                    chromeProc.kill('SIGKILL');
                    resolve();
                }, 2000);
            });
        }
        server.close();
        try {
            fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
        } catch {
            // ignore temp dir cleanup race
        }
    }
}

main().catch((err) => {
    console.error('[prerender] Failed:', err);
    process.exit(1);
});
