"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { useLang } from "./LanguageProvider";

const icons = ["🪔", "🕉️", "🏹", "🐘", "🌸"];

export default function Festivals() {
  const { t } = useLang();
  const festivals = t.festivals.items.map((f, i) => ({
    ...f,
    icon: icons[i],
  }));
  return (
    <section
      id="festivals"
      className="relative overflow-hidden bg-green-dark py-28 text-cream"
    >
      <div className="absolute inset-0 bg-grain opacity-40" />
      <div className="relative mx-auto max-w-5xl px-6 sm:px-10">
        <SectionTitle
          eyebrow={t.festivals.eyebrow}
          title={t.festivals.title}
          subtitle={t.festivals.subtitle}
          dark
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Glowing vertical line */}
          <div className="absolute left-6 top-0 h-full w-px md:left-1/2 md:-translate-x-1/2">
            <div className="h-full w-full bg-gradient-to-b from-gold/0 via-gold to-gold/0" />
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              style={{ transformOrigin: "top" }}
              className="absolute inset-0 w-full bg-gold shadow-[0_0_18px_4px_rgba(212,175,55,0.7)]"
            />
          </div>

          <ul className="space-y-10">
            {festivals.map((f, i) => {
              const left = i % 2 === 0;
              return (
                <li
                  key={f.name}
                  className="relative flex items-center md:justify-center"
                >
                  <motion.div
                    initial={{ opacity: 0, x: left ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className={`ml-16 w-full md:ml-0 md:w-[calc(50%-2.5rem)] ${
                      left ? "md:mr-auto md:text-right" : "md:ml-auto md:text-left"
                    }`}
                  >
                    <div className="glass rounded-2xl border-gold/20 p-5 shadow-glass transition-all hover:border-gold/50 hover:shadow-gold">
                      <div
                        className={`mb-2 flex items-center gap-3 ${
                          left ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="text-3xl">{f.icon}</span>
                        <h3 className="font-serif text-xl font-bold text-gold">
                          {f.name}
                        </h3>
                      </div>
                      <p className="text-cream/80">{f.desc}</p>
                    </div>
                  </motion.div>

                  {/* Node */}
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.4, delay: 0.2, type: "spring" }}
                    className="absolute left-6 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-gold shadow-[0_0_16px_4px_rgba(212,175,55,0.8)] md:left-1/2"
                  >
                    <span className="h-2 w-2 rounded-full bg-green-dark" />
                  </motion.span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
