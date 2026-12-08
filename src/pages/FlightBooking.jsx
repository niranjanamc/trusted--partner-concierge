import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle, Clock, Headphones, DollarSign, Plane, MessageSquare } from 'lucide-react';
import styles from './Visa.module.css';
import SEO from '../components/common/SEO';
import FAQSection from '../components/common/FAQSection';
import RelatedServices from '../components/common/RelatedServices';
import { serviceSchemas, buildFaqSchema } from '../data/seoSchemas';
import { useChat } from '../context/ChatContext';
import heroImage from '../assets/images/webp/flight_booking_hero.webp';
import iconFares from '../assets/images/webp/icon_flight_fares.webp';
import iconPricing from '../assets/images/webp/icon_flight_pricing.webp';
import iconSupport from '../assets/images/webp/icon_flight_support.webp';
import iconQuick from '../assets/images/webp/icon_flight_quick.webp';
import iconTeam from '../assets/images/webp/icon_flight_team.webp';

const FLIGHT_FAQS = [
    {
        question: 'Can VoyageMonk access corporate and group airfares not listed on public apps?',
        answer: 'Yes. Through our travel industry relationships, we source corporate and group fare options—including flexible date-change and baggage inclusions—with transparent upfront quotes.',
    },
    {
        question: 'Do you support multi-city international business itineraries?',
        answer: 'Yes. Our air travel desk handles complex multi-city domestic and international routings, layover optimization, seat preferences, and connecting ground/hotel logistics.',
    },
    {
        question: 'How quickly can you handle urgent last-minute rebooking or cancellations?',
        answer: 'Our 24/7 support team monitors active itineraries and acts immediately on delays or schedule changes to re-issue tickets and coordinate onward transfers.',
    },
    {
        question: 'Do corporate flight bookings include GST-compliant invoicing?',
        answer: 'Yes. For corporate clients, we collect company GST details during booking so finance teams receive clean, audit-ready documentation.',
    },
];

