import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Clock, MessageCircle, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';
import SEO from '../components/common/SEO';
import { organizationSchema } from '../data/seoSchemas';
import { useChat } from '../context/ChatContext';
import { trackEvent } from '../utils/analytics';
import heroImage from '../assets/images/webp/about_hero.webp';
import styles from './Contact.module.css';

const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    'name': 'Contact VoyageMonk',
    'url': 'https://voyagemonk.com/contact',
    'mainEntity': {
        '@id': 'https://voyagemonk.com/#organization',
    },
};

const INQUIRY_TYPES = [
    'Managed Corporate Travel Desk (B2B)',
    'MICE, Offsite or Corporate Event',
    'Corporate / Group Flight Booking',
    'Corporate Hotels & Luxury Stays',
    'Chauffeur Car Rental & Airport Transfer',
    'Business / Tourist Visa Assistance',
    'Bespoke Luxury / Family Holiday (B2C)',
];

const Contact = () => {
    const { openChat } = useChat();
    const firstInvalidRef = useRef(null);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        serviceType: INQUIRY_TYPES[0],
        message: '',
        website: '', // honeypot
    });
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState({ state: 'idle', text: '' });

    const validateField = (name, value) => {
        const trimmed = String(value || '').trim();
        if (name === 'name' && trimmed.length < 2) {
            return 'Please enter your full name.';
        }
        if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
            return 'Please enter a valid email address.';
        }
        if (name === 'phone' && trimmed.replace(/\D/g, '').length < 8) {
            return 'Please enter a valid phone or WhatsApp number.';
        }
        if (name === 'message' && trimmed.length < 10) {
            return 'Please share a brief summary of your travel or event requirements.';
        }
        return '';
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        if (['name', 'email', 'phone', 'message'].includes(name) && value.trim()) {
            setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Silently discard automated honeypot submissions
        if (formData.website) {
            setStatus({ state: 'success', text: 'Thank you! Your inquiry has been received.' });
            return;
        }

        const newErrors = {
            name: validateField('name', formData.name),
            email: validateField('email', formData.email),
            phone: validateField('phone', formData.phone),
            message: validateField('message', formData.message),
        };
        const activeErrors = Object.fromEntries(Object.entries(newErrors).filter(([, v]) => v));

        if (Object.keys(activeErrors).length > 0) {
            setErrors(activeErrors);
            const firstKey = Object.keys(activeErrors)[0];
            const el = document.getElementById(`contact-${firstKey}`);
            if (el) el.focus();
            return;
        }

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey || serviceId.includes('placeholder')) {
            setStatus({
                state: 'error',
                text: 'Direct form dispatch is currently offline. Please email info@voyagemonk.com or message us on WhatsApp at +91 96637 11398.',
            });
            return;
        }

        setStatus({ state: 'submitting', text: '' });

        try {
            await emailjs.send(
                serviceId,
                templateId,
                {
                    from_name: formData.name.trim(),
                    reply_to: formData.email.trim(),
                    from_email: formData.email.trim(),
                    phone: formData.phone.trim(),
                    service_type: formData.serviceType,
                    message: `Company: ${formData.company.trim() || 'Individual / Not specified'}\nService: ${formData.serviceType}\nPhone: ${formData.phone.trim()}\n\n${formData.message.trim()}`,
                    to_name: 'VoyageMonk Team',
                },
                publicKey
            );
            trackEvent('contact_form_submit', { service_type: formData.serviceType });
            setStatus({
                state: 'success',
                text: 'Your inquiry has been sent to our Bengaluru travel desk. A dedicated specialist will respond promptly.',
            });
            setFormData({
                name: '',
                email: '',
                phone: '',
                company: '',
                serviceType: INQUIRY_TYPES[0],
                message: '',
                website: '',
            });
            setErrors({});
        } catch (err) {
            console.error('Contact form EmailJS error:', err);
            setStatus({
                state: 'error',
                text: 'Unable to send right now. Please reach us directly at info@voyagemonk.com or +91 96637 11398.',
            });
        }
    };

    return (
        <div className={styles.page}>
            <SEO
                title="Contact VoyageMonk | Book Travel & MICE Concierge"
                description="Reach VoyageMonk's Bengaluru travel desk for corporate proposals, MICE events, flight/hotel bookings, or bespoke itineraries via form, phone, or WhatsApp."
                canonicalPath="/contact"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Contact', path: '/contact' },
                ]}
                schema={[organizationSchema, contactPageSchema]}
            />

            {/* Hero */}
            <section className={styles.hero}>
                <img
                    src={heroImage}
                    alt="VoyageMonk travel concierge desk in Bengaluru"
                    className={styles.heroBg}
                    width="1280"
                    height="1280"
                    fetchPriority="high"
                    decoding="async"
                />
                <div className={styles.heroOverlay} aria-hidden="true" />
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>Connect With Your Dedicated Travel Concierge</h1>
                    <p className={styles.heroSubtitle}>
                        Request a corporate travel proposal, plan a MICE offsite, or design a bespoke personal itinerary with our Bengaluru desk.
                    </p>
                </div>
            </section>

            {/* Main Grid */}
            <section className={styles.mainSection}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        {/* Form */}
                        <div className={styles.formCard}>
                            <h2 id="contact-form-heading">Send an Inquiry</h2>
                            <p className={styles.formIntro}>
                                Share your travel dates, team size, or itinerary goals. We respond with transparent options and zero hidden charges.
                            </p>

                            <form onSubmit={handleSubmit} noValidate aria-labelledby="contact-form-heading">
                                {/* Honeypot */}
                                <div className={styles.honeypot} aria-hidden="true">
                                    <label htmlFor="contact-website">Leave this blank</label>
                                    <input
                                        id="contact-website"
                                        name="website"
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={formData.website}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="contact-serviceType">Service Needed</label>
                                    <select
                                        id="contact-serviceType"
                                        name="serviceType"
                                        value={formData.serviceType}
                                        onChange={handleChange}
                                    >
                                        {INQUIRY_TYPES.map((type) => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="contact-name">
                                        Full Name <span aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        autoComplete="name"
                                        enterKeyHint="next"
                                        required
                                        ref={errors.name ? firstInvalidRef : null}
                                        aria-invalid={errors.name ? 'true' : undefined}
                                        aria-describedby={errors.name ? 'error-name' : undefined}
                                        value={formData.name}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                    />
                                    {errors.name && (
                                        <span id="error-name" className={styles.errorText}>{errors.name}</span>
                                    )}
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="contact-email">
                                        Work or Personal Email <span aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        autoCorrect="off"
                                        autoCapitalize="none"
                                        spellCheck={false}
                                        enterKeyHint="next"
                                        required
                                        aria-invalid={errors.email ? 'true' : undefined}
                                        aria-describedby={errors.email ? 'error-email' : undefined}
                                        value={formData.email}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                    />
                                    {errors.email && (
                                        <span id="error-email" className={styles.errorText}>{errors.email}</span>
                                    )}
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="contact-phone">
                                        Phone / WhatsApp Number <span aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        id="contact-phone"
                                        name="phone"
                                        type="tel"
                                        inputMode="tel"
                                        autoComplete="tel"
                                        enterKeyHint="next"
                                        required
                                        aria-invalid={errors.phone ? 'true' : undefined}
                                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                                        value={formData.phone}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                    />
                                    {errors.phone && (
                                        <span id="error-phone" className={styles.errorText}>{errors.phone}</span>
                                    )}
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="contact-company">Company / Organization (Optional)</label>
                                    <input
                                        id="contact-company"
                                        name="company"
                                        type="text"
                                        autoComplete="organization"
                                        enterKeyHint="next"
                                        value={formData.company}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="contact-message">
                                        Travel or Event Details <span aria-hidden="true">*</span>
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        rows={4}
                                        enterKeyHint="done"
                                        required
                                        aria-invalid={errors.message ? 'true' : undefined}
                                        aria-describedby={errors.message ? 'error-message' : undefined}
                                        placeholder="Dates, origin/destination, passenger count, preferred hotel tier or fleet type..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                    />
                                    {errors.message && (
                                        <span id="error-message" className={styles.errorText}>{errors.message}</span>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    className={styles.submitBtn}
                                    disabled={status.state === 'submitting'}
                                >
                                    {status.state === 'submitting' ? 'Sending Inquiry...' : 'Submit Inquiry'}
                                </button>

                                <div role="status" aria-live="polite" className={styles.statusWrapper}>
                                    {status.state === 'success' && (
                                        <p className={styles.successBanner}>
                                            <CheckCircle2 size={18} aria-hidden="true" /> {status.text}
                                        </p>
                                    )}
                                    {status.state === 'error' && (
                                        <p className={styles.errorBanner}>
                                            <AlertCircle size={18} aria-hidden="true" /> {status.text}
                                        </p>
                                    )}
                                </div>
                            </form>
                        </div>

                        {/* Direct Contact Info */}
                        <aside className={styles.infoCard} aria-label="Direct Contact Information">
                            <h2>Direct Travel Desk</h2>
                            <p className={styles.infoSubtitle}>
                                Prefer speaking directly? Reach our Bengaluru team via phone, WhatsApp, email, or our AI concierge Monk.
                            </p>

                            <ul className={styles.infoList}>
                                <li>
                                    <Phone size={20} className={styles.infoIcon} aria-hidden="true" />
                                    <div>
                                        <strong>Phone</strong>
                                        <a
                                            href="tel:+919663711398"
                                            onClick={() => trackEvent('phone_click', { location: 'contact_page' })}
                                        >
                                            +91 96637 11398
                                        </a>
                                    </div>
                                </li>
                                <li>
                                    <MessageCircle size={20} className={styles.infoIcon} aria-hidden="true" />
                                    <div>
                                        <strong>WhatsApp Concierge</strong>
                                        <a
                                            href="https://wa.me/919663711398"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => trackEvent('whatsapp_click', { location: 'contact_page' })}
                                        >
                                            Start WhatsApp Chat
                                        </a>
                                    </div>
                                </li>
                                <li>
                                    <Mail size={20} className={styles.infoIcon} aria-hidden="true" />
                                    <div>
                                        <strong>Email</strong>
                                        <a
                                            href="mailto:info@voyagemonk.com"
                                            onClick={() => trackEvent('email_click', { location: 'contact_page' })}
                                        >
                                            info@voyagemonk.com
                                        </a>
                                    </div>
                                </li>
                                <li>
                                    <MapPin size={20} className={styles.infoIcon} aria-hidden="true" />
                                    <div>
                                        <strong>Bengaluru Office</strong>
                                        <span>HSR Layout 5th Sector, Bengaluru, Karnataka 560102, India</span>
                                    </div>
                                </li>
                                <li>
                                    <Clock size={20} className={styles.infoIcon} aria-hidden="true" />
                                    <div>
                                        <strong>Operating Hours</strong>
                                        <span>Desk: Mon–Sat, 9:00 AM – 6:00 PM IST · 24/7 Active Trip Support</span>
                                    </div>
                                </li>
                            </ul>

                            <div className={styles.monkBox}>
                                <h3>Instant Planning with Monk</h3>
                                <p>Need quick flight, hotel, car rental, or itinerary options right now? Chat with Monk to share your brief in seconds.</p>
                                <button
                                    type="button"
                                    className={styles.monkBtn}
                                    onClick={() => openChat('Hi Monk, I would like to discuss a travel booking.')}
                                >
                                    <MessageSquare size={18} aria-hidden="true" /> Chat with Monk
                                </button>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
