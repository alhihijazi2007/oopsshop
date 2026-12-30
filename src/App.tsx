import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { COPY } from './data/oopsExperience';
import { ShopProduct } from './data/products';
import { PourFilmStage } from './components/PourFilmStage';
import { ProductsSection } from './components/ProductsSection';
import { GiftTimeline } from './components/GiftTimeline';
import { StoryFooter } from './components/StoryFooter';
import { CartEntry, RequestBagDialog } from './components/RequestBagDialog';
import { AdminDashboard } from './components/AdminDashboard';
import {
  loadStoreData,
  resetStoreData,
  saveStoreData,
  StoreData,
} from './store/shopStore';
import { trackStorefrontVisit } from './store/visitTracker';

function isAdminRoute() {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase();
  return path === '/admin' || hash === 'admin';
}

export function App() {
  const [onAdmin, setOnAdmin] = useState<boolean>(isAdminRoute);
  const [store, setStore] = useState<StoreData>(loadStoreData);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [filmLightBg, setFilmLightBg] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.innerWidth < 768 || window.innerWidth / Math.max(1, window.innerHeight) <= 0.95
      : false
  );
  const [pageLightBg, setPageLightBg] = useState<boolean | null>(null);

  // Sync browser back/forward & hash navigation between / and /admin
  useEffect(() => {
    const onRouteChange = () => setOnAdmin(isAdminRoute());
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
    };
  }, []);

  // Silently record storefront visits for the admin-only visitor counter (never visible to customers)
  useEffect(() => {
    if (onAdmin) return;
    void trackStorefrontVisit();
  }, [onAdmin]);

  // Silky Lenis scroll on the storefront only
  useEffect(() => {
    if (onAdmin) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [onAdmin]);

  // Automatically flip floating Cart button color across sections
  useEffect(() => {
    if (onAdmin) return;
    const checkSectionUnderCart = () => {
      const y = 36;
      const products = document.getElementById('products');
      const gifts = document.getElementById('gifts');
      const contact = document.getElementById('contact');

      if (contact && contact.getBoundingClientRect().top <= y) {
        setPageLightBg(true);
      } else if (gifts && gifts.getBoundingClientRect().top <= y) {
        setPageLightBg(false);
      } else if (products && products.getBoundingClientRect().top <= y) {
        setPageLightBg(true);
      } else {
        setPageLightBg(null);
      }
    };

    checkSectionUnderCart();
    window.addEventListener('scroll', checkSectionUnderCart, { passive: true });
    window.addEventListener('resize', checkSectionUnderCart);
    return () => {
      window.removeEventListener('scroll', checkSectionUnderCart);
      window.removeEventListener('resize', checkSectionUnderCart);
    };
  }, [onAdmin]);

  const handleUpdateStore = (next: StoreData) => {
    const ok = saveStoreData(next);
    if (ok) setStore(next);
    return ok;
  };

  const handleResetStore = () => {
    setStore(resetStoreData());
  };

  const goToStore = () => {
    window.history.pushState({}, '', '/');
    setOnAdmin(false);
    window.scrollTo({ top: 0 });
  };

  if (onAdmin) {
    return (
      <AdminDashboard
        store={store}
        onUpdateStore={handleUpdateStore}
        onResetStore={handleResetStore}
        onGoToStore={goToStore}
      />
    );
  }

  const handleAddProduct = (product: ShopProduct) => {
    setCart((prev) => {
      const exists = prev.find((e) => e.product.id === product.id);
      if (exists) {
        return prev.map((e) =>
          e.product.id === product.id ? { ...e, qty: e.qty + 1 } : e
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const handleAdjustQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) =>
          e.product.id === productId ? { ...e, qty: e.qty + delta } : e
        )
        .filter((e) => e.qty > 0)
    );
  };

  const totalCount = cart.reduce((sum, e) => sum + e.qty, 0);
  const cartOnLightSurface = pageLightBg !== null ? pageLightBg : filmLightBg;

  return (
    <>
      <a href="#products" className="skip-link font-anton-label">
        {COPY.skip}
      </a>

      {/* ALWAYS-VISIBLE FLOATING TOP-RIGHT CART BUTTON (COMPACT ON MOBILE — ZERO OVERLAP!) */}
      <motion.button
        type="button"
        onClick={() => setCartOpen(true)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Open shopping cart (${totalCount} items)`}
        className={`fixed top-3 right-3.5 sm:top-5 sm:right-[var(--pad)] z-50 inline-flex items-center gap-1.5 sm:gap-2.5 px-3.5 sm:px-6 py-2 sm:py-3 rounded-full border-2 font-anton-label text-[14px] sm:text-[17px] shadow-[0_12px_30px_rgba(125,20,66,0.28)] transition-colors duration-200 cursor-pointer ${
          cartOnLightSurface
            ? 'bg-[#C8296B] text-[#F5E6D3] border-[#7D1442]/35 hover:bg-[#7D1442]'
            : 'bg-[#F5E6D3] text-[#C8296B] border-[#C8296B]/25 hover:bg-[#FBF2E6]'
        }`}
      >
        <ShoppingCart className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.4]" />
        <span className="hidden sm:inline">{COPY.nav.cart}</span>
        <motion.span
          key={totalCount}
          initial={{ scale: 0.65 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 460, damping: 18 }}
          className={`inline-flex items-center justify-center min-w-[21px] h-[21px] sm:min-w-[24px] sm:h-[24px] px-1.5 rounded-full text-[12px] sm:text-[14px] leading-none ${
            cartOnLightSurface
              ? 'bg-[#F5E6D3] text-[#C8296B]'
              : 'bg-[#C8296B] text-[#F5E6D3]'
          }`}
        >
          {totalCount}
        </motion.span>
      </motion.button>

      <PourFilmStage
        heroSubcopy={store.settings.heroSubcopy}
        onNavToneChange={setFilmLightBg}
      />

      <main>
        <ProductsSection
          products={store.products}
          settings={store.settings}
          onAddProduct={handleAddProduct}
        />
        <GiftTimeline />
      </main>

      <StoryFooter settings={store.settings} />

      <RequestBagDialog
        open={cartOpen}
        entries={cart}
        settings={store.settings}
        onClose={() => setCartOpen(false)}
        onAdjustQty={handleAdjustQty}
      />
    </>
  );
}

export default App;
