import React from 'react';
import { Music, CheckCircle, Wine, Star, Users, Briefcase, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './CorporateEvents.module.css';
import SEO from '../components/common/SEO';
import FAQSection from '../components/common/FAQSection';
import RelatedServices from '../components/common/RelatedServices';
import { serviceSchemas, buildFaqSchema } from '../data/seoSchemas';
import { useChat } from '../context/ChatContext';
import heroImage from '../assets/images/webp/corporate_event_hero.webp';
import rnrImage from '../assets/images/webp/rnr_party_event.webp';
import cocktailImage from '../assets/images/webp/cocktail_dinner_setup.webp';
import iconParties from '../assets/images/webp/icon_ce_parties.webp';
import iconRnr from '../assets/images/webp/icon_ce_rnr.webp';
import iconNetworking from '../assets/images/webp/icon_ce_networking_1.webp';
import iconProduct from '../assets/images/webp/icon_ce_product.webp';
import iconVip from '../assets/images/webp/icon_ce_vip.webp';

const MICE_FAQS = [
    {
        question: 'What types of corporate events and MICE programs does VoyageMonk organize?',
        answer: 'We manage leadership offsites, team-building retreats, RNR (Rest & Recreation) award nights, cocktail dinners, product launches, and multi-day conferences across Bengaluru, Karnataka, and major Indian destinations.',
    },
    {
        question: 'Do you handle flights, hotel room blocks, and group transport together?',
        answer: 'Yes. We integrate venue sourcing, group air travel, hotel rooming lists, airport delegate transfers, AV/stage setups, and on-site coordinators under one unified corporate engagement.',
    },
    {
        question: 'Can you organize offsites outside Bengaluru such as Coorg, Goa, or international venues?',
        answer: 'Yes. In addition to Bengaluru and Karnataka resorts, we organize executive retreats and incentive trips across India and international MICE destinations including Dubai, Bali, Singapore, and Thailand.',
    },
    {
        question: 'How early should we reach out for a corporate offsite or RNR party?',
        answer: 'For teams of 30–200+ guests, reaching out 3–6 weeks ahead helps secure preferred resort inventory and corporate airfares, though our team also accommodates urgent short-notice turnarounds.',
    },
];

const CorporateEvents = () => {
    const { openChat } = useChat();

    return (
        <div className={styles.page}>
            <SEO
                title="MICE & Corporate Offsite Planners India | VoyageMonk"
                description="End-to-end MICE event management, corporate offsites, RNR nights & executive retreats across Bangalore, Karnataka & India with on-ground logistics."
                canonicalPath="/corporate-events"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'MICE & Corporate Events', path: '/corporate-events' },
                ]}
                schema={[serviceSchemas.corporateEvents, buildFaqSchema(MICE_FAQS)]}
            />

            {/* Hero Section */}
            <section className={styles.hero}>
                <img
                    src={heroImage}
                    alt="Corporate MICE conference and leadership offsite managed by VoyageMonk"
                    className={styles.heroBg}
                    width="1280"
                    height="1280"
                    fetchPriority="high"
                    decoding="async"
                />
                <div className={styles.heroContainer}>
                    <h1 className={styles.heroTitle}>MICE — Corporate Offsites, Retreats &amp; Event Logistics</h1>
                    <p className={styles.heroSubtitle}>
                        End-to-end MICE solutions covering venue selection, travel, accommodation, logistics, and on-site coordination—executed with precision for corporates across India.
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.intro}>
                        <p>
                            We curate and execute premium corporate team offsites, including bespoke R&amp;R nights and elegant cocktail dinners—designed to leave a lasting impression. From concept to completion, every detail is managed with precision across Bengaluru and India, supported by experienced on-ground teams.
                        </p>
                    </div>

                    {/* RNR Events */}
                    <div className={styles.splitSection}>
                        <div className={styles.textContent}>
                            <h2>RNR (Rest &amp; Recreation) Events</h2>
                            <p>
                                Energize your team with high-octane events that celebrate success.
                                We handle everything to ensure a seamless and fun-filled experience.
                            </p>
                            <ul className={styles.featureList}>
                                <li><Music size={20} className={styles.featureIcon} aria-hidden="true" /> Theme-based corporate parties</li>
                                <li><Users size={20} className={styles.featureIcon} aria-hidden="true" /> Live music, DJs &amp; entertainment coordination</li>
                                <li><Star size={20} className={styles.featureIcon} aria-hidden="true" /> Venue selection and d&eacute;cor styling</li>
                                <li><CheckCircle size={20} className={styles.featureIcon} aria-hidden="true" /> Lighting, sound &amp; stage setup</li>
                                <li><Briefcase size={20} className={styles.featureIcon} aria-hidden="true" /> Event flow and on-ground management</li>
                            </ul>
                        </div>
                        <div className={styles.imageContent}>
                            <img src={rnrImage} alt="Corporate RNR celebration and live entertainment setup" width="1280" height="1280" loading="lazy" decoding="async" />
                        </div>
                    </div>

                    {/* Cocktail Dinners */}
                    <div className={`${styles.splitSection} ${styles.reversed}`}>
                        <div className={styles.textContent}>
                            <h2>Cocktail Dinner Arrangements</h2>
                            <p>
                                Sophistication meets flavor. Our cocktail dinners are curated for networking
                                and celebration in an ambiance of pure luxury.
                            </p>
                            <ul className={styles.featureList}>
                                <li><Wine size={20} className={styles.featureIcon} aria-hidden="true" /> Sophisticated cocktail setups</li>
                                <li><CheckCircle size={20} className={styles.featureIcon} aria-hidden="true" /> Customized bar menus &amp; mocktail stations</li>
                                <li><Star size={20} className={styles.featureIcon} aria-hidden="true" /> Curated food pairings &amp; fine dining experiences</li>
                                <li><CheckCircle size={20} className={styles.featureIcon} aria-hidden="true" /> Elegant table d&eacute;cor &amp; ambiance design</li>
                                <li><Users size={20} className={styles.featureIcon} aria-hidden="true" /> Professional service staff &amp; coordination</li>
                            </ul>
                        </div>
                        <div className={styles.imageContent}>
                            <img src={cocktailImage} alt="Elegant executive cocktail dinner table arrangement" width="1280" height="1280" loading="lazy" decoding="async" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Perfect For */}
            <section className={`${styles.section} ${styles.perfectForSection}`}>
                <div className={styles.container}>
                    <h2 style={{ fontSize: '2.5rem', color: 'var(--color-navy)', marginBottom: '2rem', textAlign: 'center' }}>Perfect For</h2>
                    <div className={styles.grid}>
                        <div className={styles.card}>
                            <img src={iconParties} alt="Corporate Parties and Annual Celebrations" className={styles.categoryIcon} width="160" height="160" loading="lazy" decoding="async" />
                            <h3>Corporate Parties &amp; Annual Celebrations</h3>
                        </div>
                        <div className={styles.card}>
                            <img src={iconRnr} alt="Team Outings and RNR Nights" className={styles.categoryIcon} width="160" height="160" loading="lazy" decoding="async" />
                            <h3>Team Outings &amp; RNR Nights</h3>
                        </div>
                        <div className={styles.card}>
                            <img src={iconNetworking} alt="Client Entertainment and Networking Events" className={styles.categoryIcon} width="160" height="160" loading="lazy" decoding="async" />
                            <h3>Client Entertainment &amp; Networking Events</h3>
                        </div>
                        <div className={styles.card}>
                            <img src={iconProduct} alt="Product Launches and Brand Events" className={styles.categoryIcon} width="160" height="160" loading="lazy" decoding="async" />
                            <h3>Product Launches &amp; Brand Events</h3>
                        </div>
                        <div className={styles.card}>
                            <img src={iconVip} alt="Executive Dinners and VIP Gatherings" className={styles.categoryIcon} width="160" height="160" loading="lazy" decoding="async" />
                            <h3>Executive Dinners &amp; VIP Gatherings</h3>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className={`${styles.section} ${styles.whyChooseSection}`}>
                <div className={styles.container}>
                    <h2>Why Choose Us</h2>
                    <div className={styles.whyGrid}>
                        <div className={styles.whyItem}>
                            <h3>Tailor-made Concepts</h3>
                            <p>Unique themes and ideas customized to your brand and objectives.</p>
                        </div>
                        <div className={styles.whyItem}>
                            <h3>Seamless Execution</h3>
                            <p>Stress-free planning from start to finish with our experienced team.</p>
                        </div>
                        <div className={styles.whyItem}>
                            <h3>Premium Quality</h3>
                            <p>Attention to detail in every aspect, from d&eacute;cor to catering.</p>
                        </div>
                    </div>
                </div>
            </section>

            <FAQSection
                heading="MICE & Corporate Event FAQs"
                subtitle="Common questions from HR, marketing, and admin teams planning corporate offsites."
                faqs={MICE_FAQS}
            />

            <RelatedServices
                items={[
                    { title: 'Corporate Travel Desk', description: 'Ongoing B2B flight, hotel, and executive travel management.', to: '/corporate-travel' },
                    { title: 'Group Hotel Stays', description: 'Negotiated multi-room corporate blocks and offsite resorts.', to: '/hotels' },
                    { title: 'Group Delegate Transport', description: 'Tempo travellers, coaches, and executive airport transfers.', to: '/car-rental' },
                ]}
            />

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <h2 style={{ fontSize: '2.5rem', color: 'var(--color-navy)', marginBottom: '1.5rem' }}>Let&rsquo;s Create an Unforgettable Experience</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem', color: '#555' }}>
                        From lively RNR nights to executive leadership offsites, we turn your MICE events into experiences your team remembers.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
                        <Link to="/contact" className={styles.ctaBtn} style={{ marginTop: 0 }}>Plan Your Event Today</Link>
                        <button
                            type="button"
                            className={styles.ctaBtn}
                            style={{ marginTop: 0, backgroundColor: 'var(--color-gold)', color: 'var(--color-navy)', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            onClick={() => openChat('Hi Monk, we are planning a corporate event / offsite.')}
                        >
                            <MessageSquare size={18} aria-hidden="true" /> Chat with Monk
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CorporateEvents;
