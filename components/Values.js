"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

const icons = ["❤️", "🙏", "🌾", "🤝"];

export default function Values() {
  const { t } = useLang();
  const values = t.values.items.map((v, i) => ({ ...v, icon: icons[i] }));
  return (
    <section className="relative bg-cream bg-grain section-pad">
      <SectionTitle
        eyebrow={t.values.eyebrow}
        title={t.values.title}
        subtitle={t.values.subtitle}
      />

      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => (
          <Reveal key={v.title} direction="up" delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="group relative h-full overflow-hidden rounded-3xl border border-gold/20 bg-white p-8 text-center shadow-lg shadow-green-deep/5"
            >
              <div className="absolute inset-x-0 -top-px h-1 scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              <motion.div
                whileHover={{ scale: 1.2, rotate: 8 }}
                className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold/15 to-green-deep/5 text-4xl shadow-inner ring-1 ring-gold/30"
              >
                {v.icon}
              </motion.div>
              <h3 className="font-serif text-2xl font-bold text-green-deep">
                {v.title}
              </h3>
              <p className="mt-3 text-ink/70">{v.desc}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
