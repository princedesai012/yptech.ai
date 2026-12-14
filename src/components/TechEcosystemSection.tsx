"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const clusters = [
  {
    id: "ai",
    label: "AI & Agentic Core",
    description: "Autonomous reasoning, retrieval pipelines, and multi-agent orchestration.",
    nodes: ["OpenAI", "Gemini", "LangChain", "LangGraph", "FAISS"],
  },
  {
    id: "runtime",
    label: "Application Runtime",
    description: "Type-safe interfaces and high-throughput API services.",
    nodes: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Python", "FastAPI"],
  },
  {
    id: "data",
    label: "Data & Persistence",
    description: "Relational, document, and vector-ready storage layers.",
    nodes: ["PostgreSQL", "MongoDB", "Supabase", "Prisma"],
  },
  {
    id: "infra",
    label: "Delivery & Edge",
    description: "Containerized workflows, version control, and global edge deployment.",
    nodes: ["Docker", "Git", "GitHub", "Vercel"],
  },
];

export function TechEcosystemSection() {
  const [activeCluster, setActiveCluster] = useState(clusters[0].id);
  const prefersReducedMotion = useReducedMotion();
  const current = clusters.find((c) => c.id === activeCluster) || clusters[0];

  return (
    <section className="relative z-10 border-t border-white/[0.08] bg-[#05070D]/95 py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.26em] text-[#00D4FF] uppercase">
              Technology Constellation
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F8FF] sm:text-5xl">
              The stack powering our systems.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#929CAF]">
            Interactive architecture layers—hover or select a layer to inspect its active nodes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Interactive Layer Selector */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-5">
            {clusters.map((cluster, idx) => {
              const active = cluster.id === activeCluster;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() => setActiveCluster(cluster.id)}
                  onMouseEnter={() => setActiveCluster(cluster.id)}
                  className="group flex w-full items-center justify-between py-6 text-left transition-colors"
                >
                  <div>
                    <span
                      className={`font-display text-xs font-semibold tracking-[0.2em] ${
                        active ? "text-[#00D4FF]" : "text-[#929CAF]/60"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <h3
                      className={`font-display mt-1 text-xl font-semibold transition-colors ${
                        active ? "text-[#F5F8FF]" : "text-[#929CAF] group-hover:text-[#F5F8FF]"
                      }`}
                    >
                      {cluster.label}
                    </h3>
                  </div>
                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-all ${
                      active
                        ? "bg-[#00D4FF] shadow-[0_0_12px_#00D4FF]"
                        : "bg-white/15 group-hover:bg-white/40"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Node Signal Matrix */}
          <div className="flex flex-col justify-between border-l border-[#00D4FF]/25 pl-6 sm:pl-10 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#00D4FF] uppercase">
                Active Layer
              </p>
              <h3 className="font-display mt-3 text-3xl font-bold text-[#F5F8FF]">
                {current.label}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#929CAF]">
                {current.description}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {current.nodes.map((node, i) => (
                <motion.div
                  key={node}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.22, delay: i * 0.03 }}
                  className="group relative flex items-center gap-2.5 rounded-full border border-[#00D4FF]/30 bg-[#0A1020]/80 px-5 py-3 text-sm font-medium text-[#F5F8FF] shadow-[0_0_24px_-12px_rgba(0,212,255,0.4)] transition-all hover:border-[#00D4FF]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                  {node}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
