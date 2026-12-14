"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

interface FormState {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  projectType: "AI Solutions & Agents",
  budget: "",
  description: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your inputs and try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Thank you! Your inquiry has been received.");
      setForm(initialState);
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again in a moment.");
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0A1020]/50 py-28 sm:py-36"
    >
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#1677FF]/15 blur-[140px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Conversion Headline */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between lg:col-span-5"
        >
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#00D4FF] uppercase">
              Start a Conversation
            </p>
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#F5F8FF] sm:text-5xl">
              YOUR NEXT BIG IDEA DESERVES BETTER ENGINEERING.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#929CAF]">
              Have an ambitious idea, a business challenge or a product waiting
              to be built? Let&apos;s turn it into something real.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#05070D]/80 px-6 py-3 text-sm font-medium text-[#F5F8FF] transition-colors hover:border-[#00D4FF]/50"
              >
                Explore Our Capabilities
              </MagneticButton>
            </div>
          </div>

          <div className="mt-12 hidden border-t border-white/[0.08] pt-8 lg:block">
            <p className="text-xs font-medium tracking-[0.2em] text-[#929CAF] uppercase">
              YPTECH.AI • INNOVATE • AUTOMATE • GROW
            </p>
          </div>
        </motion.div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="glass-panel rounded-3xl p-7 sm:p-10"
            noValidate
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-medium text-[#929CAF]"
                >
                  Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-white/10 bg-[#05070D]/90 px-4 py-3 text-sm text-[#F5F8FF] placeholder-[#929CAF]/50 focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-medium text-[#929CAF]"
                >
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/10 bg-[#05070D]/90 px-4 py-3 text-sm text-[#F5F8FF] placeholder-[#929CAF]/50 focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-xs font-medium text-[#929CAF]"
                >
                  Company (optional)
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Company or organization"
                  className="w-full rounded-xl border border-white/10 bg-[#05070D]/90 px-4 py-3 text-sm text-[#F5F8FF] placeholder-[#929CAF]/50 focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="projectType"
                  className="mb-2 block text-xs font-medium text-[#929CAF]"
                >
                  Project Type *
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={form.projectType}
                  onChange={(e) =>
                    setForm({ ...form, projectType: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#05070D]/90 px-4 py-3 text-sm text-[#F5F8FF] focus:border-[#00D4FF] focus:outline-none"
                >
                  <option value="AI Solutions & Agents">AI Solutions &amp; Agents</option>
                  <option value="Custom Software / SaaS">Custom Software / SaaS</option>
                  <option value="Digital Experience / Website">Digital Experience / Website</option>
                  <option value="Business Automation">Business Automation</option>
                  <option value="MVP / Product Development">MVP / Product Development</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="budget"
                className="mb-2 block text-xs font-medium text-[#929CAF]"
              >
                Budget Range (optional)
              </label>
              <select
                id="budget"
                name="budget"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#05070D]/90 px-4 py-3 text-sm text-[#F5F8FF] focus:border-[#00D4FF] focus:outline-none"
              >
                <option value="">Prefer to discuss</option>
                <option value="Under $5,000">Under $5,000</option>
                <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                <option value="$15,000 - $50,000">$15,000 - $50,000</option>
                <option value="$50,000+">$50,000+</option>
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="description"
                className="mb-2 block text-xs font-medium text-[#929CAF]"
              >
                Project Description *
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                required
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Tell us about what you want to build, the problem you're solving, and your timeline."
                className="w-full rounded-xl border border-white/10 bg-[#05070D]/90 px-4 py-3 text-sm text-[#F5F8FF] placeholder-[#929CAF]/50 focus:border-[#00D4FF] focus:outline-none"
              />
            </div>

            {status === "error" && (
              <div
                role="alert"
                className="mt-5 flex items-center gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            {status === "success" && (
              <div
                role="status"
                className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-4 py-3 text-sm text-[#00D4FF]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            <div className="mt-7">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#1677FF] to-[#00D4FF] px-7 py-3.5 text-sm font-semibold text-[#05070D] shadow-[0_0_28px_-6px_rgba(0,212,255,0.5)] transition-all hover:shadow-[0_0_40px_-4px_rgba(0,212,255,0.75)] disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    START A CONVERSATION
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
