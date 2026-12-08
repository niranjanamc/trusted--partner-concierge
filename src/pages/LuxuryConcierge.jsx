import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles, Shield, Headphones, MessageSquare, ArrowRight } from 'lucide-react';
import SEO from '../components/common/SEO';
import FAQSection from '../components/common/FAQSection';
import RelatedServices from '../components/common/RelatedServices';
import { serviceSchemas, buildFaqSchema } from '../data/seoSchemas';
import { useChat } from '../context/ChatContext';
import heroImage from '../assets/images/webp/home_hero.webp';
import nandiVineyardImg from '../assets/images/webp/nandi_vineyard.webp';
import heritageImg from '../assets/images/webp/heritage_walk.webp';
import golfImg from '../assets/images/webp/golf_morning.webp';
import styles from './PillarPage.module.css';

const LUXURY_FAQS = [
    {
        question: 'Does VoyageMonk plan international holidays as well as Bengaluru & Karnataka getaways?',
        answer: 'Yes. While we have deep local roots in Bengaluru and South India, VoyageMonk curates end-to-end domestic and international trips—handling flights, vetted luxury stays, private transfers, visas, and custom sightseeing.',
    },
    {
        question: 'Who are your custom itineraries designed for?',
        answer: 'We design tailored journeys for families, couples, small private groups, and visiting business executives ("bleisure" travelers) looking for seamless weekend escapes or multi-day vacations.',
    },
    {
        question: 'How is VoyageMonk different from an online travel booking site?',
        answer: 'Instead of sifting through thousands of unvetted listings, a human concierge curates verified properties, vetted chauffeurs, and realistic pacing—backed by 24/7 support throughout your trip.',
    },
    {
        question: 'How do I start planning a custom holiday with VoyageMonk?',
        answer: 'Click "Chat with Monk" or visit our Contact page with your preferred dates, destination ideas, and group size. Our travel experts will prepare a personalized proposal with transparent pricing.',
    },
];

