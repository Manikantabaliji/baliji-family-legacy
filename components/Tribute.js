"use client";

import { motion } from "framer-motion";
import GoldenParticles from "./GoldenParticles";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

export default function Tribute() {
  const { t } = useLang();
  const paragraphs = t.tribute.paras;
  return (
    <section
      id="tribute"
      className="relative overflow-hidden bg-gradient-to-b from-green-deep via-green-dark to-green-dark py-28"
    >
      <GoldenParticles count={22} />
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-6 sm:px-10">
        <Reveal direction="scale">
          <div className="relative rounded-[2rem] border border-gold/30 bg-gradient-to-br from-white/10 to-white/[0.03] p-8 shadow-glass backdrop-blur-xl sm:p-14">
            {/* corner flourishes */}
            <span className="absolute left-5 top-5 h-8 w-8 rounded-tl-xl border-l-2 border-t-2 border-gold/60" />
            <span className="absolute right-5 top-5 h-8 w-8 rounded-tr-xl border-r-2 border-t-2 border-gold/60" />
            <span className="absolute bottom-5 left-5 h-8 w-8 rounded-bl-xl border-b-2 border-l-2 border-gold/60" />
            <span className="absolute bottom-5 right-5 h-8 w-8 rounded-br-xl border-b-2 border-r-2 border-gold/60" />

            <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.4em] text-gold">
              {t.tribute.eyebrow}
            </p>

            <p className="mb-6 text-center font-serif text-2xl font-semibold text-cream sm:text-3xl">
              {t.tribute.dear}
            </p>

            <div className="space-y-4 text-center">
              {paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className="leading-relaxed text-cream/85">{p}</p>
                </Reveal>
              ))}
            </div>

            <div className="mx-auto my-8 h-px w-32 bg-gradient-to-r from-transparent via-gold to-transparent" />

            {/* Animated signature */}
            <div className="text-center">
              <p className="mb-2 text-sm text-cream/60">{t.tribute.yourSon}</p>
              <svg
                viewBox="0 0 420 90"
                className="mx-auto h-20 w-auto max-w-full"
                aria-label="Baliji Manikanta signature"
              >
                <motion.text
                  x="210"
                  y="58"
                  textAnchor="middle"
                  className="font-serif"
                  style={{ fontSize: 44, fontStyle: "italic", fontFamily: "var(--font-playfair), serif" }}
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="1"
                  initial={{ strokeDasharray: 1200, strokeDashoffset: 1200, opacity: 0 }}
                  whileInView={{ strokeDashoffset: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 2.6, ease: "easeInOut" }}
                >
                  Baliji Manikanta
                </motion.text>
                <motion.text
                  x="210"
                  y="58"
                  textAnchor="middle"
                  style={{ fontSize: 44, fontStyle: "italic", fontFamily: "var(--font-playfair), serif" }}
                  fill="#D4AF37"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 1, delay: 2.4 }}
                >
                  Baliji Manikanta
                </motion.text>
              </svg>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
