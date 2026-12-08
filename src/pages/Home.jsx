import React from 'react';
import { ArrowRight, Briefcase, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import SEO from '../components/common/SEO';
import FAQSection from '../components/common/FAQSection';
import { organizationSchema, websiteSchema, buildFaqSchema } from '../data/seoSchemas';
import homeHeroImage from '../assets/images/webp/home_hero.webp';
import nandiVineyardImage from '../assets/images/webp/nandi_vineyard.webp';
import heritageImage from '../assets/images/webp/heritage_walk.webp';
import golfImage from '../assets/images/webp/golf_morning.webp';
import iconSafety from '../assets/images/webp/icon_safety.webp';
import iconTrusted from '../assets/images/webp/icon_trusted.webp';
import iconCurated from '../assets/images/webp/icon_curated.webp';
import iconSupport from '../assets/images/webp/icon_support.webp';
import iconCustom from '../assets/images/webp/icon_custom.webp';

const HOME_FAQS = [
    {
        question: 'Does VoyageMonk serve both corporate clients and individual leisure travelers?',
        answer: 'Yes. We operate a dedicated B2B corporate travel desk (flights, hotels, chauffeur fleets, visas, and MICE offsites) alongside a bespoke B2C luxury concierge for family holidays and custom executive escapes.',
    },
    {
        question: 'Is VoyageMonk limited to Bengaluru and Karnataka?',
        answer: 'No. While our headquarters and deepest local network are in Bengaluru and Karnataka, we coordinate flights, vetted hotels, ground transport, visas, and corporate events across India and worldwide.',
    },
    {
        question: 'How does VoyageMonk ensure safety for corporate and women travelers?',
        answer: 'We follow strict safety protocols including background-verified chauffeurs, regularly inspected modern vehicles equipped with first-aid kits, and 24/7 human trip support.',
    },
    {
        question: 'How do I request a corporate proposal or book a custom trip?',
        answer: 'You can chat directly with Monk (our AI travel concierge), submit a request on our Contact page, or call/WhatsApp +91 96637 11398 for immediate assistance.',
    },
];

const Home = () => {
    return (
        <div className={styles.home}>
            <SEO
                title="VoyageMonk | Corporate Travel & Luxury Concierge India"
                description="Bengaluru corporate travel desk & luxury concierge. Flights, MICE offsites, hotels, chauffeur fleets & visas across India with 17+ years expertise."
                canonicalPath="/"
                schema={[organizationSchema, websiteSchema, buildFaqSchema(HOME_FAQS)]}
            />

            {/* Hero Section */}
            <section className={styles.hero}>
                <img
                    src={homeHeroImage}
                    alt="VoyageMonk corporate travel and luxury concierge experiences across India"
                    className={styles.heroBg}
                    width="1400"
                    height="877"
                    fetchPriority="high"
                    decoding="async"
                />
                <div className={styles.heroOverlay} aria-hidden="true"></div>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>
                        Corporate Travel Management &amp; Bespoke Luxury Concierge
                    </h1>
                    <p className={styles.heroSubtitle}>
                        Curated business logistics, MICE offsites, and tailored journeys delivered from Bengaluru across India and worldwide—backed by 17+ years of hospitality trust.
                    </p>
                    <div className={styles.heroActions}>
                        <Link to="/corporate-travel" className={styles.heroCta}>
                            <Briefcase size={18} aria-hidden="true" /> For Businesses (B2B)
                        </Link>
                        <Link to="/luxury-concierge" className={styles.heroSecondary}>
                            <Compass size={18} aria-hidden="true" /> For Travelers (B2C)
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Us Section */}
            <section className={styles.whyUs}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Why Choose voyagemonk.com?</h2>
                        <p className={styles.sectionSubtitle}>
                            Professionally curated travel backed by vetted safety, transparent pricing, and 24/7 human support
                        </p>
                    </div>

                    <div className={styles.featuresGrid}>
                        <div className={styles.featureCard}>
                            <div className={styles.iconWrapper}>
                                <img src={iconSafety} alt="Safety First vetted chauffeurs and guides" className={styles.customIcon} width="160" height="160" loading="lazy" decoding="async" />
                            </div>
                            <h3>Safety First</h3>
                            <p>We deliver safe and secure travel experiences with thoroughly vetted drivers and professionally trained guides.</p>
                        </div>

                        <div className={styles.featureCard}>
                            <div className={styles.iconWrapper}>
                                <img src={iconTrusted} alt="Trusted corporate hospitality partner" className={styles.customIcon} width="160" height="160" loading="lazy" decoding="async" />
                            </div>
                            <h3>Trusted</h3>
                            <p>We earn your trust by delivering dependable services, transparent processes, and exceptional customer care.</p>
                        </div>

                        <div className={styles.featureCard}>
                            <div className={styles.iconWrapper}>
                                <img src={iconCurated} alt="Professionally curated travel itineraries" className={styles.customIcon} width="160" height="160" loading="lazy" decoding="async" />
                            </div>
                            <h3>Professionally Curated</h3>
                            <p>Every journey is thoughtfully curated by experts, ensuring personalized experiences and flawless execution.</p>
                        </div>

                        <div className={styles.featureCard}>
                            <div className={styles.iconWrapper}>
                                <img src={iconSupport} alt="24/7 travel concierge support" className={styles.customIcon} width="160" height="160" loading="lazy" decoding="async" />
                            </div>
                            <h3>24/7 Support</h3>
                            <p>Enjoy peace of mind with our 24/7 concierge support, always available to assist you throughout your journey.</p>
                        </div>

                        <div className={styles.featureCard}>
                            <div className={styles.iconWrapper}>
                                <img src={iconCustom} alt="Custom business and leisure itineraries" className={styles.customIcon} width="160" height="160" loading="lazy" decoding="async" />
                            </div>
                            <h3>Custom Itineraries</h3>
                            <p>We design bespoke itineraries based on client requirements, ensuring flexibility, efficiency, and a superior travel experience.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Itineraries */}
            <section className={styles.featured}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Efficient Travel Plans Crafted by Experts</h2>
                        <p className={styles.sectionSubtitle}>Thoughtfully designed for executives and travelers who want to make the most of every moment away</p>
                    </div>

                    <div className={styles.carousel}>
                        <article className={styles.itineraryCard}>
                            <img
                                src={nandiVineyardImage}
                                alt="Sunrise drive to Nandi Hills and private vineyard lunch near Bengaluru"
                                className={styles.cardImage}
                                width="800"
                                height="800"
                                loading="lazy"
                                decoding="async"
                            />
                            <div className={styles.cardContent}>
                                <h3>The Saturday Tech-Detox</h3>
                                <p>A sunrise drive to Nandi Hills followed by a private vineyard lunch.</p>
                                <Link to="/luxury-concierge" className={styles.cardLink}>
                                    Explore Concierge Escapes <ArrowRight size={16} aria-hidden="true" />
                                </Link>
                            </div>
                        </article>

                        <article className={styles.itineraryCard}>
                            <img
                                src={heritageImage}
                                alt="Old Bangalore heritage walk visiting temples, markets, and silk ateliers"
                                className={styles.cardImage}
                                width="1280"
                                height="1280"
                                loading="lazy"
                                decoding="async"
                            />
                            <div className={styles.cardContent}>
                                <h3>The Sunday Heritage Walk</h3>
                                <p>Ancient temples, flower markets, and silk shopping in Old Bangalore.</p>
                                <Link to="/luxury-concierge" className={styles.cardLink}>
                                    Explore Concierge Escapes <ArrowRight size={16} aria-hidden="true" />
                                </Link>
                            </div>
                        </article>

                        <article className={styles.itineraryCard}>
                            <img
                                src={golfImage}
                                alt="Executive golf morning tee off at Prestige Golfshire"
                                className={styles.cardImage}
                                width="800"
                                height="533"
                                loading="lazy"
                                decoding="async"
                            />
                            <div className={styles.cardContent}>
                                <h3>The Executive Golf Morning</h3>
                                <p>Tee off at Prestige Golfshire with full equipment rental and luxury transfer.</p>
                                <Link to="/luxury-concierge" className={styles.cardLink}>
                                    Explore Concierge Escapes <ArrowRight size={16} aria-hidden="true" />
                                </Link>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className={styles.testimonials}>
                <div className={styles.container}>
                    <div className={styles.testimonialCard}>
                        <p className={styles.quote}>
                            &ldquo;The only service I trust for my visiting Board of Directors. Seamless, safe, and incredibly insightful.&rdquo;
                        </p>
                        <p className={styles.author}>&ndash; VP of Operations, Leading Tech MNC</p>
                    </div>
                </div>
            </section>

            <FAQSection
                heading="VoyageMonk Quick Answers"
                subtitle="How our Bengaluru corporate travel desk and luxury concierge partner with clients."
                faqs={HOME_FAQS}
            />
        </div>
    );
};

export default Home;