const LuxuryConcierge = () => {
    const { openChat } = useChat();

    return (
        <div className={styles.page}>
            <SEO
                title="Bespoke Luxury Travel Concierge India | VoyageMonk"
                description="Personalized leisure & family travel concierge from Bangalore to the world. Handpicked stays, custom itineraries, flights, visas & human 24/7 support."
                canonicalPath="/luxury-concierge"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Luxury Concierge', path: '/luxury-concierge' },
                ]}
                schema={[serviceSchemas.luxuryConcierge, buildFaqSchema(LUXURY_FAQS)]}
            />

            {/* Hero */}
            <section className={styles.hero}>
                <img
                    src={heroImage}
                    alt="Luxury bespoke travel experiences curated by VoyageMonk"
                    className={styles.heroBg}
                    width="1400"
                    height="877"
                    fetchPriority="high"
                    decoding="async"
                />
                <div className={styles.heroOverlay} aria-hidden="true" />
                <div className={styles.heroContent}>
                    <span className={styles.eyebrow}>B2C Bespoke &amp; Leisure Travel</span>
                    <h1 className={styles.heroTitle}>Bespoke Luxury &amp; Leisure Travel Concierge</h1>
                    <p className={styles.heroSubtitle}>
                        Thoughtfully crafted holidays, weekend bleisure escapes, and end-to-end international itineraries—personally curated and supported 24/7.
                    </p>
                    <div className={styles.heroActions}>
                        <button
                            type="button"
                            className={styles.primaryCta}
                            onClick={() => openChat('Hi Monk, I would like help planning a custom leisure trip.')}
                        >
                            <MessageSquare size={18} aria-hidden="true" /> Plan With Monk
                        </button>
                        <Link to="/contact" className={styles.secondaryCta}>
                            Request Custom Itinerary <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Signature Bleisure & Weekend Escapes */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>Signature Curated Experiences</h2>
                        <p>Time-smart escapes from Bengaluru and bespoke multi-day holidays across India and worldwide.</p>
                    </div>

                    <div className={styles.itineraryGrid}>
                        <article className={styles.itineraryCard}>
                            <img
                                src={nandiVineyardImg}
                                alt="Sunrise drive to Nandi Hills and vineyard dining near Bengaluru"
                                className={styles.itineraryImg}
                                width="800"
                                height="800"
                                loading="lazy"
                                decoding="async"
                            />
                            <div className={styles.itineraryBody}>
                                <h3>The Saturday Tech-Detox</h3>
                                <p>A private chauffeur-driven sunrise drive to Nandi Hills followed by a curated vineyard lunch—ideal for visiting executives and weekend breaks.</p>
                                <button
                                    type="button"
                                    className={styles.inlineLink}
                                    onClick={() => openChat('Tell me more about The Saturday Tech-Detox itinerary.')}
                                >
                                    Customize This Trip <ArrowRight size={15} aria-hidden="true" />
                                </button>
                            </div>
                        </article>

                        <article className={styles.itineraryCard}>
                            <img
                                src={heritageImg}
                                alt="Old Bangalore heritage temples, flower markets, and silk tour"
                                className={styles.itineraryImg}
                                width="1280"
                                height="1280"
                                loading="lazy"
                                decoding="async"
                            />
                            <div className={styles.itineraryBody}>
                                <h3>The Sunday Heritage Walk</h3>
                                <p>Discover ancient temples, vibrant flower markets, and authentic silk shopping in Old Bengaluru with an experienced local guide and private car.</p>
                                <button
                                    type="button"
                                    className={styles.inlineLink}
                                    onClick={() => openChat('Tell me more about The Sunday Heritage Walk itinerary.')}
                                >
                                    Customize This Trip <ArrowRight size={15} aria-hidden="true" />
                                </button>
                            </div>
                        </article>

                        <article className={styles.itineraryCard}>
                            <img
                                src={golfImg}
                                alt="Executive golf morning tee off at Prestige Golfshire"
                                className={styles.itineraryImg}
                                width="800"
                                height="533"
                                loading="lazy"
                                decoding="async"
                            />
                            <div className={styles.itineraryBody}>
                                <h3>The Executive Golf Morning</h3>
                                <p>Tee off at Prestige Golfshire with equipment coordination, luxury chauffeur transfer, and seamless schedule timing.</p>
                                <button
                                    type="button"
                                    className={styles.inlineLink}
                                    onClick={() => openChat('Tell me more about The Executive Golf Morning itinerary.')}
                                >
                                    Customize This Trip <ArrowRight size={15} aria-hidden="true" />
                                </button>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {/* Why Travelers Trust Us */}
            <section className={`${styles.section} ${styles.altSection}`}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>Concierge-Led Travel Without the Guesswork</h2>
                        <p>Every detail coordinated under one roof—from visa paperwork to airport pickup.</p>
                    </div>
                    <div className={styles.cardsGrid}>
                        <article className={styles.card}>
                            <Compass size={28} className={styles.cardIcon} aria-hidden="true" />
                            <h3>100% Personalized Pacing</h3>
                            <p>No cookie-cutter group bus schedules. Itineraries are built around your family, dietary preferences, and travel style.</p>
                        </article>
                        <article className={styles.card}>
                            <Shield size={28} className={styles.cardIcon} aria-hidden="true" />
                            <h3>Vetted Stays &amp; Chauffeurs</h3>
                            <p>Handpicked 4-star, 5-star, and boutique heritage resorts paired with background-verified drivers.</p>
                        </article>
                        <article className={styles.card}>
                            <Sparkles size={28} className={styles.cardIcon} aria-hidden="true" />
                            <h3>Flights, Hotels &amp; Visas Unified</h3>
                            <p>Seamless multi-city flights, pre-arranged special occasion touches, and end-to-end visa document audits.</p>
                        </article>
                        <article className={styles.card}>
                            <Headphones size={28} className={styles.cardIcon} aria-hidden="true" />
                            <h3>24/7 Human Trip Support</h3>
                            <p>Direct WhatsApp and phone assistance on standby from departure until you arrive safely back home.</p>
                        </article>
                    </div>
                </div>
            </section>

            <FAQSection
                heading="Luxury & Leisure Concierge FAQs"
                subtitle="Everything travelers ask before booking a custom holiday with VoyageMonk."
                faqs={LUXURY_FAQS}
            />

            <RelatedServices
                heading="Services Included in Your Custom Journey"
                items={[
                    {
                        title: 'Curated Luxury Stays',
                        description: 'Boutique resorts, heritage stays, and VIP room personalization worldwide.',
                        to: '/hotels',
                    },
                    {
                        title: 'Flight Concierge',
                        description: 'Smart routing, multi-city ticketing, and proactive delay support.',
                        to: '/flight-booking',
                    },
                    {
                        title: 'Visa Assistance',
                        description: 'Document pre-screening and biometric slot support for international trips.',
                        to: '/visa',
                    },
                    {
                        title: 'Outstation Chauffeur Cars',
                        description: 'Comfortable sedans, SUVs, and tempo travellers for Coorg, Mysore, Ooty & beyond.',
                        to: '/car-rental',
                    },
                ]}
            />
        </div>
    );
};

export default LuxuryConcierge;
