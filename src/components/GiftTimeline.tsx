import React from 'react';
import { motion } from 'framer-motion';
import { COPY, TIMELINE_STEPS } from '../data/oopsExperience';

export const GiftTimeline: React.FC = () => {
  const t = COPY.timeline;

  return (
    <section
      id="gifts"
      className="relative bg-[#C8296B] text-[#F5E6D3] overflow-x-clip"
      style={{
        padding: 'clamp(76px, 10vw, 150px) var(--pad)',
      }}
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-[clamp(40px,6vw,100px)] items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-12">
          <p className="font-anton-label text-[#F5E6D3]/80 mb-3">
            OOPS GIFTING RITUAL
          </p>
          <h2
            className="font-anton text-[#F5E6D3]"
            style={{ fontSize: 'clamp(52px, 7.4vw, 124px)' }}
          >
            <span className="block">{t.headline1}</span>
            <span className="block">{t.headline2}</span>
            <span className="block">{t.headline3}</span>
          </h2>
        </div>

        <div className="lg:col-span-7">
          {TIMELINE_STEPS.map((step, idx) => (
            <motion.div
              key={step.code}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="grid grid-cols-[62px_1fr] sm:grid-cols-[clamp(110px,13vw,200px)_1fr] gap-3 sm:gap-6 items-start py-6 sm:py-10 border-t-2 border-[#F5E6D3]/85 last:border-b-2"
            >
              <span
                className="font-anton text-[#F5E6D3] leading-none"
                style={{ fontSize: 'clamp(34px, 5vw, 80px)' }}
              >
                {step.code}
              </span>
              <div className="pt-0.5 sm:pt-1">
                <h3 className="font-anton text-[22px] sm:text-[28px] text-[#F5E6D3] tracking-wide">
                  {step.title}
                </h3>
                <p className="font-serif-italic text-[17px] sm:text-[21px] leading-[1.35] text-[#F5E6D3]/95 mt-1.5 sm:mt-2 max-w-[24em]">
                  {step.line}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
