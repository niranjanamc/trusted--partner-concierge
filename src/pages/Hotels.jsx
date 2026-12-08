import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Users, Star, Shield, Heart, Building2, MessageSquare } from 'lucide-react';
import styles from './Visa.module.css';
import SEO from '../components/common/SEO';
import FAQSection from '../components/common/FAQSection';
import RelatedServices from '../components/common/RelatedServices';
import { serviceSchemas, buildFaqSchema } from '../data/seoSchemas';
import { useChat } from '../context/ChatContext';
import heroImage from '../assets/images/webp/hotel_hero.webp';

const HOTEL_FAQS = [
    {
        question: 'What types of hotels and stays does VoyageMonk book?',
        answer: 'We book vetted 4-star and 5-star business hotels, boutique heritage properties, offsite resorts, and international luxury stays tailored to corporate budgets and traveler preferences.',
    },
    {
        question: 'Can VoyageMonk manage multi-room corporate blocks and group check-ins?',
        answer: 'Yes. We manage rooming lists, negotiated group pricing, staggered arrival schedules, conference meal plans, and consolidated corporate billing.',
    },
    {
        question: 'How do you handle special VIP, dietary, or early check-in requests?',
        answer: 'We coordinate directly with hotel management ahead of arrival to arrange room preferences, dietary accommodations, welcome amenities, and early check-in or late check-out requests where available.',
    },
    {
        question: 'Are hotel properties vetted for hygiene and women traveler safety?',
        answer: 'Yes. Every property in our shortlist is evaluated for safety standards, neighborhood connectivity, hygiene, and service reliability before we recommend it.',
    },
];

