"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal";
import Counter from "./Counter";
import GoldenParticles from "./GoldenParticles";
import { useLang } from "./LanguageProvider";

export default function Leadership() {
  const { t } = useLang();
  const stats = [
    { label: t.leadership.stats[0], to: 40, suffix: "+" },
    { label: t.leadership.stats[1], to: 100, suffix: "+" },
    { label: t.leadership.stats[2], to: 500, suffix: "+" },
  ];
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      id="leadership"
      ref={ref}
      className="relative overflow-hidden py-28"
    >
      {/* Parallax background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0 h-[124%] w-full">
        <Image
          src="/images/leadership.jpeg"
          alt="Sri Baliji Sriramurthy addressing the village"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-green-dark/95 via-green-dark/85 to-green-deep/70" />
      <GoldenParticles count={18} />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-6 sm:px-10 lg:grid-cols-2">
        <div>
          <Reveal direction="down">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-gold">
              {t.leadership.eyebrow}
            </p>
          </Reveal>
          <Reveal>
            <h2 className="font-serif text-3xl font-bold text-cream sm:text-5xl">
              {t.leadership.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="my-6 h-px w-24 bg-gradient-to-r from-gold to-transparent" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="leading-relaxed text-cream/85">{t.leadership.p1}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 leading-relaxed text-cream/85">
              {t.leadership.p2}
            </p>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} direction="up" delay={i * 0.12}>
              <motion.div
                whileHover={{ scale: 1.04, y: -4 }}
                className="glass-dark rounded-2xl p-6 text-center shadow-glass"
              >
                <p className="font-serif text-4xl font-bold gold-text sm:text-5xl">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm font-medium uppercase tracking-wider text-cream/80">
                  {s.label}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
