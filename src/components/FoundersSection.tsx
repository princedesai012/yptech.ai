"use client";

import { motion, useReducedMotion } from "framer-motion";

const founders = [
  {
    name: "Yug",
    role: "Co-founder",
    monogram: "Y",
    focus: "Product architecture, AI systems, and full-stack engineering.",
  },
  {
    name: "Prince",
    role: "Co-founder",
    monogram: "P",
    focus: "Digital experiences, scalable software systems, and client delivery.",
  },
];

export function FoundersSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative border-t border-white/[0.06] bg-[#05070D] py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#00D4FF] uppercase">
            Founders
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F8FF] sm:text-5xl">
            Built by engineers who care about the craft.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {founders.map((founder, idx) => (
            <motion.div
              key={founder.name}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-8 sm:p-10"
            >
              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00D4FF]/30 bg-gradient-to-br from-[#1677FF]/25 to-[#00D4FF]/10 font-display text-2xl font-bold text-[#F5F8FF]">
                  {founder.monogram}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#F5F8FF]">
                    {founder.name}
                  </h3>
                  <p className="text-sm font-medium text-[#00D4FF]">
                    {founder.role}
                  </p>
                </div>
              </div>

              <p className="mt-8 border-t border-white/[0.08] pt-6 text-sm leading-relaxed text-[#929CAF]">
                {founder.focus}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
