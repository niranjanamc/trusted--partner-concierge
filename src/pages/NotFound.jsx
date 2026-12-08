import React from 'react';
import { Link } from 'react-router-dom';
import { Home, PhoneCall, MessageSquare } from 'lucide-react';
import SEO from '../components/common/SEO';
import { useChat } from '../context/ChatContext';
import styles from './NotFound.module.css';

const NotFound = () => {
    const { openChat } = useChat();

    return (
        <section className={styles.page} aria-labelledby="not-found-heading">
            <SEO
                title="Page Not Found | VoyageMonk"
                description="The page you requested could not be found on VoyageMonk. Explore corporate travel, luxury concierge, flights, hotels, car rentals, or contact our Bengaluru desk."
                noindex
            />
            <div className={styles.card}>
                <p className={styles.code}>404</p>
                <h1 id="not-found-heading" className={styles.title}>We Could Not Find That Page</h1>
                <p className={styles.text}>
                    The link may have moved or expired. Explore our corporate travel and luxury concierge services below, or chat directly with Monk.
                </p>
                <div className={styles.actions}>
                    <Link to="/" className={styles.primaryBtn}>
                        <Home size={18} aria-hidden="true" /> Back to Home
                    </Link>
                    <Link to="/contact" className={styles.secondaryBtn}>
                        <PhoneCall size={18} aria-hidden="true" /> Contact Desk
                    </Link>
                    <button
                        type="button"
                        className={styles.secondaryBtn}
                        onClick={() => openChat()}
                    >
                        <MessageSquare size={18} aria-hidden="true" /> Chat with Monk
                    </button>
                </div>
            </div>
        </section>
    );
};

export default NotFound;
