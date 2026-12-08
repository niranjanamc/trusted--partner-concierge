const GA4_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID;

const isValidGa4Id = (id) =>
    typeof id === 'string' && /^G-[A-Z0-9]+$/i.test(id.trim());

let initialized = false;

/**
 * Dynamically load Google Analytics 4 only when a valid VITE_GA4_MEASUREMENT_ID is configured.
 */
export const initAnalytics = () => {
    if (initialized || typeof window === 'undefined' || !isValidGa4Id(GA4_ID)) {
        return;
    }

    const measurementId = GA4_ID.trim();
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
        window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
        send_page_view: false,
        anonymize_ip: true,
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
    initialized = true;
};

/**
 * Send a GA4 page_view event on route transitions.
 */
export const trackPageView = (path, title) => {
    if (!isValidGa4Id(GA4_ID) || typeof window === 'undefined' || typeof window.gtag !== 'function') {
        return;
    }
    window.gtag('event', 'page_view', {
        page_path: path,
        page_title: title || document.title,
        page_location: window.location.href,
    });
};

/**
 * Send a GA4 conversion or engagement event.
 */
export const trackEvent = (eventName, params = {}) => {
    if (!isValidGa4Id(GA4_ID) || typeof window === 'undefined' || typeof window.gtag !== 'function') {
        return;
    }
    window.gtag('event', eventName, params);
};
