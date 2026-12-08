import React from 'react';
import { Link } from 'react-router-dom';
import { FileWarning, CheckCircle, Clock, ShieldCheck, Mail, CalendarCheck, MessageSquare } from 'lucide-react';
import styles from './Visa.module.css';
import SEO from '../components/common/SEO';
import FAQSection from '../components/common/FAQSection';
import RelatedServices from '../components/common/RelatedServices';
import { serviceSchemas, buildFaqSchema } from '../data/seoSchemas';
import { useChat } from '../context/ChatContext';
import heroImage from '../assets/images/webp/visa_hero.webp';

const VISA_FAQS = [
    {
        question: 'Which countries does VoyageMonk provide business and tourist visa assistance for?',
        answer: 'We assist travelers departing from India with visa documentation, application reviews, and appointment scheduling across Schengen states, the UK, USA, Singapore, UAE, Australia, and global business hubs.',
    },
    {
        question: 'Does VoyageMonk guarantee visa approval?',
        answer: 'No travel agency can guarantee an embassy or consulate decision, as final issuance rests solely with sovereign authorities. What we provide is rigorous pre-screening and compliant documentation to minimize technical rejections.',
    },
    {
        question: 'Can you assist with VFS Global biometric appointment slots and corporate delegations?',
        answer: 'Yes. We track slot availability, organize invitation letters and corporate sponsorship proofs, and coordinate schedules for individual executives as well as multi-person business delegations.',
    },
    {
        question: 'Can visa assistance be bundled with corporate flights and hotel bookings?',
        answer: 'Yes. We align confirmed flight itineraries, vetted hotel reservations, and travel insurance requirements directly with your visa checklist.',
    },
];

const Visa = () => {
    const { openChat } = useChat();

    return (
        <div className={styles.visaPage}>
            <SEO
                title="Business & Tourist Visa Assistance India | VoyageMonk"
                description="Concierge business and tourist visa assistance in Bangalore. Document audits, VFS biometric slot support & high-accuracy pre-screening worldwide."
                canonicalPath="/visa"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Visa Assistance', path: '/visa' },
                ]}
                schema={[serviceSchemas.visa, buildFaqSchema(VISA_FAQS)]}
            />

            {/* Hero Section */}
            <section className={styles.hero}>
                <img
                    src={heroImage}
                    alt="Business and tourist visa documentation concierge in Bengaluru"
                    className={styles.heroBg}
                    width="1400"
                    height="1400"
                    fetchPriority="high"
                    decoding="async"
                />
                <div className={styles.container}>
                    <h1 className={styles.heroTitle}>Business &amp; Leisure Visa Assistance Concierge</h1>
                </div>
            </section>

            {/* Pain Points vs Solutions */}
            <section className={styles.comparisonSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>The Complexity of Visa Processing</h2>
                        <p>Securing an international visa from India is notoriously complex. We transform these systemic bottlenecks into a seamless, concierge-managed experience.</p>
                    </div>

                    <div className={styles.comparisonGrid}>
                        <div className={styles.painPointCard}>
                            <div className={styles.iconWrapper}><FileWarning size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>The Documentation Maze</h3>
                            <p className={styles.cardText}>Navigating endless checklists, contradictory embassy guidelines, and strict financial proof formatting often leads to technical rejections.</p>
                        </div>

                        <div className={styles.solutionCard}>
                            <div className={styles.iconWrapper}><CheckCircle size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Concierge-Level Doc Prep</h3>
                            <p className={styles.cardText}>Our experts audit, format, and organize every document before submission, ensuring 100% compliance with current embassy standards.</p>
                        </div>

                        <div className={styles.painPointCard}>
                            <div className={styles.iconWrapper}><Clock size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Appointment Bottlenecks</h3>
                            <p className={styles.cardText}>Dealing with VFS Global slot scarcity, sudden system downtimes, and months-long waits for biometrics appointments.</p>
                        </div>

                        <div className={styles.solutionCard}>
                            <div className={styles.iconWrapper}><CalendarCheck size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Priority Slot Assistance</h3>
                            <p className={styles.cardText}>We utilize dedicated tracking and established processes to secure timely appointment bookings, saving you weeks of waiting.</p>
                        </div>

                        <div className={styles.painPointCard}>
                            <div className={styles.iconWrapper}><ShieldCheck size={32} color="#E53E3E" aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Rejection Risks</h3>
                            <p className={styles.cardText}>High stakes and non-refundable fees are at risk over minor technical errors on forms or insufficient travel itineraries.</p>
                        </div>

                        <div className={styles.solutionCard}>
                            <div className={styles.iconWrapper}><ShieldCheck size={32} aria-hidden="true" /></div>
                            <h3 className={styles.cardTitle}>Expert Pre-Screening</h3>
                            <p className={styles.cardText}>We conduct rigorous pre-screening and interview guidance if required to eliminate avoidable paperwork errors.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* End-to-End Flow */}
            <section className={styles.processSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2>End-to-End Service Execution</h2>
                        <p>A transparent, step-by-step workflow designed to eliminate anxiety and keep you informed.</p>
                    </div>

                    <div className={styles.processGrid}>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}>1</div>
                            <h3>Expert Consultation</h3>
                            <p>We analyze your travel profile, destination requirements, and identify potential red flags immediately.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}>2</div>
                            <h3>Document Collection</h3>
                            <p>We provide a curated, simplified checklist and assist in gathering and formatting all required financial and personal proofs.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}>3</div>
                            <h3>Application &amp; Biometrics</h3>
                            <p>We handle complex form filling, schedule biometric slots, and guide you through the VFS submission process.</p>
                        </div>
                        <div className={styles.processStep}>
                            <div className={styles.stepNumber}>4</div>
                            <h3>Tracking &amp; Delivery</h3>
                            <p>Real-time status follow-up on your passport until it is securely returned to you.</p>
                        </div>
                    </div>
                </div>
            </section>

            <FAQSection
                heading="Business & Tourist Visa FAQs"
                faqs={VISA_FAQS}
            />

            <RelatedServices
                items={[
                    { title: 'International Flights', description: 'Book compliant round-trip itineraries aligned with your visa dates.', to: '/flight-booking' },
                    { title: 'Global Hotel Stays', description: 'Confirmed corporate and leisure hotel bookings for visa packets.', to: '/hotels' },
                    { title: 'Corporate Travel Desk', description: 'Unified outbound travel support for enterprise teams.', to: '/corporate-travel' },
                ]}
            />

            {/* Call to Action */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <h2>Ready to simplify your visa?</h2>
                    <p>Stop stressing over paperwork. Let our experts handle the complexity while you prepare for your trip.</p>
                    <div className={styles.ctaActions}>
                        <button
                            type="button"
                            className={styles.ctaButton}
                            onClick={() => openChat('Hi Monk, I need visa assistance.')}
                        >
                            <MessageSquare size={20} aria-hidden="true" />
                            Chat with Monk
                        </button>
                        <Link to="/contact" className={styles.ctaSecondary}>
                            <Mail size={18} aria-hidden="true" />
                            Consult a Visa Expert
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Visa;
