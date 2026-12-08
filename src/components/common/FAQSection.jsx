import React, { useId } from 'react';
import styles from './FAQSection.module.css';

/**
 * Accessible FAQ accordion built with native <details>/<summary> elements
 * matching Modern Web Guidance best practices (no nested headings inside <summary>).
 */
const FAQSection = ({ heading = 'Frequently Asked Questions', subtitle, faqs = [] }) => {
    const headingId = useId();

    if (!faqs.length) return null;

    return (
        <section className={styles.faqSection} aria-labelledby={headingId}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 id={headingId} className={styles.title}>{heading}</h2>
                    {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                </div>

                <div className={styles.accordion}>
                    {faqs.map((faq, idx) => (
                        <details key={idx} className={styles.item}>
                            <summary className={styles.summary}>
                                <span className={styles.chevron} aria-hidden="true" />
                                <span>{faq.question}</span>
                            </summary>
                            <div className={styles.answer}>
                                <p>{faq.answer}</p>
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
