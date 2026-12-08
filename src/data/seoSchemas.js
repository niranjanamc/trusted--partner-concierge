/**
 * Structured Data Schemas (JSON-LD) for voyagemonk.com
 * Conforms to schema.org standards for WebSite, TravelAgency, Service, BreadcrumbList, and FAQPage.
 */

const DOMAIN = 'https://voyagemonk.com';

export const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    '@id': `${DOMAIN}/#organization`,
    'name': 'VoyageMonk',
    'legalName': 'VoyageMonk Bleisure Concierge',
    'url': DOMAIN,
    'logo': `${DOMAIN}/favicon.png`,
    'image': `${DOMAIN}/og-voyagemonk.jpg`,
    'description': 'Bengaluru-based B2B corporate travel management partner and bespoke B2C luxury travel concierge backed by over 17 years of hospitality experience across India and worldwide.',
    'telephone': '+919663711398',
    'email': 'info@voyagemonk.com',
    'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'HSR Layout, 5th Sector',
        'addressLocality': 'Bengaluru',
        'addressRegion': 'Karnataka',
        'postalCode': '560102',
        'addressCountry': 'IN',
    },
    'geo': {
        '@type': 'GeoCoordinates',
        'latitude': '12.9116',
        'longitude': '77.6474',
    },
    'openingHoursSpecification': [
        {
            '@type': 'OpeningHoursSpecification',
            'dayOfWeek': [
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
            ],
            'opens': '09:00',
            'closes': '18:00',
        },
    ],
    'contactPoint': [
        {
            '@type': 'ContactPoint',
            'telephone': '+919663711398',
            'email': 'info@voyagemonk.com',
            'contactType': 'customer service',
            'areaServed': ['IN', 'Worldwide'],
            'availableLanguage': ['English', 'Hindi', 'Kannada'],
        },
    ],
    'priceRange': '₹₹₹',
    'sameAs': [
        'https://wa.me/919663711398',
    ],
};

export const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${DOMAIN}/#website`,
    'url': `${DOMAIN}/`,
    'name': 'VoyageMonk',
    'description': 'Corporate Travel Management & Bespoke Luxury Concierge in India.',
    'publisher': {
        '@id': `${DOMAIN}/#organization`,
    },
};

export const buildBreadcrumbSchema = (items) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': items.map((item, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'name': item.name,
        'item': item.path === '/' ? `${DOMAIN}/` : `${DOMAIN}${item.path.startsWith('/') ? item.path : `/${item.path}`}`,
    })),
});

export const buildFaqSchema = (faqs) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
        '@type': 'Question',
        'name': faq.question,
        'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.answer,
        },
    })),
});

export const serviceSchemas = {
    corporateTravel: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': 'Managed Corporate Travel Desk & Executive Travel Management',
        'provider': {
            '@id': `${DOMAIN}/#organization`,
        },
        'areaServed': 'India',
        'description': 'End-to-end B2B corporate travel management with consolidated GST-compliant billing, negotiated air & hotel rates, executive transit, and 24/7 trip support.',
    },
    luxuryConcierge: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': 'Bespoke Luxury & Leisure Travel Concierge',
        'provider': {
            '@id': `${DOMAIN}/#organization`,
        },
        'areaServed': 'Worldwide',
        'description': 'Tailor-made domestic and international holiday planning, curated heritage and vineyard escapes, boutique resorts, flights, visas, and private chauffeur logistics.',
    },
    carRental: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': 'Corporate Chauffeur Car Rental & Airport Transfers',
        'provider': {
            '@id': `${DOMAIN}/#organization`,
        },
        'areaServed': {
            '@type': 'Country',
            'name': 'India',
        },
        'description': 'Background-verified chauffeur-driven fleet, airport transfers, local hourly packages, corporate delegate transit, and outstation trips with transparent upfront billing.',
    },
    corporateEvents: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': 'Corporate Offsites, Retreats & MICE Event Management',
        'provider': {
            '@id': `${DOMAIN}/#organization`,
        },
        'areaServed': {
            '@type': 'Country',
            'name': 'India',
        },
        'description': 'End-to-end MICE event solutions, leadership offsites, RNR nights, cocktail dinners, and conference logistics across Bengaluru, Karnataka, and India.',
    },
    flightBooking: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': 'Corporate Flight Booking & Air Travel Concierge',
        'provider': {
            '@id': `${DOMAIN}/#organization`,
        },
        'areaServed': 'Worldwide',
        'description': 'Dedicated air travel concierge offering negotiated corporate airfares, multi-city routing, group passenger booking, fast re-issuance, and 24/7 disruption support.',
    },
    hotels: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': 'Corporate Hotel Accommodations & Luxury Stays',
        'provider': {
            '@id': `${DOMAIN}/#organization`,
        },
        'areaServed': 'Worldwide',
        'description': 'Handpicked 4-star and 5-star corporate hotels, multi-room group blocks, boutique properties, and luxury retreats with negotiated rates and VIP personalization.',
    },
    visa: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        'serviceType': 'Business & Tourist Visa Assistance',
        'provider': {
            '@id': `${DOMAIN}/#organization`,
        },
        'areaServed': 'Worldwide',
        'description': 'Comprehensive corporate and leisure visa assistance, document compliance audits, biometric slot scheduling, and pre-screening for outbound travelers.',
    },
};
