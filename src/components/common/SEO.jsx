import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { buildBreadcrumbSchema } from '../../data/seoSchemas';

const DOMAIN = 'https://voyagemonk.com';
const DEFAULT_TITLE = 'VoyageMonk | Corporate Travel & Luxury Concierge India';
const DEFAULT_DESCRIPTION = "Bengaluru corporate travel desk & luxury concierge. Flights, MICE offsites, hotels, chauffeur fleets & visas across India with 17+ years expertise.";
const DEFAULT_IMAGE = `${DOMAIN}/og-voyagemonk.jpg`;

const SEO = ({
    title,
    description = DEFAULT_DESCRIPTION,
    canonicalPath = '',
    ogType = 'website',
    ogImage = DEFAULT_IMAGE,
    noindex = false,
    breadcrumbs = null,
    schema = null,
}) => {
    const fullTitle = !title
        ? DEFAULT_TITLE
        : /voyagemonk/i.test(title)
            ? title
            : `${title} | VoyageMonk`;

    const cleanPath = canonicalPath
        ? (canonicalPath === '/' ? '' : (canonicalPath.startsWith('/') ? canonicalPath.replace(/\/+$/, '') : `/${canonicalPath.replace(/\/+$/, '')}`))
        : '';
    const canonicalUrl = `${DOMAIN}${cleanPath || '/'}`;
    const resolvedOgImage = ogImage.startsWith('http')
        ? ogImage
        : `${DOMAIN}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;

    const schemasToRender = [];
    if (schema) {
        if (Array.isArray(schema)) {
            schemasToRender.push(...schema.filter(Boolean));
        } else {
            schemasToRender.push(schema);
        }
    }
    if (Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
        schemasToRender.push(buildBreadcrumbSchema(breadcrumbs));
    }

    const robotsValue = noindex ? 'noindex, nofollow' : 'index, follow';

    useEffect(() => {
        // Ensure pre-rendered robots/canonical tags don't linger on SPA route transitions (e.g., 404)
        const robotsMetas = Array.from(document.head.querySelectorAll('meta[name="robots"]'));
        if (robotsMetas.length > 1) {
            robotsMetas.slice(0, -1).forEach((el) => el.remove());
        }
        const activeRobots = document.head.querySelector('meta[name="robots"]');
        if (activeRobots && activeRobots.getAttribute('content') !== robotsValue) {
            activeRobots.setAttribute('content', robotsValue);
        }
        if (noindex) {
            document.head.querySelectorAll('link[rel="canonical"]').forEach((el) => el.remove());
        }
    }, [robotsValue, noindex, canonicalUrl]);

    return (
        <Helmet>
            {/* Standard HTML Meta */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta name="robots" content={robotsValue} />
            {!noindex && <link rel="canonical" href={canonicalUrl} />}

            {/* Open Graph Tags */}
            <meta property="og:site_name" content="VoyageMonk" />
            <meta property="og:type" content={ogType} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:image" content={resolvedOgImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />

            {/* Twitter Card Tags */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={resolvedOgImage} />

            {/* Structured Data (JSON-LD) */}
            {schemasToRender.map((s, idx) => (
                <script key={idx} type="application/ld+json">
                    {JSON.stringify(s)}
                </script>
            ))}
        </Helmet>
    );
};

export default SEO;
