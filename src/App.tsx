import React, { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ToastRegion } from './components/ToastRegion';
import { ConfettiBurst } from './components/Transitions';
import { StoreProvider, useStore } from './context/StoreContext';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import {
  CookiePolicyPage,
  PrivacyPolicyPage,
  RefundPolicyPage,
  ShippingPolicyPage,
  TermsPage,
} from './pages/LegalPages';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';
import { StoryPage } from './pages/StoryPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { WishlistPage } from './pages/WishlistPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const NotFoundPage: React.FC = () => (
  <div className="container" style={{ paddingBlock: '5.5rem', textAlign: 'center' }}>
    <h1 className="font-display" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
      404
    </h1>
    <p style={{ color: 'var(--ink-soft)', marginBottom: '1.5rem' }}>
      Looks like someone snacked this page. Let’s get you back to the jars.
    </p>
    <Link to="/" className="btn btn-lime">
      Back to Home
    </Link>
  </div>
);

const AppShell: React.FC = () => {
  const { confettiKey } = useStore();
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/cookies" element={<CookiePolicyPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <CookieBanner />
      <ToastRegion />
      <ConfettiBurst triggerKey={confettiKey} />
    </>
  );
};

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
