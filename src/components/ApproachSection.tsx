"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the business, users and actual problem.",
  },
  {
    number: "02",
    title: "Architect",
    description: "Plan the right technical solution.",
  },
  {
    number: "03",
    title: "Engineer",
    description: "Develop with quality, scalability and performance in mind.",
  },
  {
    number: "04",
    title: "Launch",
    description: "Deploy, test and optimize.",
  },
  {
    number: "05",
    title: "Evolve",
    description: "Improve, maintain and scale.",
  },
];

export function ApproachSection() {
  const [activeStep, setActiveStep] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative border-t border-white/[0.06] bg-[#0A1020]/35 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 max-w-3xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#00D4FF] uppercase">
            Our Approach
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F8FF] sm:text-5xl">
            THINK CLEAR. BUILD SMART. SCALE BOLD.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          {steps.map((step, idx) => {
            const isActive = idx === activeStep;
            return (
              <motion.button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => setActiveStep(idx)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className={`group relative flex flex-col justify-between rounded-2xl border p-6 text-left transition-all ${
                  isActive
                    ? "border-[#00D4FF]/60 bg-[#0A1020] shadow-[0_0_32px_-12px_rgba(0,212,255,0.4)]"
                    : "border-white/[0.08] bg-[#05070D]/70 hover:border-white/20"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display text-sm font-bold ${
                        isActive ? "text-[#00D4FF]" : "text-[#1677FF]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isActive ? "bg-[#00D4FF]" : "bg-white/15"
                      }`}
                    />
                  </div>
                  <h3 className="font-display mt-6 text-xl font-bold text-[#F5F8FF]">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#929CAF]">
                  {step.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
