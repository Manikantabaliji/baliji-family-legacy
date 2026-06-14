"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

export default function Kitchen() {
  const { t } = useLang();
  return (
    <section
      id="kitchen"
      className="relative overflow-hidden py-28"
      style={{
        background:
          "linear-gradient(135deg, #FFF8E7 0%, #fbeccb 45%, #f4d99a 100%)",
      }}
    >
      {/* warm glow blobs */}
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-gold/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-orange-300/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-2">
        <div>
          <Reveal direction="down">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-gold">
              {t.kitchen.eyebrow}
            </p>
          </Reveal>
          <Reveal>
            <h2 className="font-serif text-3xl font-bold text-green-deep sm:text-5xl">
              {t.kitchen.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="my-6 h-px w-24 bg-gradient-to-r from-gold to-transparent" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="leading-relaxed text-ink/80">{t.kitchen.p1}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 leading-relaxed text-ink/80">{t.kitchen.p2}</p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-4 leading-relaxed text-ink/80">{t.kitchen.p3}</p>
          </Reveal>
        </div>

        <Reveal direction="right">
          <motion.div
            whileHover={{ rotate: -1, scale: 1.02 }}
            className="relative rounded-3xl border border-gold/40 bg-white/70 p-8 shadow-xl backdrop-blur-md sm:p-12"
          >
            <span className="absolute -top-6 left-8 text-7xl text-gold/40">
              &ldquo;
            </span>
            <div className="mb-6 flex justify-center gap-3 text-4xl">
              <motion.span
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                🍲
              </motion.span>
              <span>🌶️</span>
              <span>🫓</span>
            </div>
            <p className="text-center font-serif text-2xl italic leading-relaxed text-green-deep sm:text-3xl">
              {t.kitchen.quote}
            </p>
            <div className="mx-auto mt-6 h-px w-28 bg-gradient-to-r from-transparent via-gold to-transparent" />
            <p className="mt-4 text-center text-sm font-semibold uppercase tracking-widest text-gold">
              {t.kitchen.label}
            </p>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
