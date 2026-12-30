import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Check,
  Maximize2,
  X,
  ShoppingCart,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { COPY, PRODUCT_CATEGORIES } from '../data/oopsExperience';
import {
  ACCESSORY_SUBTYPES,
  BrandId,
  BrandTab,
  COSMETICS_BRANDS,
  GIFTBOX_SUBTYPES,
  HAIR_CARE_BRANDS,
  KHAN_AL_SABOUN_SUBTYPES,
  ProductCategoryId,
  ShopProduct,
} from '../data/products';
import { StoreSettings } from '../store/shopStore';
import { PerfumeAtelier } from './PerfumeAtelier';

interface ProductsSectionProps {
  products: ShopProduct[];
  settings: StoreSettings;
  onAddProduct: (product: ShopProduct) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  products,
  settings,
  onAddProduct,
}) => {
  const t = COPY.products;
  const [activeCategory, setActiveCategory] =
    useState<ProductCategoryId>('accessories');
  const [activeSubType, setActiveSubType] = useState<string>('all');
  const [activeBrand, setActiveBrand] = useState<BrandId | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [lightboxProduct, setLightboxProduct] = useState<ShopProduct | null>(
    null
  );
  const [liveMsg, setLiveMsg] = useState('');
  const shelfRef = useRef<HTMLDivElement | null>(null);

  const activeBrandList: BrandTab[] | null =
    activeCategory === 'care'
      ? HAIR_CARE_BRANDS
      : activeCategory === 'cosmetics'
      ? COSMETICS_BRANDS
      : null;

  const selectedBrandObj = activeBrandList
    ? activeBrandList.find((b) => b.id === activeBrand) ?? activeBrandList[0]
    : null;

  const categoryProducts = useMemo(() => {
    const byCat = products.filter((p) => p.category === activeCategory);
    if (selectedBrandObj) {
      return byCat.filter((p) => p.brand === selectedBrandObj.id);
    }
    if (activeSubType !== 'all') {
      return byCat.filter((p) => p.subType === activeSubType);
    }
    return byCat;
  }, [products, activeCategory, activeSubType, selectedBrandObj]);

  const countByCategory = (catId: ProductCategoryId) =>
    products.filter((p) => p.category === catId).length;

  const handleSelectCategory = (catId: ProductCategoryId, shouldScroll = false) => {
    setActiveCategory(catId);
    setActiveSubType('all');
    if (catId === 'care') {
      setActiveBrand(HAIR_CARE_BRANDS[0].id);
    } else if (catId === 'cosmetics') {
      setActiveBrand(COSMETICS_BRANDS[0].id);
    } else {
      setActiveBrand(null);
    }

    if (shouldScroll) {
      requestAnimationFrame(() => {
        const el = shelfRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // Gently bring the chosen department shelf into view if it sits low on screen
        if (rect.top > window.innerHeight * 0.62 || rect.top < 0) {
          const targetY = Math.max(0, window.scrollY + rect.top - 84);
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
      });
    }
  };

  const handleAdd = (product: ShopProduct) => {
    onAddProduct(product);
    setJustAddedId(product.id);
    setLiveMsg(`${product.name} ${t.addedToCart}`);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1300);
  };

  const activeCategoryLabel =
    PRODUCT_CATEGORIES.find((c) => c.id === activeCategory)?.label ?? '';

  const activeSubFilters =
    activeCategory === 'accessories'
      ? ACCESSORY_SUBTYPES
      : activeCategory === 'gift-boxes'
      ? GIFTBOX_SUBTYPES
      : activeCategory === 'khan-al-saboun'
      ? KHAN_AL_SABOUN_SUBTYPES
      : null;

  const isPortraitGrid =
    activeCategory === 'gift-boxes' || activeCategory === 'khan-al-saboun';

  const getTabBadge = (catId: ProductCategoryId): string | null => {
    const count = countByCategory(catId);
    if (count > 0) return String(count);
    if (catId === 'perfumes') return 'Custom';
    if (catId === 'care') return `${HAIR_CARE_BRANDS.length} Brands`;
    if (catId === 'cosmetics') return `${COSMETICS_BRANDS.length} Brands`;
    return null;
  };

  return (
    <section
      id="products"
      className="relative bg-[#F5E6D3] text-[#C8296B] overflow-x-clip"
      style={{
        padding:
          'clamp(72px, 10vw, 148px) var(--pad) clamp(84px, 9vw, 136px)',
      }}
    >
      <div className="sr-only" aria-live="polite">
        {liveMsg}
      </div>

      <div className="max-w-[1440px] mx-auto">
        {/* Giant Condensed Headline + Shop by Category Visual Selector */}
        <div className="flex flex-col gap-6 sm:gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <h2
              className="font-anton text-[#C8296B] select-none"
              style={{ fontSize: 'clamp(50px, 9vw, 148px)' }}
            >
              <span className="block">{t.headline1}</span>
              <span className="block">{t.headline2}</span>
            </h2>

            <p className="font-luxury-body text-[15px] sm:text-[17px] text-[#7D1442]/90 max-w-[30em] pb-2">
              Choose a department below to explore gold accessories, handcrafted homemade perfumes, signature OOPS gift boxes, Khan Al Saboun organic care & curated beauty brands.
            </p>
          </div>

          {/* SHOP BY CATEGORY HEADER + ACCENT LINE */}
          <div className="flex items-center gap-4 pt-1">
            <span className="font-anton text-[26px] sm:text-[34px] text-[#C8296B] tracking-[0.02em] shrink-0">
              SHOP BY CATEGORY
            </span>
            <span className="h-[2px] flex-1 bg-[#C8296B]/45 rounded-full" />
          </div>

          {/* 6 VISUAL PHOTO CATEGORY CARDS (2x3 on Mobile, 3x2 on Desktop) */}
          <div
            role="tablist"
            aria-label="Shop by category"
            className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 lg:gap-6 pb-4 sm:pb-6"
          >
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              const badge = getTabBadge(cat.id);
              return (
                <motion.button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => handleSelectCategory(cat.id, true)}
                  className={`group relative rounded-[16px] sm:rounded-[22px] overflow-hidden border-2 text-left flex flex-col cursor-pointer transition-all duration-300 ${
                    active
                      ? 'border-[#C8296B] shadow-[0_18px_38px_rgba(200,41,107,0.24)] ring-2 ring-[#C8296B]/20'
                      : 'border-[#C8296B]/30 hover:border-[#C8296B]/75 shadow-[0_8px_22px_rgba(125,20,66,0.06)] hover:shadow-[0_16px_32px_rgba(200,41,107,0.16)]'
                  }`}
                >
                  {/* Studio Blush Flatlay Photo */}
                  <div className="relative aspect-[2.05/1] w-full overflow-hidden bg-[#F9E3E9]">
                    <img
                      src={cat.image}
                      alt={cat.label}
                      loading="eager"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  </div>

                  {/* Bold High-Contrast Label & Arrow Bar */}
                  <div
                    className={`px-3 py-2.5 sm:px-5 sm:py-3.5 flex items-center justify-between gap-2 transition-colors duration-250 ${
                      active
                        ? 'bg-[#C8296B] text-[#F5E6D3]'
                        : 'bg-[#FDF7F2] text-[#C8296B] group-hover:bg-[#FFFBF8]'
                    }`}
                  >
                    <div className="flex items-center flex-wrap gap-1.5 sm:gap-2.5 min-w-0">
                      <span className="font-anton text-[15px] sm:text-[22px] lg:text-[25px] leading-none tracking-[0.015em]">
                        {cat.label}
                      </span>
                      {badge && (
                        <span
                          className={`font-luxury-kicker text-[8px] sm:text-[10px] px-2 sm:px-2.5 py-1 rounded-full leading-none shrink-0 ${
                            active
                              ? 'bg-[#F5E6D3] text-[#C8296B]'
                              : 'bg-[#F7DCE8] text-[#C8296B]'
                          }`}
                        >
                          {badge}
                        </span>
                      )}
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform duration-300 ${
                        active
                          ? 'translate-x-0.5 text-[#F5E6D3]'
                          : 'text-[#C8296B] group-hover:translate-x-1'
                      }`}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* SELECTED CATEGORY SHELF ANCHOR */}
        <div ref={shelfRef} className="pt-2 border-t-2 border-[#C8296B]/20">

        {/* CLEAN, BOLD BRAND CARDS FOR HAIR & CARE (4) & COSMETICS (2) */}
        {activeBrandList && selectedBrandObj && (
          <div className="mt-9">
            <div
              className={`grid grid-cols-2 ${
                activeBrandList.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-2'
              } gap-4 sm:gap-5`}
            >
              {activeBrandList.map((brand) => {
                const isSelected = selectedBrandObj.id === brand.id;
                const brandCount = products.filter(
                  (p) => p.brand === brand.id
                ).length;

                return (
                  <motion.button
                    key={brand.id}
                    type="button"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveBrand(brand.id)}
                    className={`rounded-[20px] sm:rounded-[24px] border-2 px-4 sm:px-6 py-6 sm:py-10 flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#C8296B] text-[#F5E6D3] border-[#7D1442] shadow-[0_18px_36px_rgba(125,20,66,0.28)]'
                        : 'bg-[#FBF3E8] text-[#C8296B] border-[#C8296B]/50 hover:border-[#C8296B] hover:shadow-[0_12px_28px_rgba(200,41,107,0.16)]'
                    }`}
                  >
                    <span
                      className={`font-anton block leading-none tracking-wide ${
                        activeBrandList.length === 2
                          ? 'text-[30px] sm:text-[56px]'
                          : 'text-[26px] sm:text-[44px]'
                      }`}
                    >
                      {brand.name}
                    </span>
                    {brandCount > 0 && (
                      <span
                        className={`font-anton-label text-[13px] px-3 py-1 rounded-full ${
                          isSelected
                            ? 'bg-[#F5E6D3] text-[#C8296B]'
                            : 'bg-[#C8296B]/15 text-[#7D1442]'
                        }`}
                      >
                        {brandCount}
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}

        {/* Sub-Header + Sub-Filters for Accessories & Gift Boxes */}
        {activeSubFilters && (
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-baseline gap-3">
                <h3 className="font-luxury-title text-[30px] sm:text-[38px] font-semibold text-[#7D1442] leading-none">
                  {activeCategoryLabel}
                </h3>
                <span className="font-luxury-kicker text-[11px] sm:text-[12px] text-[#C8296B]">
                  {categoryProducts.length}{' '}
                  {activeCategory === 'gift-boxes'
                    ? 'Curated Sets'
                    : activeCategory === 'khan-al-saboun'
                    ? 'Organic Essentials'
                    : 'Pieces'}
                </span>
              </div>
              {activeCategory === 'gift-boxes' && (
                <p className="font-luxury-body text-[13.5px] sm:text-[15px] text-[#7D1442]/85 mt-1.5">
                  Every box is hand-packed with our OOPS seal — and you can adjust any item inside via WhatsApp.
                </p>
              )}
              {activeCategory === 'khan-al-saboun' && (
                <p className="font-luxury-body text-[13.5px] sm:text-[15px] text-[#7D1442]/85 mt-1.5">
                  Authentic 100% organic Lebanese oils, aromatherapy body splashes, lotions & hair elixirs crafted by Bader Hassoun & Sons since 1480.
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeSubFilters.map((sub) => {
                const active = activeSubType === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setActiveSubType(sub.id)}
                    className={`font-luxury-kicker text-[11px] px-4 py-2.5 rounded-full transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#7D1442] text-[#F5E6D3]'
                        : 'bg-[#EBD5BE] text-[#7D1442] hover:bg-[#DFC2A3]'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* CONTENT AREA: PERFUME ATELIER / PRODUCT GRID / BRAND SHELF / COMING SOON */}
        {activeCategory === 'perfumes' ? (
          <PerfumeAtelier settings={settings} onAddPerfume={handleAdd} />
        ) : categoryProducts.length > 0 ? (
          <motion.div
            layout
            className={`mt-7 sm:mt-10 grid grid-cols-2 ${
              isPortraitGrid
                ? 'lg:grid-cols-3 gap-x-3.5 gap-y-8 sm:gap-x-8 sm:gap-y-14'
                : 'lg:grid-cols-3 xl:grid-cols-4 gap-x-3.5 gap-y-8 sm:gap-x-7 sm:gap-y-12'
            }`}
          >
            <AnimatePresence mode="popLayout">
              {categoryProducts.map((product, idx) => {
                const added = justAddedId === product.id;
                return (
                  <motion.article
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(idx * 0.025, 0.25),
                    }}
                    className="group flex flex-col"
                  >
                    <div
                      onClick={() => setLightboxProduct(product)}
                      className={`relative overflow-hidden rounded-[16px] sm:rounded-[24px] bg-[#EFE3D5] cursor-zoom-in ${
                        isPortraitGrid ? 'aspect-[4/5]' : 'aspect-square'
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxProduct(product);
                        }}
                        aria-label={`View ${product.name}`}
                        className="hidden sm:flex absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-[#F5E6D3]/92 text-[#C8296B] items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md hover:bg-[#C8296B] hover:text-[#F5E6D3]"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>

                      <span className="absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#F5E6D3]/92 backdrop-blur-sm text-[#7D1442] font-luxury-kicker text-[9px] sm:text-[10px] shadow-sm">
                        {product.tag}
                      </span>
                    </div>

                    <div className="mt-3 sm:mt-4 flex-1 flex flex-col">
                      <div className="pb-2 sm:pb-2.5 border-b border-[#C8296B]/30 flex items-baseline justify-between gap-2">
                        <h4
                          onClick={() => setLightboxProduct(product)}
                          className="font-luxury-title text-[19px] sm:text-[25px] font-semibold text-[#7D1442] leading-[1.15] cursor-pointer hover:text-[#C8296B] transition-colors"
                        >
                          {product.name}
                        </h4>
                        {product.price !== undefined && (
                          <span className="font-luxury-title text-[17px] sm:text-[22px] font-semibold text-[#C8296B] shrink-0 tabular-nums">
                            ${product.price.toFixed(2)}
                          </span>
                        )}
                      </div>

                      <p className="font-luxury-body text-[12px] sm:text-[13.5px] leading-[1.52] text-[#7D1442]/80 mt-2 sm:mt-2.5 mb-3.5 sm:mb-5 line-clamp-2 sm:line-clamp-none flex-1">
                        {product.description}
                      </p>

                      <div>
                        <button
                          type="button"
                          onClick={() => handleAdd(product)}
                          className={`oops-btn rose luxury-cta w-full !min-h-[38px] sm:!min-h-[44px] !px-3 sm:!px-6 !text-[10.5px] sm:!text-[11.5px] transition-colors ${
                            added ? '!bg-[#7D1442]' : ''
                          }`}
                        >
                          {added ? (
                            <>
                              <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              <span>{t.addedToCart}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              <span>{t.addToCart}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : selectedBrandObj ? (
          /* Minimal Clean Brand Shelf Ready for Products */
          <motion.div
            key={selectedBrandObj.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-8 rounded-[28px] bg-[#FBF3E8] border-2 border-[#C8296B]/20 p-10 sm:p-12 text-center space-y-5"
          >
            <h4 className="font-anton text-[40px] sm:text-[56px] text-[#C8296B] leading-none">
              {selectedBrandObj.name.toUpperCase()}
            </h4>
            <div>
              <a
                href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
                  `Hi OOPS Shop! What ${selectedBrandObj.name} products do you currently have in stock?`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="oops-btn rose"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order {selectedBrandObj.name} on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        ) : (
          <div className="mt-10 rounded-[28px] bg-[#FBF3E8] border-2 border-[#C8296B]/20 p-10 sm:p-12 text-center space-y-5">
            <h3 className="font-anton text-[40px] sm:text-[56px] text-[#C8296B] leading-none">
              {activeCategoryLabel.toUpperCase()}
            </h3>
            <div>
              <a
                href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
                  `Hi OOPS Shop! What ${activeCategoryLabel} items do you currently have in stock?`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="oops-btn rose"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask on WhatsApp · {settings.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
        </div>
      </div>

      {/* High-Res Product Quick-View Lightbox */}
      <AnimatePresence>
        {lightboxProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxProduct(null)}
            className="fixed inset-0 z-50 bg-[#660F36]/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-[24px] sm:rounded-[28px] bg-[#F5E6D3] text-[#C8296B] shadow-2xl grid grid-cols-1 md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setLightboxProduct(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#C8296B] text-[#F5E6D3] flex items-center justify-center hover:bg-[#7D1442] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div
                className={`bg-[#EFE3D5] ${
                  lightboxProduct.category === 'gift-boxes' ||
                  lightboxProduct.category === 'khan-al-saboun'
                    ? 'aspect-[4/5] md:aspect-auto'
                    : 'aspect-square'
                }`}
              >
                <img
                  src={lightboxProduct.image}
                  alt={lightboxProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#C8296B]/10 text-[#7D1442] font-luxury-kicker text-[10.5px]">
                    {lightboxProduct.category === 'gift-boxes'
                      ? 'GIFT BOXES'
                      : lightboxProduct.category === 'khan-al-saboun'
                      ? 'KHAN AL SABOUN'
                      : 'ACCESSORIES'}{' '}
                    · {lightboxProduct.tag}
                  </span>
                  <h3 className="font-luxury-title text-[32px] sm:text-[40px] font-semibold text-[#7D1442] leading-[1.1]">
                    {lightboxProduct.name}
                  </h3>
                  {lightboxProduct.price !== undefined && (
                    <p className="font-luxury-title text-[26px] font-semibold text-[#C8296B] leading-none tabular-nums">
                      ${lightboxProduct.price.toFixed(2)}
                    </p>
                  )}
                  <p className="font-luxury-body text-[15px] leading-[1.6] text-[#7D1442]/90">
                    {lightboxProduct.description}
                  </p>
                  <p className="font-luxury-body text-[13px] leading-[1.55] text-[#7D1442]/75 pt-3 border-t border-[#C8296B]/20">
                    {lightboxProduct.category === 'gift-boxes'
                      ? 'Every OOPS gift box can be adjusted to swap items or match your budget — delivery available all over Lebanon.'
                      : lightboxProduct.category === 'khan-al-saboun'
                      ? 'Authentic organic Khan Al Saboun creation — available individually or packed inside any custom OOPS gift box with delivery all over Lebanon.'
                      : 'Available individually or gift-wrapped inside any custom OOPS box with delivery all over Lebanon.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    handleAdd(lightboxProduct);
                    setLightboxProduct(null);
                  }}
                  className="oops-btn rose luxury-cta w-full !text-[12px]"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>{t.addToCart}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
