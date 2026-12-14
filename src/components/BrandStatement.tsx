"use client";

import { motion, useReducedMotion } from "framer-motion";

const pillars = [
  "Innovation without unnecessary complexity.",
  "Intelligence through technology.",
  "Automation that saves time.",
  "Engineering that creates measurable value.",
  "Long-term relationships built on trust.",
];

export function BrandStatement() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-10 border-t border-white/[0.08] bg-[#05070D]/95 py-28 backdrop-blur-sm sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <p className="mb-4 text-xs font-semibold tracking-[0.26em] text-[#00D4FF] uppercase">
              The Brand Statement
            </p>
            <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-tight text-[#F5F8FF] sm:text-5xl lg:text-6xl">
              IDEAS ARE EVERYWHERE.
              <br />
              <span className="text-[#929CAF]">EXECUTION CHANGES EVERYTHING.</span>
            </h2>
          </div>
          <div className="flex items-end lg:col-span-4">
            <p className="text-base leading-relaxed text-[#929CAF]">
              YPTECH.AI combines disciplined software engineering, applied
              artificial intelligence, and intentional product design to
              transform ambitious concepts into practical, scalable systems.
            </p>
          </div>
        </motion.div>

        {/* Borderless editorial index instead of generic cards */}
        <div className="mt-20 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex flex-col justify-between gap-3 py-6 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-4"
            >
              <div className="flex items-center gap-6">
                <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#1677FF] group-hover:text-[#00D4FF]">
                  0{idx + 1}
                </span>
                <p className="font-display text-lg font-medium text-[#F5F8FF] sm:text-xl">
                  {pillar}
                </p>
              </div>
              <span className="text-xs tracking-[0.2em] text-[#929CAF]/60 uppercase transition-colors group-hover:text-[#00D4FF]">
                Principle
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
