"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

/**
 * Floating glowing golden particles. Count is kept modest for performance.
 */
export default function GoldenParticles({ count = 26, className = "" }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 5 + 2,
        delay: Math.random() * 8,
        duration: Math.random() * 10 + 10,
        drift: (Math.random() - 0.5) * 80,
        opacity: Math.random() * 0.5 + 0.3,
      })),
    [count]
  );

  if (!mounted) return null;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-gold"
          style={{
            left: `${p.left}%`,
            bottom: -20,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 8px 2px rgba(212,175,55,0.7)",
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [0, -700],
            x: [0, p.drift],
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