const Hotels = () => {
    const { openChat } = useChat();

    return (
        <div className={styles.visaPage}>
            <SEO
                title="Corporate Hotel Booking & Luxury Stays | VoyageMonk"
                description="Vetted 4-star & 5-star corporate hotels, group room blocks & luxury resorts across India and worldwide with negotiated B2B rates and VIP perks."
                canonicalPath="/hotels"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Hotels & Stays', path: '/hotels' },
                ]}
                schema={[serviceSchemas.hotels, buildFaqSchema(HOTEL_FAQS)]}
            />

            {/* Hero Section */}
            <section className={styles.hero}>
                <img
                    src={heroImage}
                    alt="Luxury corporate hotel suite and hospitality lounge"
                    className={styles.heroBg}
                    width="1280"
                    height="1280"
                    fetchPriority="high"
                    decoding="async"
                />
                <div className={styles.container}>
                    <h1 className={styles.heroTitle}>Curated Corporate Stays &amp; Luxury Hotel Concierge</h1>
                </div>
            </section>

            {/* Pain Points vs Solutions */}
            <section className={styles.comparisonSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>The Hidden Complexity of Hotel Booking</h2>
                        <p>Finding the right stay goes far beyond searching a platform. We manage every detail so your accommodation is the last thing on your mind.</p>
                    </div>

                    <div className={styles.comparisonGrid}>
                        <div className={styles.painPointCard}>
                            <div className={styles.iconWrapper}><AlertTriangle size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Overwhelming, Unreliable Options</h3>
                            <p className={styles.cardText}>Sifting through thousands of listings with inflated ratings, misleading photos, and hidden service charges makes finding a genuinely great property an exhausting gamble.</p>
                        </div>

                        <div className={styles.solutionCard}>
                            <div className={styles.iconWrapper}><Shield size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Vetted Premium Properties</h3>
                            <p className={styles.cardText}>Every property we recommend is personally vetted for hygiene, safety, service quality, and location suitability—giving you a curated shortlist you can trust without the guesswork.</p>
                        </div>

                        <div className={styles.painPointCard}>
                            <div className={styles.iconWrapper}><Users size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Group &amp; Corporate Logistics</h3>
                            <p className={styles.cardText}>Coordinating multi-room blocks, negotiating corporate billing arrangements, managing varied check-in times, and ensuring rooming consistency across a team is a logistical nightmare.</p>
                        </div>

                        <div className={styles.solutionCard}>
                            <div className={styles.iconWrapper}><Building2 size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>End-to-End Corporate &amp; Group Stays</h3>
                            <p className={styles.cardText}>We handle B2B pricing, rooming lists, billing coordination, and pre-arrival communication with the property—so your entire team arrives to a seamlessly organized stay.</p>
                        </div>

                        <div className={styles.painPointCard}>
                            <div className={styles.iconWrapper}><AlertTriangle size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Impersonal, Unfulfilled Experiences</h3>
                            <p className={styles.cardText}>Special requests, dietary needs, anniversary surprises, or accessibility requirements get lost in the system—leaving guests feeling like just another booking number.</p>
                        </div>

                        <div className={styles.solutionCard}>
                            <div className={styles.iconWrapper}><Heart size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>VIP Personalization</h3>
                            <p className={styles.cardText}>We liaise directly with hotel management before your arrival—ensuring room preferences, dietary needs, celebrations, and special touches are arranged with genuine attention to detail.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Offer */}
            <section className={styles.processSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>What We Offer</h2>
                        <p>From boutique properties to large corporate blocks—our hotel concierge service covers every scenario.</p>
                    </div>
                    <div className={styles.processGrid}>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}><Star size={20} aria-hidden="true" /></div>
                            <h3>Negotiated Rates</h3>
                            <p>Access exclusive corporate and B2B pricing not available on regular booking platforms—saving significantly on multi-night stays.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}><Building2 size={20} aria-hidden="true" /></div>
                            <h3>Corporate &amp; Group Stays</h3>
                            <p>Seamless management for multi-room bookings, offsites, conferences, and extended business travel itineraries.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}><Shield size={20} aria-hidden="true" /></div>
                            <h3>Verified Quality</h3>
                            <p>Every recommended property is thoroughly vetted for safety, hygiene, and premium service before we ever suggest it to you.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}><Heart size={20} aria-hidden="true" /></div>
                            <h3>VIP Touches</h3>
                            <p>Room upgrades, welcome amenities, special occasion arrangements—handled proactively as part of every booking we make.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* End-to-End Process Flow */}
            <section className={styles.comparisonSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>Our Booking Process</h2>
                        <p>A transparent, four-step workflow designed to match you with the perfect stay every time.</p>
                    </div>
                    <div className={styles.processGrid}>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}>1</div>
                            <h3>Share Your Requirements</h3>
                            <p>Tell Monk your destination, dates, number of guests, stay type, and any special preferences through chat or contact form.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}>2</div>
                            <h3>We Select Properties</h3>
                            <p>Our team curates a shortlist of verified properties that match your budget, style, and requirements—no generic search results.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}>3</div>
                            <h3>Confirm &amp; Pre-Arrange</h3>
                            <p>Once you choose, we handle all booking formalities and coordinate directly with the hotel for your special requests.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}>4</div>
                            <h3>Arrive to Perfection</h3>
                            <p>Walk into a stay that&rsquo;s been set up exactly as you envisioned—with no surprises, no friction, and nothing left to chance.</p>
                        </div>
                    </div>
                </div>
            </section>

            <FAQSection
                heading="Corporate & Luxury Hotel FAQs"
                faqs={HOTEL_FAQS}
            />

            <RelatedServices
                items={[
                    { title: 'MICE & Offsite Resorts', description: 'Venue sourcing, conference setups, and team retreats.', to: '/corporate-events' },
                    { title: 'Corporate Flights', description: 'Paired airfares and multi-city itinerary management.', to: '/flight-booking' },
                    { title: 'Luxury Concierge Escapes', description: 'Bespoke leisure holidays and curated weekend getaways.', to: '/luxury-concierge' },
                ]}
            />

            {/* Call to Action */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <h2>Ready to find your perfect stay?</h2>
                    <p>Stop scrolling through endless listings. Tell Monk where you&rsquo;re going and let us curate the ideal property for you.</p>
                    <div className={styles.ctaActions}>
                        <button
                            type="button"
                            className={styles.ctaButton}
                            onClick={() => openChat('Hi Monk, I need help booking a hotel stay.')}
                        >
                            <MessageSquare size={20} aria-hidden="true" />
                            Chat with Monk
                        </button>
                        <Link to="/contact" className={styles.ctaSecondary}>Request Group Quote</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Hotels;
