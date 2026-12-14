"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Cpu, Code2, Sparkles, Workflow, Layers, ArrowUpRight } from "lucide-react";

const capabilities = [
  {
    id: "01",
    title: "Artificial Intelligence",
    subtitle: "Applied Intelligence & Autonomous Systems",
    description:
      "We design and deploy practical AI systems that integrate directly into real business operations—from autonomous agents to domain-specific RAG pipelines.",
    icon: Cpu,
    items: [
      "AI agents",
      "LLM applications",
      "RAG systems",
      "Intelligent business automation",
      "AI-powered workflows",
    ],
  },
  {
    id: "02",
    title: "Software Engineering",
    subtitle: "Resilient Architecture & Full-Stack Systems",
    description:
      "Clean, maintainable, high-throughput software engineered for longevity. We build custom web applications, APIs, and SaaS platforms from the ground up.",
    icon: Code2,
    items: [
      "Custom web applications",
      "Backend engineering",
      "API development",
      "SaaS platforms",
      "Database architecture",
    ],
  },
  {
    id: "03",
    title: "Digital Experiences",
    subtitle: "Precision Interfaces & Brand Storytelling",
    description:
      "Websites and digital products that command attention. We pair editorial typography and purposeful motion with fast, accessible frontend engineering.",
    icon: Sparkles,
    items: [
      "Premium business websites",
      "E-commerce platforms",
      "Responsive web applications",
      "UI/UX engineering",
    ],
  },
  {
    id: "04",
    title: "Business Automation",
    subtitle: "Operational Speed & Connected Workflows",
    description:
      "Eliminate repetitive manual work. We connect your tools, synchronize data across platforms, and build reliable automation pipelines that save hours every day.",
    icon: Workflow,
    items: [
      "Workflow automation",
      "Third-party integrations",
      "Marketing automation",
      "Data synchronization",
      "Operational efficiency",
    ],
  },
  {
    id: "05",
    title: "Product Development",
    subtitle: "From Zero to Scalable Market-Ready Product",
    description:
      "Whether launching an MVP or scaling a flagship SaaS platform, we partner with founders to architect, build, and evolve digital products.",
    icon: Layers,
    items: [
      "SaaS development",
      "MVP development",
      "Product architecture",
      "Scalable digital products",
    ],
  },
];

export function CapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const active = capabilities[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section
      id="services"
      className="relative z-10 border-t border-white/[0.08] bg-[#05070D]/95 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.26em] text-[#00D4FF] uppercase">
              What We Build
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F8FF] sm:text-5xl">
              Capabilities engineered for impact.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#929CAF]">
            Select a discipline to inspect its architecture and deliverables.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Borderless architectural index */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-5">
            {capabilities.map((cap, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="group flex w-full items-center justify-between py-6 text-left transition-colors"
                >
                  <div className="flex items-center gap-5">
                    <span
                      className={`font-display text-xs font-semibold tracking-[0.2em] transition-colors ${
                        isActive ? "text-[#00D4FF]" : "text-[#929CAF]/60"
                      }`}
                    >
                      {cap.id}
                    </span>
                    <span
                      className={`font-display text-xl font-semibold transition-colors sm:text-2xl ${
                        isActive
                          ? "text-[#F5F8FF]"
                          : "text-[#929CAF] group-hover:text-[#F5F8FF]"
                      }`}
                    >
                      {cap.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-all ${
                      isActive
                        ? "translate-x-0 text-[#00D4FF] opacity-100"
                        : "-translate-x-2 text-[#929CAF] opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Live spec readout with watermark numeral */}
          <div className="relative flex flex-col justify-between lg:col-span-7 lg:pl-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden border-l border-[#00D4FF]/30 pl-6 sm:pl-10"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 -top-8 font-display text-[8rem] font-bold leading-none text-white/[0.03] select-none sm:text-[11rem]"
                >
                  {active.id}
                </span>

                <div className="flex items-center gap-3 text-[#00D4FF]">
                  <ActiveIcon className="h-5 w-5" />
                  <span className="text-xs font-semibold tracking-[0.22em] uppercase">
                    {active.subtitle}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-3xl font-bold text-[#F5F8FF] sm:text-4xl">
                  {active.title}
                </h3>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#929CAF]">
                  {active.description}
                </p>

                <div className="mt-10 border-t border-white/[0.08] pt-8">
                  <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-[#929CAF] uppercase">
                    Deliverables &amp; Systems
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {active.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 text-sm font-medium text-[#F5F8FF]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
