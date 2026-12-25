import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { REVIEWS as INITIAL_REVIEWS } from './data/travelData';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PackageModal from './components/PackageModal';
import InquiryModal from './components/InquiryModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import {
  PageTransition,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import HomePage from './pages/HomePage';
import PackagesPage from './pages/PackagesPage';
import ReviewsPage from './pages/ReviewsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

const STORAGE_KEY = 'rtw_custom_reviews_v1';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryDestination, setInquiryDestination] = useState('');
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return [...parsed, ...INITIAL_REVIEWS];
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_REVIEWS;
  });

  const handleOpenInquiry = (dest = '') => {
    setInquiryDestination(dest);
    setInquiryOpen(true);
  };

  const handleAddReview = (newReview) => {
    setReviews((prev) => [newReview, ...prev]);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const customOnly = saved ? JSON.parse(saved) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([newReview, ...customOnly]));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <ScrollProgressBar />

      <div className="min-h-screen flex flex-col bg-ivory text-noir-900">
        <Navbar onOpenInquiry={handleOpenInquiry} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <HomePage
                      onSelectPackage={setSelectedPackage}
                      onOpenInquiry={handleOpenInquiry}
                      reviews={reviews}
                    />
                  </PageTransition>
                }
              />
              <Route
                path="/packages"
                element={
                  <PageTransition>
                    <PackagesPage
                      onSelectPackage={setSelectedPackage}
                      onOpenInquiry={handleOpenInquiry}
                    />
                  </PageTransition>
                }
              />
              <Route
                path="/reviews"
                element={
                  <PageTransition>
                    <ReviewsPage
                      reviews={reviews}
                      onAddReview={handleAddReview}
                    />
                  </PageTransition>
                }
              />
              <Route
                path="/about"
                element={
                  <PageTransition>
                    <AboutPage onOpenInquiry={handleOpenInquiry} />
                  </PageTransition>
                }
              />
              <Route
                path="/contact"
                element={
                  <PageTransition>
                    <ContactPage />
                  </PageTransition>
                }
              />
              <Route
                path="*"
                element={
                  <PageTransition>
                    <HomePage
                      onSelectPackage={setSelectedPackage}
                      onOpenInquiry={handleOpenInquiry}
                      reviews={reviews}
                    />
                  </PageTransition>
                }
              />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer onOpenInquiry={handleOpenInquiry} />

        <PackageModal
          pkg={selectedPackage}
          onClose={() => setSelectedPackage(null)}
          onInquire={handleOpenInquiry}
        />

        <InquiryModal
          isOpen={inquiryOpen}
          initialDestination={inquiryDestination}
          onClose={() => setInquiryOpen(false)}
        />

        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
