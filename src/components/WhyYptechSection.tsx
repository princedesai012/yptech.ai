"use client";

import { motion, useReducedMotion } from "framer-motion";

const reasons = [
  {
    title: "Business-first thinking",
    detail: "Every technical decision is anchored to real operational and commercial outcomes.",
  },
  {
    title: "Modern engineering",
    detail: "Clean architectures, type-safe codebases, and battle-tested frameworks.",
  },
  {
    title: "Practical AI implementation",
    detail: "AI deployed where it genuinely saves time, improves accuracy, or unlocks new capabilities.",
  },
  {
    title: "Transparent communication",
    detail: "Direct, honest collaboration with clear milestones and zero unnecessary jargon.",
  },
  {
    title: "Scalable architecture",
    detail: "Systems designed to grow smoothly from initial launch to high-demand production.",
  },
  {
    title: "Long-term technical support",
    detail: "We stay invested beyond launch—iterating, maintaining, and evolving with you.",
  },
];

export function WhyYptechSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative border-t border-white/[0.06] bg-[#0A1020]/35 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#00D4FF] uppercase">
              Why YPTECH.AI
            </p>
            <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#F5F8FF] sm:text-4xl lg:text-5xl">
              TECHNOLOGY IS EASY TO TALK ABOUT.
              <br />
              <span className="text-[#929CAF]">DELIVERING IT IS WHAT MATTERS.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {reasons.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-panel rounded-2xl p-6"
              >
                <h3 className="font-display text-base font-bold text-[#F5F8FF]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#929CAF]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