const FlightBooking = () => {
    const { openChat } = useChat();

    return (
        <div className={styles.visaPage}>
            <SEO
                title="Corporate Air Travel & Flight Concierge | VoyageMonk"
                description="Dedicated corporate & group flight booking concierge in India. Negotiated airfares, fast re-issuance, multi-city routing & 24/7 disruption support."
                canonicalPath="/flight-booking"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Flight Booking', path: '/flight-booking' },
                ]}
                schema={[serviceSchemas.flightBooking, buildFaqSchema(FLIGHT_FAQS)]}
            />

            {/* Hero Section */}
            <section className={styles.hero}>
                <img
                    src={heroImage}
                    alt="Executive corporate flight booking and air travel concierge"
                    className={styles.heroBg}
                    width="1400"
                    height="1400"
                    fetchPriority="high"
                    decoding="async"
                />
                <div className={styles.container}>
                    <h1 className={styles.heroTitle}>Corporate Flight Booking &amp; Air Travel Concierge</h1>
                </div>
            </section>

            {/* Pain Points vs Solutions */}
            <section className={styles.comparisonSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>The Real Challenges of Air Travel</h2>
                        <p>Finding the right flight shouldn&rsquo;t feel like a full-time job. We eliminate the friction and handle the complexity so you don&rsquo;t have to.</p>
                    </div>

                    <div className={styles.comparisonGrid}>
                        <div className={styles.painPointCard}>
                            <div className={styles.iconWrapper}><DollarSign size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>The Pricing Maze</h3>
                            <p className={styles.cardText}>Fares fluctuate by the minute, hidden surcharges inflate the final bill, and getting negotiated corporate rates without bulk agreements is nearly impossible.</p>
                        </div>

                        <div className={styles.solutionCard}>
                            <div className={styles.iconWrapper}><CheckCircle size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Optimized Fares, Every Time</h3>
                            <p className={styles.cardText}>We leverage our industry relationships to access negotiated corporate and group fares unavailable on public platforms—with full price transparency and zero hidden costs.</p>
                        </div>

                        <div className={styles.painPointCard}>
                            <div className={styles.iconWrapper}><Clock size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Time-Consuming Coordination</h3>
                            <p className={styles.cardText}>Coordinating multi-city itineraries, layovers, and group travel across different airlines and time zones can consume hours of valuable time.</p>
                        </div>

                        <div className={styles.solutionCard}>
                            <div className={styles.iconWrapper}><Plane size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Concierge Booking Service</h3>
                            <p className={styles.cardText}>Tell Monk your destination and requirements. Our team handles all routing, layover optimization, seat selection, and documentation—from one conversation.</p>
                        </div>

                        <div className={styles.painPointCard}>
                            <div className={styles.iconWrapper}><AlertTriangle size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Disruptions &amp; Rebooking Nightmares</h3>
                            <p className={styles.cardText}>Flight cancellations and delays leave you stuck on hold with airline customer service for hours, often missing connecting flights or hotel check-ins.</p>
                        </div>

                        <div className={styles.solutionCard}>
                            <div className={styles.iconWrapper}><Headphones size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Proactive 24/7 Support</h3>
                            <p className={styles.cardText}>We monitor your journey and act immediately on disruptions—rebooking alternatives, coordinating hotels, and keeping you informed before you even land.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className={styles.processSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>Why VoyageMonk for Flights</h2>
                        <p>Five reasons thousands of business and leisure travellers trust us with their air travel.</p>
                    </div>
                    <div className={styles.processGrid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
                        <div className={styles.processStep}>
                            <div style={{ margin: '0 auto 1.5rem', width: 72, height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <img src={iconFares} alt="Best corporate airfares" width="64" height="64" loading="lazy" decoding="async" style={{ width: 64, height: 64, objectFit: 'contain' }} />
                            </div>
                            <h3>Best Fares</h3>
                            <p>We work behind the scenes to find the best fares and deals so you enjoy great savings along with a seamless experience.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div style={{ margin: '0 auto 1.5rem', width: 72, height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <img src={iconSupport} alt="Dedicated 24/7 flight support" width="64" height="64" loading="lazy" decoding="async" style={{ width: 64, height: 64, objectFit: 'contain' }} />
                            </div>
                            <h3>Dedicated Support</h3>
                            <p>Whether it&rsquo;s a last-minute change or on-trip assistance, our team ensures you&rsquo;re supported with care and speed.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div style={{ margin: '0 auto 1.5rem', width: 72, height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <img src={iconQuick} alt="Quick quotation turnaround" width="64" height="64" loading="lazy" decoding="async" style={{ width: 64, height: 64, objectFit: 'contain' }} />
                            </div>
                            <h3>Quick Turnaround</h3>
                            <p>From quotations to confirmed tickets—our team ensures swift execution so your plans move forward without delays.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div style={{ margin: '0 auto 1.5rem', width: 72, height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <img src={iconPricing} alt="Transparent flight pricing" width="64" height="64" loading="lazy" decoding="async" style={{ width: 64, height: 64, objectFit: 'contain' }} />
                            </div>
                            <h3>Transparent Pricing</h3>
                            <p>Clear, detailed pricing with no hidden costs—you always know exactly what you&rsquo;re paying for.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div style={{ margin: '0 auto 1.5rem', width: 72, height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <img src={iconTeam} alt="Experienced travel team" width="64" height="64" loading="lazy" decoding="async" style={{ width: 64, height: 64, objectFit: 'contain' }} />
                            </div>
                            <h3>Experienced Team</h3>
                            <p>Deep industry expertise and a hands-on approach—delivering thoughtfully planned, seamlessly executed travel.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* End-to-End Process Flow */}
            <section className={styles.comparisonSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>How It Works</h2>
                        <p>From your first message to your boarding pass—here&rsquo;s what our flight concierge service looks like.</p>
                    </div>
                    <div className={styles.processGrid}>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}>1</div>
                            <h3>Share Your Requirements</h3>
                            <p>Tell Monk your travel dates, destination, number of travellers, and any preferences via chat or contact form.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}>2</div>
                            <h3>We Curate Options</h3>
                            <p>Our team identifies the best routes, fares, and airlines—optimised for cost, comfort, and convenience.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}>3</div>
                            <h3>Confirm &amp; Ticket</h3>
                            <p>You choose your preferred option; we handle booking, payment coordination, and ticket issuance.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}>4</div>
                            <h3>Board with Confidence</h3>
                            <p>We send reminders, monitor your flights, and are on standby to resolve any last-minute disruptions.</p>
                        </div>
                    </div>
                </div>
            </section>

            <FAQSection
                heading="Corporate & Group Flight FAQs"
                faqs={FLIGHT_FAQS}
            />

            <RelatedServices
                items={[
                    { title: 'Airport Chauffeur Transfers', description: 'Seamless pickups and drops synchronized with your flight arrival.', to: '/car-rental' },
                    { title: 'Business & Tourist Visas', description: 'Document verification and VFS slot tracking before you fly.', to: '/visa' },
                    { title: 'Corporate Hotel Bookings', description: 'Vetted stays and negotiated rates near your business hub.', to: '/hotels' },
                ]}
            />

            {/* Call to Action */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <h2>Ready to fly smarter?</h2>
                    <p>Skip the tab-switching and price-hunting. Let our concierge handle your air travel from start to finish.</p>
                    <div className={styles.ctaActions}>
                        <button
                            type="button"
                            className={styles.ctaButton}
                            onClick={() => openChat('Hi Monk, I need assistance booking a flight.')}
                        >
                            <MessageSquare size={20} aria-hidden="true" />
                            Chat with Monk
                        </button>
                        <Link to="/contact" className={styles.ctaSecondary}>Request Formal Quote</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FlightBooking;
