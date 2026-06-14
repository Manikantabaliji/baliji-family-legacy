"use client";

import { motion } from "framer-motion";

function Bell({ className, delay = 0, size = 56 }) {
  return (
    <motion.div
      className={`pointer-events-none absolute ${className}`}
      initial={{ rotate: -8 }}
      animate={{ rotate: [-8, 8, -8] }}
      transition={{
        duration: 4 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      style={{ transformOrigin: "top center" }}
      aria-hidden="true"
    >
      {/* rope */}
      <div
        className="mx-auto w-[2px] bg-gradient-to-b from-gold/0 via-gold/60 to-gold"
        style={{ height: size * 0.6 }}
      />
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        className="drop-shadow-[0_0_12px_rgba(212,175,55,0.6)]"
      >
        <defs>
          <linearGradient id={`g-${delay}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F0DDA0" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9c7a1e" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="8" r="4" fill={`url(#g-${delay})`} />
        <path
          d="M32 12 C18 14 14 30 12 46 L52 46 C50 30 46 14 32 12 Z"
          fill={`url(#g-${delay})`}
          stroke="#7a5e16"
          strokeWidth="1"
        />
        <rect x="12" y="46" width="40" height="5" rx="2.5" fill={`url(#g-${delay})`} />
        <circle cx="32" cy="55" r="4" fill="#9c7a1e" />
      </svg>
    </motion.div>
  );
}

export default function TempleBells() {
  return (
    <>
      <Bell className="left-[6%] top-0 hidden md:block" delay={0} size={64} />
      <Bell className="right-[8%] top-0 hidden sm:block" delay={1.4} size={52} />
      <Bell className="left-[22%] top-0 hidden lg:block" delay={0.7} size={42} />
      <Bell className="right-[26%] top-0 hidden lg:block" delay={2.1} size={46} />
    </>
  );
}
