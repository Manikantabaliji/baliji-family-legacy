"use client";

import { motion } from "framer-motion";
import { useLang } from "./LanguageProvider";

export default function LangToggle({ className = "" }) {
  const { lang, setLang } = useLang();

  const options = [
    { code: "en", label: "EN" },
    { code: "te", label: "తె" },
  ];

  return (
    <div
      className={`relative flex items-center rounded-full border border-gold/40 bg-green-dark/40 p-0.5 backdrop-blur-sm ${className}`}
      role="group"
      aria-label="Language selector"
    >
      {options.map((o) => {
        const active = lang === o.code;
        return (
          <button
            key={o.code}
            onClick={() => setLang(o.code)}
            aria-pressed={active}
            className={`relative z-10 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              active ? "text-green-dark" : "text-cream/70 hover:text-gold"
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-gold to-gold-light shadow-gold"
              />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
