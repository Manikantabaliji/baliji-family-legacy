"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { useLang } from "./LanguageProvider";

function ParentCard({ p }) {
  return (
    <Reveal direction={p.direction} className="h-full">
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 250, damping: 20 }}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/20 bg-white shadow-xl shadow-green-deep/5"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-green-deep/15 via-green-deep/10 to-green-dark/25">
          <Image
            src={p.img}
            alt={p.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-dark/90 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <h3 className="font-serif text-2xl font-bold text-cream sm:text-3xl">
              {p.name}
            </h3>
            <p className="mt-1 text-sm font-medium tracking-wide text-gold">
              {p.role}
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
          {p.paras.map((para, i) => (
            <p key={i} className="leading-relaxed text-ink/75">
              {para}
            </p>
          ))}

          <div className="mt-auto pt-4">
            <div className="divider-gold mb-5" />
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-green-deep"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export default function About() {
  const { t } = useLang();

  const parents = [
    {
      ...t.about.father,
      img: "/images/father-portrait.jpeg",
      direction: "left",
    },
    {
      ...t.about.mother,
      img: "/images/mother-portrait.jpeg",
      direction: "right",
    },
  ];

  return (
    <section id="parents" className="relative bg-cream bg-grain section-pad">
      <SectionTitle
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        subtitle={t.about.subtitle}
      />
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
        {parents.map((p) => (
          <ParentCard key={p.name} p={p} />
        ))}
      </div>
    </section>
  );
}
