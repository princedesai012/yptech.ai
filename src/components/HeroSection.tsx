"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    resize();

    const mouse = { x: window.innerWidth * 0.65, y: window.innerHeight * 0.45, active: false };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    const count = 54;
    const nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.4 + (i % 3) * 0.9,
      accent: i % 3 === 0 ? "#00D4FF" : "#1677FF",
    }));

    const render = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Subtle focal glow following cursor
      const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 380);
      grad.addColorStop(0, "rgba(22, 119, 255, 0.12)");
      grad.addColorStop(0.5, "rgba(0, 212, 255, 0.04)");
      grad.addColorStop(1, "rgba(5, 7, 13, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;

          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 220 && dist > 1) {
              n.x += (dx / dist) * 0.32;
              n.y += (dy / dist) * 0.32;
            }
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 150) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${(1 - d / 150) * 0.16})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.accent;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#05070D] pt-28 pb-10"
    >
      {/* Full-bleed interactive neural field */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-80"
      />
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 z-0 opacity-50" />

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-6 lg:px-8">
        {/* Top editorial bar */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6"
        >
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-medium tracking-[0.26em] text-[#929CAF] uppercase">
              INNOVATE • AUTOMATE • GROW
            </span>
          </div>
          <span className="text-[11px] font-semibold tracking-[0.26em] text-[#929CAF] uppercase">
            AI Automation // Custom Software
          </span>
        </motion.div>

        {/* Asymmetric Headline + Above-the-fold Live Demo Stage */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.4rem] font-bold leading-[1.03] tracking-[-0.03em] text-[#F5F8FF] sm:text-5xl md:text-6xl lg:text-[4.1rem]"
            >
              WE AUTOMATE ORDER, INVENTORY
              <br />
              <span className="text-[#929CAF]">
                &amp; FOLLOW-UP WORK.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#929CAF] sm:text-lg"
            >
              Built for small manufacturers and traders tired of messy WhatsApp
              orders, manual Excel sheets, and missed follow-ups.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#F5F8FF] px-7 py-3.5 text-sm font-semibold text-[#05070D] transition-all hover:bg-[#1677FF] hover:text-[#F5F8FF]"
              >
                Let&apos;s Build Something
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0A1020]/60 px-7 py-3.5 text-sm font-medium text-[#F5F8FF] backdrop-blur-md transition-colors hover:border-[#00D4FF]/50 hover:bg-[#0A1020]"
              >
                Explore Our Work
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right: Above-the-fold Live Demo Reel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <a
              href="#projects"
              className="group block overflow-hidden rounded-2xl border border-white/15 bg-[#05070D]/90 shadow-[0_0_60px_-20px_rgba(22,119,255,0.35)] transition-colors hover:border-[#1677FF]/60"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0A1020]/80 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#1677FF]" />
                  <span className="font-display text-[11px] font-semibold tracking-[0.18em] text-[#F5F8FF] uppercase">
                    Live System // CutFlow AI
                  </span>
                </div>
                <span className="text-[11px] text-[#929CAF] group-hover:text-[#F5F8FF]">
                  Watch all demos →
                </span>
              </div>
              <div className="aspect-video w-full bg-[#05070D]">
                <video
                  src="/demos/demo-1.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              </div>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <div className="relative z-10 mx-auto mt-16 flex w-full max-w-7xl items-center justify-between px-6 text-[11px] font-medium tracking-[0.22em] text-[#929CAF] uppercase lg:px-8">
        <span>AI Automation • Custom Software • Scalable Systems</span>
        <a
          href="#about"
          className="inline-flex items-center gap-1.5 text-[#00D4FF] transition-colors hover:text-[#F5F8FF]"
        >
          Scroll to explore
          <ArrowDownRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
