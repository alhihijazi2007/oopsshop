import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, ShoppingCart, MessageCircle, Droplets, Gift } from 'lucide-react';
import { StoreSettings } from '../store/shopStore';
import { ShopProduct } from '../data/products';

interface PerfumeAtelierProps {
  settings: StoreSettings;
  onAddPerfume: (product: ShopProduct) => void;
}

const VIBES = ['For Her', 'For Him', 'Unisex'] as const;

export const PerfumeAtelier: React.FC<PerfumeAtelierProps> = ({
  settings,
  onAddPerfume,
}) => {
  const BOTTLE_SIZES = settings.perfumeSizes;
  const POPULAR_SCENTS = settings.popularScents;
  const [perfumeName, setPerfumeName] = useState('');
  const [selectedSize, setSelectedSize] = useState<string>(
    BOTTLE_SIZES[2]?.ml ?? BOTTLE_SIZES[0]?.ml ?? '100 ml'
  );
  const [vibe, setVibe] = useState<(typeof VIBES)[number]>('Unisex');
  const [extraIntense, setExtraIntense] = useState(true);
  const [giftWrap, setGiftWrap] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [showError, setShowError] = useState(false);

  const cleanName = perfumeName.trim();

  const buildTagSummary = () => {
    const extras = [
      selectedSize,
      vibe,
      extraIntense ? 'Extra Intense' : null,
      giftWrap ? 'Gift Wrapped' : null,
    ].filter(Boolean);
    return extras.join(' · ');
  };

  const handleAddToCart = () => {
    if (!cleanName) {
      setShowError(true);
      return;
    }
    setShowError(false);

    const sizeObj = BOTTLE_SIZES.find((s) => s.ml === selectedSize);
    const customProduct: ShopProduct = {
      id: `custom-perfume-${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${selectedSize.replace(/\s+/g, '')}-${vibe.toLowerCase().replace(/\s+/g, '')}-${extraIntense ? 'ext' : 'std'}-${giftWrap ? 'wrap' : 'no'}`,
      name: `${cleanName} (${selectedSize})`,
      category: 'perfumes',
      price: sizeObj?.price,
      tag: `Homemade Perfume · ${buildTagSummary()}`,
      description: `Handcrafted in-house inspired by ${cleanName}, bottled fresh in ${selectedSize}.`,
      image: '/images/perfume-bottles.jpg',
    };

    onAddPerfume(customProduct);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const buildWhatsappUrl = () => {
    const chosen = cleanName || '[My Perfume Name]';
    const msg = `Hi OOPS Shop! I'd like to order a custom handcrafted perfume:\n\nPerfume Name: ${chosen}\nBottle Size: ${selectedSize}\nStyle: ${vibe}\nConcentration: ${
      extraIntense ? 'Extra Intense Blend' : 'Classic Eau de Parfum'
    }${giftWrap ? '\nGift Wrapping: Yes please' : ''}\n\nDelivery in Lebanon.`;
    return `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* LEFT 5 COLS: LUXURY HOMEMADE BRAND SHOWCASE (GOLDEN WINGS + REAL SUNLIT BOTTLES) */}
      <div
        className="lg:col-span-5 rounded-[24px] sm:rounded-[30px] overflow-hidden relative flex flex-col justify-between p-5 sm:p-9 text-[#F5E6D3]"
        style={{
          background:
            'linear-gradient(155deg, #630E35 0%, #9E1E57 52%, #741240 100%)',
        }}
      >
        {/* Subtle warm champagne glow behind golden wings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl opacity-30"
          style={{
            background:
              'radial-gradient(circle, #F3C46B 0%, rgba(243,196,107,0) 70%)',
          }}
        />

        {/* Top Emblem + Editorial Pitch */}
        <div className="relative z-10 text-center space-y-4">
          <motion.img
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            src="/images/perfume-wings-logo.png"
            alt="OOPS Handcrafted Perfumes Golden Wings Emblem"
            className="w-32 sm:w-52 mx-auto h-auto object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.35)]"
          />

          <p className="font-anton-label text-[12px] sm:text-[13px] tracking-[0.2em] text-[#F3C97A]">
            HANDCRAFTED IN-HOUSE · MADE TO ORDER
          </p>

          <h3 className="font-anton text-[30px] sm:text-[44px] leading-[0.98] text-[#F5E6D3]">
            YOU NAME THE SCENT.
            <br />
            <span className="text-[#F3C97A]">WE CRAFT THE BOTTLE.</span>
          </h3>

          <p className="font-luxury-body text-[14px] sm:text-[15.5px] leading-[1.6] text-[#F5E6D3]/90 max-w-md mx-auto">
            Give us the name of any perfume you love — designer, niche, oriental, or sweet — and we hand-blend it fresh for you in 30, 50, 100, or 125 ml.
          </p>
        </div>

        {/* Real Sunlit Handcrafted Bottles Photo */}
        <div className="relative z-10 mt-7">
          <div className="relative rounded-[22px] overflow-hidden border-2 border-[#F3C97A]/45 shadow-[0_20px_44px_rgba(58,6,30,0.45)] aspect-[4/3.6]">
            <img
              src="/images/perfume-bottles.jpg"
              alt="Real handcrafted OOPS perfume bottles with gold caps and golden wings seal"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#5C0D31]/75 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
              <div>
                <p className="font-luxury-kicker text-[10.5px] text-[#F3C97A]">
                  OUR SIGNATURE BOTTLE
                </p>
                <p className="font-luxury-body text-[13.5px] text-[#F5E6D3]/95 mt-1">
                  Polished gold cap · Hand-sealed to order
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-[#F5E6D3] text-[#7D1442] font-anton-label text-[12px] shrink-0">
                4 SIZES
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT 7 COLS: INTERACTIVE BESPOKE PERFUME CUSTOMIZER */}
      <div className="lg:col-span-7 rounded-[24px] sm:rounded-[30px] bg-[#FBF3E8] border-2 border-[#C8296B]/25 p-5 sm:p-9 flex flex-col justify-between gap-6 sm:gap-7 shadow-[0_18px_46px_rgba(125,20,66,0.08)]">
        <div className="space-y-7">
          {/* STEP 1: ENTER ANY PERFUME NAME */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="custom-perfume-name"
                className="font-anton text-[22px] sm:text-[26px] text-[#C8296B] flex items-center gap-2.5"
              >
                <span className="w-7 h-7 rounded-full bg-[#C8296B] text-[#F5E6D3] font-anton text-sm inline-flex items-center justify-center">
                  1
                </span>
                <span>NAME THE PERFUME YOU WANT</span>
              </label>
              <span className="font-serif-italic text-sm text-[#7D1442]/80 hidden sm:inline">
                Any brand or scent!
              </span>
            </div>

            <input
              id="custom-perfume-name"
              type="text"
              value={perfumeName}
              onChange={(e) => {
                setPerfumeName(e.target.value);
                if (showError) setShowError(false);
              }}
              placeholder="Type any perfume name (e.g. Baccarat Rouge 540, Sauvage, Libre...)"
              className={`w-full rounded-2xl bg-[#F5E6D3] border-2 px-5 py-4 text-[15px] font-luxury-body text-[#7D1442] placeholder:text-[#7D1442]/45 focus:outline-none transition-colors ${
                showError
                  ? 'border-[#C8296B] ring-2 ring-[#C8296B]/30'
                  : 'border-[#C8296B]/30 focus:border-[#C8296B]'
              }`}
            />

            {showError && (
              <p className="text-xs font-luxury-body text-[#C8296B]">
                Please type a perfume name above (or tap one of the favorites below) before adding to cart.
              </p>
            )}

            {/* Quick-Tap Popular Scent Inspirations */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-luxury-kicker text-[10.5px] text-[#7D1442]/75 mr-1">
                POPULAR:
              </span>
              {POPULAR_SCENTS.map((scent) => {
                const active = perfumeName.toLowerCase() === scent.toLowerCase();
                return (
                  <button
                    key={scent}
                    type="button"
                    onClick={() => {
                      setPerfumeName(scent);
                      setShowError(false);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-luxury-body font-medium border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#C8296B] text-[#F5E6D3] border-[#C8296B]'
                        : 'bg-[#F5E6D3] text-[#7D1442] border-[#C8296B]/25 hover:border-[#C8296B]'
                    }`}
                  >
                    {scent}
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2: CHOOSE BOTTLE SIZE (30 / 50 / 100 / 125 ML) */}
          <div className="space-y-3">
            <p className="font-anton text-[22px] sm:text-[26px] text-[#C8296B] flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#C8296B] text-[#F5E6D3] font-anton text-sm inline-flex items-center justify-center">
                2
              </span>
              <span>CHOOSE YOUR BOTTLE SIZE</span>
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {BOTTLE_SIZES.map((size) => {
                const active = selectedSize === size.ml;
                return (
                  <motion.button
                    key={size.ml}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedSize(size.ml)}
                    className={`rounded-2xl border-2 p-4 flex flex-col items-center justify-end gap-2.5 transition-all cursor-pointer ${
                      active
                        ? 'bg-[#C8296B] text-[#F5E6D3] border-[#7D1442] shadow-[0_12px_26px_rgba(200,41,107,0.28)]'
                        : 'bg-[#F5E6D3]/80 text-[#7D1442] border-[#C8296B]/25 hover:border-[#C8296B]'
                    }`}
                  >
                    {/* Proportional Minimal Gold-Capped Bottle Silhouette */}
                    <div className="h-[72px] flex items-end justify-center">
                      <div className="flex flex-col items-center">
                        <span
                          className="w-5 h-3.5 rounded-t-sm block"
                          style={{
                            background: active
                              ? 'linear-gradient(90deg, #E5B24C, #FFF0C4, #D49B33)'
                              : 'linear-gradient(90deg, #C89638, #F3CA74, #B57F23)',
                          }}
                        />
                        <span
                          className={`w-7 rounded-b-md border-2 block transition-all ${
                            active
                              ? 'border-[#F5E6D3] bg-[#F5E6D3]/20'
                              : 'border-[#C8296B]/60 bg-[#FBF3E8]'
                          }`}
                          style={{ height: size.heightPx }}
                        />
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="font-luxury-title text-[24px] font-semibold leading-none">{size.ml}</p>
                      <p
                        className={`font-luxury-kicker text-[10px] mt-1.5 ${
                          active ? 'text-[#F5E6D3]/90' : 'text-[#7D1442]/75'
                        }`}
                      >
                        {size.price !== undefined ? `$${size.price.toFixed(2)}` : size.label}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* STEP 3: VIBE & FINISHING TOUCHES */}
          <div className="space-y-3">
            <p className="font-anton text-[22px] sm:text-[26px] text-[#C8296B] flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#C8296B] text-[#F5E6D3] font-anton text-sm inline-flex items-center justify-center">
                3
              </span>
              <span>FINISHING TOUCHES</span>
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              {VIBES.map((v) => {
                const active = vibe === v;
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVibe(v)}
                    className={`font-anton-label text-[14px] px-4 py-2.5 rounded-full border-2 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#7D1442] text-[#F5E6D3] border-[#7D1442]'
                        : 'bg-[#F5E6D3] text-[#7D1442] border-[#C8296B]/25 hover:border-[#C8296B]'
                    }`}
                  >
                    {v}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setExtraIntense(!extraIntense)}
                className={`inline-flex items-center gap-1.5 font-anton-label text-[14px] px-4 py-2.5 rounded-full border-2 transition-colors cursor-pointer ${
                  extraIntense
                    ? 'bg-[#C8296B] text-[#F5E6D3] border-[#C8296B]'
                    : 'bg-[#F5E6D3] text-[#7D1442] border-[#C8296B]/25 hover:border-[#C8296B]'
                }`}
              >
                <Droplets className="w-3.5 h-3.5" />
                <span>Extra Intense</span>
              </button>

              <button
                type="button"
                onClick={() => setGiftWrap(!giftWrap)}
                className={`inline-flex items-center gap-1.5 font-anton-label text-[14px] px-4 py-2.5 rounded-full border-2 transition-colors cursor-pointer ${
                  giftWrap
                    ? 'bg-[#C8296B] text-[#F5E6D3] border-[#C8296B]'
                    : 'bg-[#F5E6D3] text-[#7D1442] border-[#C8296B]/25 hover:border-[#C8296B]'
                }`}
              >
                <Gift className="w-3.5 h-3.5" />
                <span>Gift Wrap</span>
              </button>
            </div>
          </div>
        </div>

        {/* LIVE BOTTLE SUMMARY + ADD TO CART / WHATSAPP ACTIONS */}
        <div className="pt-5 border-t-2 border-[#C8296B]/25 space-y-4">
          <div className="rounded-2xl bg-[#F5E6D3] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-full bg-[#6E113B] p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/images/perfume-wings-logo.png"
                  alt=""
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="font-luxury-title text-[22px] sm:text-[25px] font-semibold text-[#7D1442] leading-tight truncate">
                  {cleanName || 'Your Custom Perfume'}
                </p>
                <p className="font-luxury-body text-[12.5px] text-[#7D1442]/80 mt-0.5">
                  {buildTagSummary()}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-anton-label text-[#7D1442]">
              <Sparkles className="w-3.5 h-3.5 text-[#C8296B]" />
              FRESHLY BLENDED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              className={`oops-btn rose w-full ${justAdded ? '!bg-[#7D1442]' : ''}`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Cart</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add Perfume to Cart</span>
                </>
              )}
            </button>

            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="oops-btn w-full border-2 border-[#C8296B]/40"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
