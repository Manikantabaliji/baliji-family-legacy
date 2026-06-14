"use client";

import { motion } from "framer-motion";
import { useLang } from "./LanguageProvider";

const socialsBase = [
  {
    key: "location",
    href: "https://maps.google.com/?q=Balijipalem+Rolugunta+Anakapalli",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 21s-7-5.2-7-11a7 7 0 1114 0c0 5.8-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
  },
  {
    key: "phone",
    href: "tel:+91",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.7a2 2 0 01-.5 2.1L8.1 9.6a16 16 0 006 6l1.1-1.1a2 2 0 012.1-.5c.9.3 1.8.5 2.7.6a2 2 0 011.9 2.3z" />
      </svg>
    ),
  },
  {
    key: "email",
    href: "mailto:balijimanikanta03@gmail.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
];

export default function Footer() {
  const { t } = useLang();
  const socials = socialsBase.map((s) => ({ ...s, label: t.footer[s.key] }));
  return (
    <footer className="relative overflow-hidden bg-green-dark text-cream">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="mx-auto max-w-5xl px-6 py-16 text-center sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 text-gold">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.4 6.6L21 9l-5 4.3L17.6 21 12 17l-5.6 4 1.6-7.7L3 9l6.6-.4z" />
            </svg>
          </span>
          <h3 className="font-serif text-2xl font-bold gold-text sm:text-3xl">
            {t.footer.title}
          </h3>
          <p className="mt-2 text-cream/70">{t.footer.place}</p>

          <p className="mx-auto mt-6 max-w-md font-serif text-lg italic text-cream/90">
            &ldquo;{t.footer.quote}&rdquo;
          </p>

          <div className="mt-8 flex items-center justify-center gap-4">
            {socials.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition-all hover:scale-110 hover:bg-gold hover:text-green-dark hover:shadow-gold"
              >
                {s.icon}
              </a>
            ))}
          </div>

          <div className="mx-auto my-8 h-px w-40 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <p className="text-sm text-cream/60">{t.footer.copyright}</p>
        </motion.div>
      </div>
    </footer>
  );
}
