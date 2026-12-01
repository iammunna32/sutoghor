import React, { useEffect, Suspense, lazy } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import {
  ScrollProgressThread,
  FlyingCartOverlay
} from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';

// Route-level code splitting: /admin is a 100% separate lazy chunk (0 bytes added to public initial JS)
const AdminApp = lazy(() =>
  import('./admin/AdminApp').then((m) => ({ default: m.AdminApp }))
);
const TrackOrderPage = lazy(() =>
  import('./pages/TrackOrderPage').then((m) => ({ default: m.TrackOrderPage }))
);
const CustomCmsPage = lazy(() =>
  import('./pages/CustomCmsPage').then((m) => ({ default: m.CustomCmsPage }))
);
const ShortLinkRedirectPage = lazy(() =>
  import('./pages/ShortLinkRedirectPage').then((m) => ({
    default: m.ShortLinkRedirectPage
  }))
);
const ShopPage = lazy(() =>
  import('./pages/ShopPage').then((m) => ({ default: m.ShopPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({
    default: m.ProductDetailPage
  }))
);
const CartCheckoutPage = lazy(() =>
  import('./pages/CartCheckoutPage').then((m) => ({
    default: m.CartCheckoutPage
  }))
);
const CraftsPage = lazy(() =>
  import('./pages/CraftsPage').then((m) => ({ default: m.CraftsPage }))
);
const StoryPage = lazy(() =>
  import('./pages/StoryPage').then((m) => ({ default: m.StoryPage }))
);
const DeliveryFaqPage = lazy(() =>
  import('./pages/DeliveryFaqPage').then((m) => ({
    default: m.DeliveryFaqPage
  }))
);
const ContactGiftingPage = lazy(() =>
  import('./pages/ContactGiftingPage').then((m) => ({
    default: m.ContactGiftingPage
  }))
);
const LegalPage = lazy(() =>
  import('./pages/LegalAnd404Pages').then((m) => ({ default: m.LegalPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/LegalAnd404Pages').then((m) => ({ default: m.NotFoundPage }))
);
const GlobalOverlays = lazy(() =>
  import('./components/GlobalOverlays').then((m) => ({
    default: m.GlobalOverlays
  }))
);

function ScrollToTopOrHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-bg">
      <div className="w-8 h-8 rounded-full border-2 border-primary/20 border-t-accent animate-spin" />
    </div>
  );
}

function AppShell() {
  const { flyingItem, storeAvailability, lang } = useStore();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  // Pause CSS animations when browser tab is hidden
  useEffect(() => {
    const onVisibility = () => {
      document.body.classList.toggle('tab-hidden', document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  if (isAdminRoute) {
    return (
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/admin/*" element={<AdminApp />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <>
      <ScrollToTopOrHash />
      <ScrollProgressThread />
      <FlyingCartOverlay flyingItem={flyingItem} />
      <div className="min-h-screen flex flex-col bg-bg text-ink overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-pill focus:bg-primary focus:text-bg focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <Header />
        {storeAvailability?.maintenanceMode && (
          <div
            role="status"
            className="bg-accent text-white text-xs sm:text-sm font-semibold py-2.5 px-4 text-center border-b border-black/10"
          >
            {lang === 'bn'
              ? 'সুতো ঘর বর্তমানে সাময়িক রক্ষণাবেক্ষণের অধীনে রয়েছে। খুব শীঘ্রই সব স্বাভাবিক হয়ে যাবে।'
              : 'Suto Ghor is currently under brief maintenance. You can still browse our crafts and we will be right back.'}
          </div>
        )}
        <main id="main-content" className="flex-1 min-w-0">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/shop/:categorySlug" element={<ShopPage />} />
              <Route
                path="/shop/:categorySlug/:subcategorySlug"
                element={<ShopPage />}
              />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartCheckoutPage />} />
              <Route path="/checkout" element={<CartCheckoutPage />} />
              <Route path="/track-order" element={<TrackOrderPage />} />
              <Route path="/p/:slug" element={<CustomCmsPage />} />
              <Route path="/go/:slug" element={<ShortLinkRedirectPage />} />
              <Route path="/crafts" element={<CraftsPage />} />
              <Route path="/makers" element={<Navigate to="/crafts" replace />} />
              <Route path="/story" element={<StoryPage />} />
              <Route path="/delivery-faq" element={<DeliveryFaqPage />} />
              <Route path="/contact-gifting" element={<ContactGiftingPage />} />
              <Route path="/legal" element={<LegalPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <Suspense fallback={null}>
          <GlobalOverlays />
        </Suspense>
      </div>
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </StoreProvider>
  );
}
