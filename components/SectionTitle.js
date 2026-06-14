"use client";

import Reveal from "./Reveal";

export default function SectionTitle({ eyebrow, title, subtitle, dark = false }) {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">
      {eyebrow && (
        <Reveal direction="down">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-gold">
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal>
        <h2
          className={`font-serif text-3xl font-bold sm:text-5xl ${
            dark ? "text-cream" : "text-green-deep"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mx-auto mt-5 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gold/60" />
          <span className="h-2 w-2 rotate-45 bg-gold" />
          <span className="h-px w-12 bg-gold/60" />
        </div>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.15}>
          <p
            className={`mt-6 text-lg ${
              dark ? "text-cream/75" : "text-ink/70"
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
