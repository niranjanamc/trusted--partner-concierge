import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileCheck2, Clock, Building2, Plane, Car, MessageSquare, ArrowRight } from 'lucide-react';
import SEO from '../components/common/SEO';
import FAQSection from '../components/common/FAQSection';
import RelatedServices from '../components/common/RelatedServices';
import { serviceSchemas, buildFaqSchema } from '../data/seoSchemas';
import { useChat } from '../context/ChatContext';
import heroImage from '../assets/images/webp/about_story.webp';
import styles from './PillarPage.module.css';

const CORPORATE_FAQS = [
    {
        question: 'How does VoyageMonk work as a managed corporate travel desk?',
        answer: 'VoyageMonk serves as an extension of your HR, admin, and procurement team—handling employee flights, vetted hotels, chauffeur-driven airport transfers, visas, and MICE offsites through one responsive Bengaluru travel desk.',
    },
    {
        question: 'Do you provide GST-compliant invoicing and consolidated corporate billing?',
        answer: 'Yes. We structure corporate bookings with proper GST invoicing details and consolidated billing support so finance teams can reconcile travel spend cleanly without chasing scattered portal receipts.',
    },
    {
        question: 'Can you handle visiting Board of Directors and VIP executive travel?',
        answer: 'Yes. Our 17+ years of hospitality experience focuses heavily on senior executive and VIP itineraries—including vetted chauffeurs, real-time flight tracking, pre-arranged hotel preferences, and strict safety protocols.',
    },
    {
        question: 'What happens when a corporate flight is cancelled or delayed last minute?',
        answer: 'Our 24/7 active trip support team monitors disruptions and coordinates immediate flight re-issuance, hotel extensions, and revised airport pickups without leaving travelers stuck on airline hold queues.',
    },
];

