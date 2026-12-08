import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/common/ScrollToTop';
import ErrorBoundary from './components/common/ErrorBoundary';
import ChatWidget from './components/chat/ChatWidget';
import { ChatProvider } from './context/ChatContext';
import { initAnalytics, trackPageView } from './utils/analytics';
import './styles/App.css';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const CorporateTravel = lazy(() => import('./pages/CorporateTravel'));
const LuxuryConcierge = lazy(() => import('./pages/LuxuryConcierge'));
const About = lazy(() => import('./pages/About'));
const CorporateEvents = lazy(() => import('./pages/CorporateEvents'));
const FlightBooking = lazy(() => import('./pages/FlightBooking'));
const Hotels = lazy(() => import('./pages/Hotels'));
const CarRental = lazy(() => import('./pages/CarRental'));
const Visa = lazy(() => import('./pages/Visa'));
const PromisePage = lazy(() => import('./pages/Promise'));
const Contact = lazy(() => import('./pages/Contact'));
const Terms = lazy(() => import('./pages/Terms'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const NotFound = lazy(() => import('./pages/NotFound'));

const RouteAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    trackPageView(`${location.pathname}${location.search}`, document.title);
  }, [location.pathname, location.search]);

  return null;
};

const Loading = () => (
  <div style={{
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'var(--color-navy)',
  }}>
    Loading...
  </div>
);

function App() {
  return (
    <HelmetProvider>
      <ChatProvider>
        <Router>
          <ScrollToTop />
          <RouteAnalytics />
          <Layout>
            <ErrorBoundary>
              <Suspense fallback={<Loading />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/corporate-travel" element={<CorporateTravel />} />
                  <Route path="/luxury-concierge" element={<LuxuryConcierge />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/corporate-events" element={<CorporateEvents />} />
                  <Route path="/flight-booking" element={<FlightBooking />} />
                  <Route path="/hotels" element={<Hotels />} />
                  <Route path="/car-rental" element={<CarRental />} />
                  <Route path="/visa" element={<Visa />} />
                  <Route path="/promise" element={<PromisePage />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="/privacy" element={<PrivacyPolicy />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </Layout>
          <ChatWidget />
        </Router>
      </ChatProvider>
    </HelmetProvider>
  );
}

export default App;
