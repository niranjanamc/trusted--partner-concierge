import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import styles from './RelatedServices.module.css';

const RelatedServices = ({ heading = 'Related Concierge Services', items = [] }) => {
    if (!items.length) return null;

    return (
        <section className={styles.section} aria-label={heading}>
            <div className={styles.container}>
                <h2 className={styles.heading}>{heading}</h2>
                <div className={styles.grid}>
                    {items.map((item) => (
                        <Link key={item.to} to={item.to} className={styles.card}>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <span className={styles.linkText}>
                                Explore <ArrowRight size={16} aria-hidden="true" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RelatedServices;