const CorporateTravel = () => {
    const { openChat } = useChat();

    return (
        <div className={styles.page}>
            <SEO
                title="Corporate Travel Management Company India | VoyageMonk"
                description="Managed B2B corporate travel desk in Bangalore & pan-India. GST billing, negotiated air & hotel rates, 24/7 SLA support, and executive transit."
                canonicalPath="/corporate-travel"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Corporate Travel Desk', path: '/corporate-travel' },
                ]}
                schema={[serviceSchemas.corporateTravel, buildFaqSchema(CORPORATE_FAQS)]}
            />

            {/* Hero */}
            <section className={styles.hero}>
                <img
                    src={heroImage}
                    alt="Corporate travel managers coordinating executive business travel itineraries"
                    className={styles.heroBg}
                    width="1000"
                    height="562"
                    fetchPriority="high"
                    decoding="async"
                />
                <div className={styles.heroOverlay} aria-hidden="true" />
                <div className={styles.heroContent}>
                    <span className={styles.eyebrow}>B2B Corporate Travel Desk</span>
                    <h1 className={styles.heroTitle}>Managed Corporate Travel Desk &amp; Executive Concierge</h1>
                    <p className={styles.heroSubtitle}>
                        Built for startups, GCCs, and enterprise admin teams across Bengaluru and India—combining 17+ years of travel expertise, transparent billing, and 24/7 human support.
                    </p>
                    <div className={styles.heroActions}>
                        <Link to="/contact" className={styles.primaryCta}>
                            Request Corporate Proposal <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                        <button
                            type="button"
                            className={styles.secondaryCta}
                            onClick={() => openChat('Hi Monk, we want to set up a corporate travel desk for our company.')}
                        >
                            <MessageSquare size={18} aria-hidden="true" /> Talk to Monk
                        </button>
                    </div>
                </div>
            </section>

            {/* Core B2B Deliverables */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>Why Admin &amp; Finance Teams Switch to VoyageMonk</h2>
                        <p>Replace fragmented self-booking portals and last-minute cab cancellations with one accountable travel partner.</p>
                    </div>

                    <div className={styles.cardsGrid}>
                        <article className={styles.card}>
                            <FileCheck2 size={28} className={styles.cardIcon} aria-hidden="true" />
                            <h3>GST-Ready Consolidated Billing</h3>
                            <p>Clean invoicing with company GST details and transparent fare breakdowns—no hidden markups or missing receipts.</p>
                        </article>
                        <article className={styles.card}>
                            <Plane size={28} className={styles.cardIcon} aria-hidden="true" />
                            <h3>Negotiated Corporate Air &amp; Hotel Rates</h3>
                            <p>Access corporate airfares, flexible re-issuance terms, and vetted 4-star/5-star hotel room blocks across India and abroad.</p>
                        </article>
                        <article className={styles.card}>
                            <Car size={28} className={styles.cardIcon} aria-hidden="true" />
                            <h3>Vetted Executive Chauffeur Fleet</h3>
                            <p>Background-verified chauffeurs, airport meet-and-greet transfers, and dedicated women business traveler safety protocols.</p>
                        </article>
                        <article className={styles.card}>
                            <Clock size={28} className={styles.cardIcon} aria-hidden="true" />
                            <h3>24/7 Disruption &amp; Rebooking Support</h3>
                            <p>Real humans step in during flight cancellations, visa urgency, or schedule shifts so executives never lose productivity.</p>
                        </article>
                        <article className={styles.card}>
                            <Building2 size={28} className={styles.cardIcon} aria-hidden="true" />
                            <h3>End-to-End MICE &amp; Offsites</h3>
                            <p>Seamless venue sourcing, group flights, delegate transport, RNR nights, and on-ground event execution.</p>
                        </article>
                        <article className={styles.card}>
                            <ShieldCheck size={28} className={styles.cardIcon} aria-hidden="true" />
                            <h3>Duty of Care &amp; Safety First</h3>
                            <p>Regularly inspected vehicles, medical preparedness, and vetted partner hotels built around corporate compliance.</p>
                        </article>
                    </div>
                </div>
            </section>

            {/* GEO Comparison Table */}
            <section className={`${styles.section} ${styles.altSection}`}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>Self-Booking Portals vs. VoyageMonk Corporate Desk</h2>
                        <p>At-a-glance comparison for HR, Admin, and Finance decision-makers.</p>
                    </div>

                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th scope="col">Capability</th>
                                    <th scope="col">Ad-Hoc Consumer Portals</th>
                                    <th scope="col">VoyageMonk Corporate Desk</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Flight &amp; Hotel Coordination</strong></td>
                                    <td>Employees book individually across multiple sites</td>
                                    <td>Single curated itinerary covering flights, stays, transfers &amp; visas</td>
                                </tr>
                                <tr>
                                    <td><strong>Disruptions &amp; Cancellations</strong></td>
                                    <td>Automated chatbots and long airline hold times</td>
                                    <td>Direct 24/7 human concierge handling re-issuance &amp; rebooking</td>
                                </tr>
                                <tr>
                                    <td><strong>Ground Transport Reliability</strong></td>
                                    <td>Ride-hail surge pricing and driver cancellations</td>
                                    <td>Confirmed, vetted chauffeurs with upfront transparent billing</td>
                                </tr>
                                <tr>
                                    <td><strong>GST &amp; Expense Reconciliation</strong></td>
                                    <td>Manual receipt collection across employees</td>
                                    <td>GST-ready corporate invoicing and clear cost tracking</td>
                                </tr>
                                <tr>
                                    <td><strong>Women Traveler Safety</strong></td>
                                    <td>No uniform vetting or escalation desk</td>
                                    <td>Verified drivers, real-time support &amp; formal safety protocol</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <FAQSection
                heading="Corporate Travel Management FAQs"
                subtitle="Key answers for corporate travel desks, HR teams, and executive assistants."
                faqs={CORPORATE_FAQS}
            />

            <RelatedServices
                heading="Explore Individual Corporate Services"
                items={[
                    {
                        title: 'Corporate Flight Concierge',
                        description: 'Negotiated fares, multi-city routing, group bookings, and 24/7 disruption support.',
                        to: '/flight-booking',
                    },
                    {
                        title: 'MICE & Corporate Offsites',
                        description: 'Leadership retreats, RNR nights, cocktail dinners, and full conference logistics.',
                        to: '/corporate-events',
                    },
                    {
                        title: 'Executive Car Rental',
                        description: 'Vetted chauffeurs for Bengaluru airport transfers, local hours, and outstation travel.',
                        to: '/car-rental',
                    },
                    {
                        title: 'Safety Protocol (The Promise)',
                        description: 'Fleet inspection standards, chauffeur screening, and women traveler safety.',
                        to: '/promise',
                    },
                ]}
            />
        </div>
    );
};

export default CorporateTravel;
