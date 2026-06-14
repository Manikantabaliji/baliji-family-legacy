"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import GoldenParticles from "./GoldenParticles";
import TempleBells from "./TempleBells";
import { useLang } from "./LanguageProvider";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } },
};
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.9]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden"
    >
      {/* Background image with zoom + parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0 h-full w-full">
        <Image
          src="/images/family.jpeg"
          alt="The Baliji family of Balijipalem"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Dark overlays */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-green-dark/70 via-black/50 to-green-dark/90"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(5,20,8,0.85)_100%)]" />

      {/* Effects */}
      <TempleBells />
      <GoldenParticles count={30} />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <motion.p
          variants={item}
          className="mb-5 text-xs font-semibold uppercase tracking-[0.5em] text-gold sm:text-sm"
        >
          {t.hero.eyebrow}
        </motion.p>

        <motion.h1
          variants={item}
          className="font-serif text-4xl font-bold leading-tight text-cream sm:text-6xl md:text-7xl"
        >
          {t.hero.father}
          <span className="my-2 block text-2xl font-light text-gold/90 sm:text-3xl">
            &amp;
          </span>
          {t.hero.mother}
        </motion.h1>

        <motion.div variants={item} className="mx-auto my-7 h-px w-40 bg-gradient-to-r from-transparent via-gold to-transparent" />

        <motion.p
          variants={item}
          className="mx-auto max-w-2xl text-balance font-serif text-lg italic text-cream/90 sm:text-2xl"
        >
          &ldquo;{t.hero.quote}&rdquo;
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#parents"
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-gold to-gold-light px-8 py-3.5 font-semibold text-green-dark shadow-gold transition-all hover:shadow-gold-lg"
          >
            <span className="relative z-10">{t.hero.explore}</span>
            <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-500 group-hover:translate-x-full" />
          </a>
          <a
            href="#village"
            className="rounded-full border border-gold/60 px-8 py-3.5 font-semibold text-cream backdrop-blur-sm transition-all hover:border-gold hover:bg-gold/10 hover:shadow-gold"
          >
            {t.hero.heritage}
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-gold/60 p-1.5"
        >
          <span className="h-2 w-1 rounded-full bg-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
