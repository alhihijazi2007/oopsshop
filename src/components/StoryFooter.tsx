import React from 'react';
import { COPY } from '../data/oopsExperience';
import { StoreSettings } from '../store/shopStore';

interface StoryFooterProps {
  settings: StoreSettings;
}

export const StoryFooter: React.FC<StoryFooterProps> = ({ settings }) => {
  const t = COPY.finale;
  const nav = COPY.nav;

  return (
    <footer
      id="contact"
      className="relative bg-[#F7D4E2] text-[#7D1442] overflow-x-clip"
      style={{
        padding: 'clamp(76px, 10vw, 148px) var(--pad) clamp(36px, 5vw, 60px)',
      }}
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-16 sm:pb-24">
          <div className="space-y-6">
            <h2
              className="font-anton text-[#7D1442]"
              style={{ fontSize: 'clamp(50px, 9vw, 148px)' }}
            >
              <span className="block">{t.headline1}</span>
              <span className="block">{t.headline2}</span>
            </h2>
            <p className="font-serif-italic text-[20px] sm:text-[24px] leading-[1.32] max-w-[32em] text-[#7D1442]">
              For Her, for Him, for Kids — delivery available all over Lebanon. Send us your order on WhatsApp {settings.phoneDisplay}.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={`https://wa.me/${settings.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="oops-btn rose"
              >
                {t.cta}
              </a>
              <a
                href={`https://www.instagram.com/${settings.instagramHandle}/`}
                target="_blank"
                rel="noreferrer"
                className="oops-btn"
              >
                @{settings.instagramHandle}
              </a>
            </div>
          </div>

          <img
            src="/images/oops-logo-sticker.png"
            alt="OOPS Shop Logo"
            className="w-44 sm:w-56 lg:w-64 h-auto object-contain select-none drop-shadow-[0_18px_28px_rgba(125,20,66,0.24)]"
          />
        </div>

        <div className="pt-6 border-t-2 border-[#7D1442] flex flex-wrap items-center justify-between gap-5">
          <span className="font-anton text-3xl sm:text-4xl text-[#7D1442]">
            OOPS
          </span>

          <nav className="flex flex-wrap items-center gap-6 sm:gap-9 font-anton-label text-[#7D1442]">
            <a href="#products" className="nav-link">
              {nav.products}
            </a>
            <a href="#gifts" className="nav-link">
              {nav.gifts}
            </a>
            <a href="#top" className="nav-link">
              {t.backTop}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
