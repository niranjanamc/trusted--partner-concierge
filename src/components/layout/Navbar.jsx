import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Plane, Building2, Car, Briefcase, ShieldCheck, Info, FileText, Compass, PhoneCall } from 'lucide-react';
import styles from './Navbar.module.css';
import logoImage from '../../assets/images/webp/voyage_monk_logo_v2.webp';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsOpen(false);
    }, [location]);

    const navClass = (path) =>
        `${styles.navLink} ${location.pathname === path ? styles.activeLink : ''}`;

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} aria-label="Primary Navigation">
            <div className={styles.container}>
                <Link to="/" className={styles.logo} aria-label="VoyageMonk Home">
                    <img
                        src={logoImage}
                        alt="VoyageMonk — Corporate Travel & Luxury Concierge"
                        width="325"
                        height="150"
                        fetchPriority="high"
                    />
                </Link>

                {/* Desktop Menu */}
                <div className={styles.desktopMenu}>
                    <Link to="/corporate-travel" className={navClass('/corporate-travel')} aria-current={location.pathname === '/corporate-travel' ? 'page' : undefined}>
                        <Briefcase size={15} aria-hidden="true" /> Corporate
                    </Link>
                    <Link to="/luxury-concierge" className={navClass('/luxury-concierge')} aria-current={location.pathname === '/luxury-concierge' ? 'page' : undefined}>
                        <Compass size={15} aria-hidden="true" /> Concierge
                    </Link>
                    <Link to="/flight-booking" className={navClass('/flight-booking')} aria-current={location.pathname === '/flight-booking' ? 'page' : undefined}>
                        <Plane size={15} aria-hidden="true" /> Flights
                    </Link>
                    <Link to="/hotels" className={navClass('/hotels')} aria-current={location.pathname === '/hotels' ? 'page' : undefined}>
                        <Building2 size={15} aria-hidden="true" /> Hotels
                    </Link>
                    <Link to="/car-rental" className={navClass('/car-rental')} aria-current={location.pathname === '/car-rental' ? 'page' : undefined}>
                        <Car size={15} aria-hidden="true" /> Cars
                    </Link>
                    <Link to="/corporate-events" className={navClass('/corporate-events')} aria-current={location.pathname === '/corporate-events' ? 'page' : undefined}>
                        <Briefcase size={15} aria-hidden="true" /> MICE
                    </Link>
                    <Link to="/visa" className={navClass('/visa')} aria-current={location.pathname === '/visa' ? 'page' : undefined}>
                        <FileText size={15} aria-hidden="true" /> Visa
                    </Link>
                    <Link to="/about" className={navClass('/about')} aria-current={location.pathname === '/about' ? 'page' : undefined}>
                        <Info size={15} aria-hidden="true" /> About
                    </Link>
                    <Link to="/contact" className={`${styles.navLink} ${styles.cta}`} aria-current={location.pathname === '/contact' ? 'page' : undefined}>
                        <PhoneCall size={15} aria-hidden="true" /> Contact
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    className={styles.mobileToggle}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                </button>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className={styles.mobileMenu}>
                        <Link to="/corporate-travel" className={styles.mobileLink} onClick={() => setIsOpen(false)}><Briefcase size={18} aria-hidden="true" /> Corporate Travel</Link>
                        <Link to="/luxury-concierge" className={styles.mobileLink} onClick={() => setIsOpen(false)}><Compass size={18} aria-hidden="true" /> Luxury Concierge</Link>
                        <Link to="/flight-booking" className={styles.mobileLink} onClick={() => setIsOpen(false)}><Plane size={18} aria-hidden="true" /> Flights</Link>
                        <Link to="/hotels" className={styles.mobileLink} onClick={() => setIsOpen(false)}><Building2 size={18} aria-hidden="true" /> Hotels</Link>
                        <Link to="/car-rental" className={styles.mobileLink} onClick={() => setIsOpen(false)}><Car size={18} aria-hidden="true" /> Car Rental</Link>
                        <Link to="/corporate-events" className={styles.mobileLink} onClick={() => setIsOpen(false)}><Briefcase size={18} aria-hidden="true" /> MICE &amp; Events</Link>
                        <Link to="/visa" className={styles.mobileLink} onClick={() => setIsOpen(false)}><FileText size={18} aria-hidden="true" /> Visa</Link>
                        <Link to="/promise" className={styles.mobileLink} onClick={() => setIsOpen(false)}><ShieldCheck size={18} aria-hidden="true" /> The Promise</Link>
                        <Link to="/about" className={styles.mobileLink} onClick={() => setIsOpen(false)}><Info size={18} aria-hidden="true" /> About Us</Link>
                        <Link to="/contact" className={styles.mobileLink} onClick={() => setIsOpen(false)}><PhoneCall size={18} aria-hidden="true" /> Contact Us</Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
