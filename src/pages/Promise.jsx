import React from 'react';
import styles from './Promise.module.css';
import SEO from '../components/common/SEO';
import RelatedServices from '../components/common/RelatedServices';
import heroImage from '../assets/images/webp/promise_hero.webp';
import womanSafetyImage from '../assets/images/webp/safe_travel_women.webp';
import iconFleet from '../assets/images/webp/icon_promise_fleet.webp';
import iconChauffeur from '../assets/images/webp/icon_promise_chauffeur.webp';
import iconMedical from '../assets/images/webp/icon_promise_medical.webp';

const PromisePage = () => {
    return (
        <div className={styles.promise}>
            <SEO
                title="Travel Safety Protocol & Women's Safety | VoyageMonk"
                description="VoyageMonk's safety infrastructure: vetted chauffeurs, inspected vehicles, medical preparedness & dedicated women business traveler safety protocols."
                canonicalPath="/promise"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'The Promise', path: '/promise' },
                ]}
            />

            {/* Hero */}
            <section className={styles.hero}>
                <img
                    src={heroImage}
                    alt="VoyageMonk corporate travel safety infrastructure and fleet readiness"
                    className={styles.heroBg}
                    width="1400"
                    height="1400"
                    fetchPriority="high"
                    decoding="async"
                />
                <div className={styles.container}>
                    <h1 className={styles.heroTitle}>Safety is Not an Option; It is Our Infrastructure</h1>
                </div>
            </section>

            {/* Safety Protocol */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <h2 className={styles.sectionTitle}>The Safety Protocol</h2>
                    <div className={styles.grid}>
                        <div className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <img src={iconFleet} alt="Fleet inspection standards" className={styles.customPromiseIcon} width="160" height="160" loading="lazy" decoding="async" />
                            </div>
                            <h3 style={{ textAlign: 'center' }}>Fleet Standards</h3>
                            <p style={{ marginTop: '1rem', color: '#555', lineHeight: '1.6', textAlign: 'center' }}>We maintain the highest standards across our fleet to ensure safety, comfort, and reliability. Our vehicles are modern, well-maintained, and regularly inspected—delivering a smooth and secure travel experience every time.</p>
                        </div>

                        <div className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <img src={iconChauffeur} alt="Background-verified chauffeur vetting" className={styles.customPromiseIcon} width="160" height="160" loading="lazy" decoding="async" />
                            </div>
                            <h3 style={{ textAlign: 'center' }}>Chauffeur Vetting</h3>
                            <p style={{ marginTop: '1rem', color: '#555', lineHeight: '1.6', textAlign: 'center' }}>We don&rsquo;t just assign drivers—we select professionals you can trust. Each chauffeur is carefully screened, trained, and evaluated to meet the highest standards of safety and service.</p>
                        </div>

                        <div className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <img src={iconMedical} alt="First-aid and medical emergency preparedness" className={styles.customPromiseIcon} width="160" height="160" loading="lazy" decoding="async" />
                            </div>
                            <h3 style={{ textAlign: 'center' }}>Medical Preparedness</h3>
                            <p style={{ marginTop: '1rem', color: '#555', lineHeight: '1.6', textAlign: 'center' }}>At VoyageMonk, we go the extra mile to ensure your safety. With first-aid–equipped vehicles, trained staff, and access to emergency support, we are prepared to handle unforeseen situations—so you can travel with confidence and peace of mind.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Female Traveler Safety */}
            <section className={`${styles.section} ${styles.altBg}`}>
                <div className={styles.container}>
                    <div className={styles.split}>
                        <div className={styles.textContent}>
                            <h2 className={styles.sectionTitle} style={{ textAlign: 'left' }}>Women&rsquo;s Travel Safety</h2>
                            <p className={styles.lead} style={{ fontSize: '1.2rem', lineHeight: '1.8', color: '#555' }}>
                                We are committed to providing a safe and secure travel environment for women at every step. With verified chauffeurs, real-time support, and strict safety protocols, we ensure every journey is handled with the highest level of care, respect, and professionalism.
                            </p>
                        </div>
                        <div className={styles.imageWrapper}>
                            <img
                                src={womanSafetyImage}
                                alt="VoyageMonk safe and secure corporate travel standards for women business delegates"
                                width="1280"
                                height="1280"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <RelatedServices
                items={[
                    { title: 'Executive Chauffeur Cars', description: 'Book vetted chauffeur-driven sedans, SUVs, and airport transfers.', to: '/car-rental' },
                    { title: 'Managed Corporate Desk', description: 'Duty-of-care travel management for your company.', to: '/corporate-travel' },
                    { title: 'Contact Desk', description: 'Speak with our Bengaluru operations team about corporate SLAs.', to: '/contact' },
                ]}
            />
        </div>
    );
};

export default PromisePage;
