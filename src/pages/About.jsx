import React from 'react';
import { MapPin, Clock, Coffee, Sun } from 'lucide-react';
import styles from './About.module.css';
import SEO from '../components/common/SEO';
import RelatedServices from '../components/common/RelatedServices';
import { organizationSchema } from '../data/seoSchemas';
import heroImage from '../assets/images/webp/about_hero.webp';
import aboutStoryImage from '../assets/images/webp/about_story.webp';
import homeHeroImage from '../assets/images/webp/home_hero.webp';
import travelTransportImage from '../assets/images/webp/travel_transport.webp';
import corporateOffsiteImage from '../assets/images/webp/corporate_offsite.webp';
import groupHotelsImage from '../assets/images/webp/group_hotels.webp';
import travelDocsImage from '../assets/images/webp/travel_docs.webp';
import iconPersonalisation from '../assets/images/webp/icon_personalisation.webp';
import iconComfort from '../assets/images/webp/icon_comfort.webp';
import iconTrust from '../assets/images/webp/icon_trust.webp';
import iconDelight from '../assets/images/webp/icon_delight.webp';
import airportImage from '../assets/images/webp/airport_transfers.webp';

const About = () => {
    return (
        <div className={styles.about}>
            <SEO
                title="About VoyageMonk | 17+ Years Travel Concierge India"
                description="Meet VoyageMonk: Bengaluru corporate travel & luxury concierge backed by 17+ years of hospitality expertise, transparent processes & 24/7 human support."
                canonicalPath="/about"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'About Us', path: '/about' },
                ]}
                schema={organizationSchema}
            />

            {/* Hero */}
            <section className={styles.hero}>
                <img
                    src={heroImage}
                    alt="VoyageMonk corporate and bespoke travel concierge across India"
                    className={styles.heroBg}
                    width="1280"
                    height="1280"
                    fetchPriority="high"
                    decoding="async"
                />
                <div className={styles.container}>
                    <h1 className={styles.heroTitle}>17+ Years of Trusted Corporate &amp; Bespoke Travel</h1>
                    <p className={styles.heroSubtitle}>
                        Across India and worldwide, we craft journeys built on trust, comfort, and personalized hospitality.
                    </p>
                </div>
            </section>

            {/* About Us */}
            <section className={styles.story}>
                <div className={styles.container}>
                    <div className={styles.storyContent}>
                        <div className={styles.storyText}>
                            <h2 className={styles.sectionTitle} style={{ textAlign: 'left' }}>About Us</h2>
                            <p>
                                VoyageMonk is a Bengaluru-based corporate travel specialist and luxury concierge with 17+ years of experience—where professionalism meets personalized service to create seamless and secure journeys.
                            </p>

                            <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Our Mission</h3>
                            <p>
                                To empower corporate travel desks and discerning travelers with reliable, efficient, and well-managed travel solutions that optimize time, cost, and traveler experience.
                            </p>

                            <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Our Vision</h3>
                            <p>
                                To lead in corporate travel and bespoke hospitality by delivering dependable, thoughtfully curated, and customer-centric experiences for businesses, MICE events, and private journeys.
                            </p>
                        </div>
                        <div className={styles.storyImage}>
                            <img
                                src={aboutStoryImage}
                                alt="VoyageMonk corporate hospitality and travel specialist reviewing business itinerary"
                                width="1000"
                                height="562"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className={styles.dna}>
                <div className={styles.container}>
                    <h2 className={styles.sectionTitle}>Our Values</h2>
                    <div className={styles.dnaGrid}>
                        <div className={styles.dnaCard}>
                            <div className={styles.iconWrapper}>
                                <img src={iconPersonalisation} alt="Personalisation icon" className={styles.customIcon} width="160" height="160" loading="lazy" decoding="async" />
                            </div>
                            <h3>Personalisation</h3>
                            <p>We take the time to understand what matters most to you. Whether it's comfort, exploration, or a perfect balance of both, we craft journeys that feel personal, effortless, and truly yours.</p>
                        </div>
                        <div className={styles.dnaCard}>
                            <div className={styles.iconWrapper}>
                                <img src={iconComfort} alt="Comfort and Convenience icon" className={styles.customIcon} width="160" height="160" loading="lazy" decoding="async" />
                            </div>
                            <h3>Comfort &amp; Convenience</h3>
                            <p>Travel should feel effortless. We simplify every step—from bookings to on-ground coordination—ensuring a smooth, comfortable, and hassle-free journey from start to finish.</p>
                        </div>
                        <div className={styles.dnaCard}>
                            <div className={styles.iconWrapper}>
                                <img src={iconTrust} alt="Trust and Reliability icon" className={styles.customIcon} width="160" height="160" loading="lazy" decoding="async" />
                            </div>
                            <h3>Trust &amp; Reliability</h3>
                            <p>You deserve a travel partner you can rely on without hesitation. We prioritize your safety, comfort, and peace of mind by delivering consistent, dependable service at every stage of your journey.</p>
                        </div>
                        <div className={styles.dnaCard}>
                            <div className={styles.iconWrapper}>
                                <img src={iconDelight} alt="Customer Delight icon" className={styles.customIcon} width="160" height="160" loading="lazy" decoding="async" />
                            </div>
                            <h3>Customer Delight</h3>
                            <p>We go beyond delivering services—we create experiences that leave a lasting impression. Every journey is thoughtfully designed to exceed expectations, with attention to detail, personalized touches, and a commitment to making every moment truly special.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Services */}
            <section className={styles.servicesSection}>
                <div className={styles.container}>
                    <h2 className={styles.sectionTitle}>Our Services</h2>
                    <div className={styles.servicesGrid}>
                        <article className={styles.serviceCard}>
                            <img src={homeHeroImage} alt="Curated tours and heritage experiences in Bengaluru and Karnataka" className={styles.serviceCardImage} width="1400" height="877" loading="lazy" decoding="async" />
                            <div className={styles.serviceCardContent}>
                                <h3>Tours &amp; Experiences</h3>
                                <p className={styles.serviceDescription}>
                                    From Bengaluru to the most sought-after destinations across India and abroad—experience refined travel with private vehicles, luxury cars, tempo travellers, dedicated guides, and personalized itineraries.
                                </p>
                                <ul className={styles.serviceFeatures}>
                                    <li><MapPin size={16} aria-hidden="true" /> Bangalore Full-Day Local Tours</li>
                                    <li><MapPin size={16} aria-hidden="true" /> Custom Domestic &amp; Global Itineraries</li>
                                    <li><MapPin size={16} aria-hidden="true" /> Heritage, Nature, Food</li>
                                </ul>
                            </div>
                        </article>

                        <article className={styles.serviceCard}>
                            <img src={travelTransportImage} alt="Chauffeur driven sedan, SUV, and tempo traveller ground transport" className={styles.serviceCardImage} width="800" height="533" loading="lazy" decoding="async" />
                            <div className={styles.serviceCardContent}>
                                <h3>Travel &amp; Transport Services</h3>
                                <p className={styles.serviceDescription}>
                                    Delivering efficient and dependable transport for local and outstation journeys—backed by vetted chauffeurs, premium vehicles, and precise execution.
                                </p>
                                <ul className={styles.serviceFeatures}>
                                    <li><Clock size={16} aria-hidden="true" /> Local &amp; Outstation</li>
                                    <li><Clock size={16} aria-hidden="true" /> Sedan | SUV | Tempo Traveller</li>
                                    <li><Clock size={16} aria-hidden="true" /> 24x7 Support</li>
                                </ul>
                            </div>
                        </article>

                        <article className={styles.serviceCard}>
                            <img src={airportImage} alt="Executive airport transfer chauffeur service" className={styles.serviceCardImage} width="1400" height="1400" loading="lazy" decoding="async" />
                            <div className={styles.serviceCardContent}>
                                <h3>Airport Transfers</h3>
                                <p className={styles.serviceDescription}>
                                    Delivering efficient airport transfers for business travelers—powered by punctual service, trained chauffeurs, and precision execution across India.
                                </p>
                                <ul className={styles.serviceFeatures}>
                                    <li><Clock size={16} aria-hidden="true" /> On-time Guarantee</li>
                                    <li><Clock size={16} aria-hidden="true" /> Pan-India Network</li>
                                    <li><Clock size={16} aria-hidden="true" /> Hourly Rentals</li>
                                </ul>
                            </div>
                        </article>

                        <article className={styles.serviceCard}>
                            <img src={corporateOffsiteImage} alt="Corporate offsites and MICE event management" className={styles.serviceCardImage} width="800" height="534" loading="lazy" decoding="async" />
                            <div className={styles.serviceCardContent}>
                                <h3>Corporate Offsites &amp; Events</h3>
                                <p className={styles.serviceDescription}>
                                    End-to-end planning and execution of corporate offsites and events—covering travel, accommodation, logistics, and on-ground coordination for a seamless experience.
                                </p>
                                <ul className={styles.serviceFeatures}>
                                    <li><Coffee size={16} aria-hidden="true" /> Venue &amp; Hotel Booking</li>
                                    <li><Coffee size={16} aria-hidden="true" /> Team Building Activities</li>
                                    <li><Coffee size={16} aria-hidden="true" /> Event Management</li>
                                </ul>
                            </div>
                        </article>

                        <article className={styles.serviceCard}>
                            <img src={groupHotelsImage} alt="Corporate group hotel bookings and luxury stays" className={styles.serviceCardImage} width="800" height="533" loading="lazy" decoding="async" />
                            <div className={styles.serviceCardContent}>
                                <h3>Group Hotel Bookings</h3>
                                <p className={styles.serviceDescription}>
                                    Reliable hotel booking services for corporate teams, events, and large groups—ensuring quality stays, cost efficiency, and seamless coordination.
                                </p>
                                <ul className={styles.serviceFeatures}>
                                    <li><Sun size={16} aria-hidden="true" /> Resorts &amp; Hotels</li>
                                    <li><Sun size={16} aria-hidden="true" /> Day Outings</li>
                                    <li><Sun size={16} aria-hidden="true" /> On-ground Support</li>
                                </ul>
                            </div>
                        </article>

                        <article className={styles.serviceCard}>
                            <img src={travelDocsImage} alt="Passport, visa, and international travel documentation support" className={styles.serviceCardImage} width="800" height="600" loading="lazy" decoding="async" />
                            <div className={styles.serviceCardContent}>
                                <h3>Travel Documentation</h3>
                                <p className={styles.serviceDescription}>
                                    Smart, reliable travel documentation support—covering visas, permits, and compliance for both domestic and international journeys.
                                </p>
                                <ul className={styles.serviceFeatures}>
                                    <li><MapPin size={16} aria-hidden="true" /> Flight Bookings</li>
                                    <li><MapPin size={16} aria-hidden="true" /> Visa Processing</li>
                                    <li><MapPin size={16} aria-hidden="true" /> International Packages</li>
                                </ul>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            <RelatedServices
                heading="Partner With VoyageMonk"
                items={[
                    { title: 'Corporate Travel Desk', description: 'Managed B2B business travel with GST billing and 24/7 SLA.', to: '/corporate-travel' },
                    { title: 'Luxury Concierge', description: 'Bespoke itineraries for families, couples, and executives.', to: '/luxury-concierge' },
                    { title: 'The Safety Promise', description: 'Our chauffeur vetting and women traveler safety protocols.', to: '/promise' },
                    { title: 'Contact Us', description: 'Speak directly with our Bengaluru travel specialists.', to: '/contact' },
                ]}
            />
        </div>
    );
};

export default About;
