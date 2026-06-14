"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

export default function Village() {
  const { t } = useLang();
  return (
    <section id="village" className="relative overflow-hidden py-28">
      {/* Aerial village background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/village.jpeg"
          alt="The lands and greenery around Balijipalem"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-green-dark/92 via-green-deep/85 to-green-dark/95" />
        <div className="absolute inset-0 bg-grain opacity-30" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center sm:px-10">
        <Reveal direction="down">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-gold">
            {t.village.eyebrow}
          </p>
        </Reveal>
        <Reveal>
          <h2 className="font-serif text-3xl font-bold text-cream sm:text-5xl">
            {t.village.title}
          </h2>
        </Reveal>

        <Reveal direction="scale" delay={0.15}>
          <motion.div
            whileHover={{ y: -6 }}
            className="glass-dark mx-auto mt-12 max-w-xl rounded-3xl p-8 shadow-glass sm:p-12"
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 text-gold shadow-gold">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 21s-7-5.2-7-11a7 7 0 1114 0c0 5.8-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </div>
            <h3 className="font-serif text-3xl font-bold gold-text">
              {t.village.name}
            </h3>
            <ul className="mt-4 space-y-1 text-cream/85">
              {t.village.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="mx-auto my-6 h-px w-28 bg-gradient-to-r from-transparent via-gold to-transparent" />
            <p className="leading-relaxed text-cream/80">{t.village.desc}</p>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
