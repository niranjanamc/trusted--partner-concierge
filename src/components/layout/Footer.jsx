import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import styles from './Footer.module.css';
import { trackEvent } from '../../utils/analytics';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Brand Column */}
                    <div className={styles.column}>
                        <p className={styles.brand}>voyagemonk.com</p>
                        <p className={styles.tagline}>
                            Smart travel. Trusted service. Seamless execution. Backed by 17+ years of corporate &amp; bespoke hospitality expertise.
                        </p>
                    </div>

                    {/* Solutions & Company */}
                    <div className={styles.column}>
                        <p className={styles.heading}>Solutions</p>
                        <ul className={styles.links}>
                            <li><Link to="/corporate-travel">Corporate Travel Desk</Link></li>
                            <li><Link to="/luxury-concierge">Luxury Concierge</Link></li>
                            <li><Link to="/promise">Safety Protocol</Link></li>
                            <li><Link to="/about">About VoyageMonk</Link></li>
                            <li><Link to="/contact">Contact Desk</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className={styles.column}>
                        <p className={styles.heading}>Services</p>
                        <ul className={styles.links}>
                            <li><Link to="/flight-booking">Corporate Flights</Link></li>
                            <li><Link to="/hotels">Hotels &amp; Retreats</Link></li>
                            <li><Link to="/car-rental">Chauffeur Car Rental</Link></li>
                            <li><Link to="/corporate-events">MICE &amp; Offsites</Link></li>
                            <li><Link to="/visa">Visa Assistance</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info (Consistent NAP) */}
                    <div className={styles.column}>
                        <p className={styles.heading}>Contact</p>
                        <ul className={styles.contactList}>
                            <li>
                                <Mail size={16} aria-hidden="true" />
                                <a
                                    href="mailto:info@voyagemonk.com"
                                    onClick={() => trackEvent('email_click', { location: 'footer' })}
                                >
                                    info@voyagemonk.com
                                </a>
                            </li>
                            <li>
                                <Phone size={16} aria-hidden="true" />
                                <a
                                    href="tel:+919663711398"
                                    onClick={() => trackEvent('phone_click', { location: 'footer' })}
                                >
                                    +91 96637 11398
                                </a>
                            </li>
                            <li>
                                <MessageCircle size={16} aria-hidden="true" />
                                <a
                                    href="https://wa.me/919663711398"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                                >
                                    Chat on WhatsApp
                                </a>
                            </li>
                            <li>
                                <MapPin size={16} aria-hidden="true" />
                                <span>HSR Layout 5th Sector, Bengaluru, Karnataka 560102, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>&copy; {new Date().getFullYear()} VoyageMonk (voyagemonk.com). All rights reserved.</p>
                    <div className={styles.legal}>
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
