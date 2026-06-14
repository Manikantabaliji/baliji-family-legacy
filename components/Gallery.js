"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { useLang } from "./LanguageProvider";

const portraitSrcs = [
  "/images/festival.jpeg",
  "/images/leadership.jpeg",
  "/images/village.jpeg",
  "/images/mother-portrait.jpeg",
  "/images/father-portrait.jpeg",
];

function Tile({ p, className = "", ratio = "aspect-[3/4]", position = "object-top" }) {
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-2xl ${ratio} ${className}`}
    >
      <Image
        src={p.src}
        alt={p.caption}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className={`object-cover ${position} transition-transform duration-700 group-hover:scale-110`}
      />
      <div className="absolute inset-0 rounded-2xl ring-0 ring-gold/0 transition-all duration-500 group-hover:ring-4 group-hover:ring-gold/60 group-hover:shadow-gold" />
      <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-green-dark/90 via-green-dark/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <span className="translate-y-4 p-5 font-serif text-lg font-semibold text-cream transition-transform duration-500 group-hover:translate-y-0">
          {p.caption}
        </span>
      </figcaption>
    </motion.figure>
  );
}

export default function Gallery() {
  const { t } = useLang();
  const wide = { src: "/images/family.jpeg", caption: t.gallery.family };
  const portraits = portraitSrcs.map((src, i) => ({
    src,
    caption: t.gallery.captions[i],
  }));

  return (
    <section id="gallery" className="relative bg-green-dark py-28">
      <div className="absolute inset-0 bg-grain opacity-30" />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <SectionTitle
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          subtitle={t.gallery.subtitle}
          dark
        />

        {/* Wide banner for the group photo */}
        <Tile
          p={wide}
          ratio="aspect-[16/7]"
          position="object-center"
          className="mb-5"
        />

        {/* Tall tiles for portraits — full figures stay visible */}
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {portraits.map((p) => (
            <Tile key={p.caption} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
