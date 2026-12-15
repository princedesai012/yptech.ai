"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play, Pause, Volume2, VolumeX, Maximize2, X } from "lucide-react";

interface ProjectStory {
  id: string;
  name: string;
  category: string;
  messBefore: string;
  whatWeBuilt: string;
  whatChanged: string;
  whatWentWrong: string;
  stack: string[];
  videoSrc?: string;
  liveUrl?: string;
}

const stories: ProjectStory[] = [
  {
    id: "cutflow-ai",
    name: "CutFlow AI",
    category: "Video Editing Agent",
    messBefore:
      "Raw screen recordings and product clips piled up in shared folders. Trimming silences, syncing pacing, and exporting formats took 3–4 hours of manual timeline work per video.",
    whatWeBuilt:
      "An autonomous video editing agent that ingests raw footage, detects dead air and scene transitions, and renders a clean, paced cut automatically.",
    whatChanged:
      "Reduced per-video editing turnaround from hours of manual timeline scrubbing to minutes of automated processing, with consistent output framing.",
    whatWentWrong:
      "Early runs clipped mid-sentence when background noise spiked. We added speech-boundary padding and a two-pass audio energy threshold to keep cuts natural.",
    stack: ["Python", "AI Agents", "FFmpeg", "OpenAI"],
    videoSrc: "/demos/demo-2.mp4",
  },
  {
    id: "agy-bridge",
    name: "AGY Bridge",
    category: "Antigravity-WhatsApp Controller",
    messBefore:
      "Triggering engineering tasks or checking status meant opening a laptop, switching terminals, and manually relaying updates back to team chats.",
    whatWeBuilt:
      "A two-way WhatsApp controller connected to Antigravity so commands, task triggers, and status updates flow directly through a single chat thread.",
    whatChanged:
      "Eliminated context-switching for routine triggers and status checks—workflows can now be initiated and verified in seconds from mobile.",
    whatWentWrong:
      "Webhook retries initially caused duplicate command execution on slow connections. We added idempotency keys per message ID to guarantee single execution.",
    stack: ["Node.js", "TypeScript", "WhatsApp API", "Webhooks"],
    videoSrc: "/demos/demo-1.mp4",
  },
  {
    id: "tubepilot",
    name: "TubePilot",
    category: "YouTube Auto Uploading Agent",
    messBefore:
      "Every finished video required manual title drafting, description formatting, tag research, thumbnail checks, and sitting through browser upload screens.",
    whatWeBuilt:
      "An automated YouTube publishing agent that generates structured metadata from the video context and handles resumable API uploads end-to-end.",
    whatChanged:
      "Turned a 45-minute repetitive publishing checklist into a single automated pipeline with zero missed metadata fields.",
    whatWentWrong:
      "Large video files timed out on standard single-request uploads. We switched to chunked resumable uploads with automatic retry backoff.",
    stack: ["Python", "YouTube Data API", "Gemini", "Automation"],
    videoSrc: "/demos/demo-3.mp4",
  },
  {
    id: "reetraag",
    name: "ReetRaag",
    category: "Custom Web Platform",
    messBefore:
      "Traditional brand presence and catalog discovery were fragmented, making it difficult for visitors to explore collections smoothly on mobile and desktop.",
    whatWeBuilt:
      "A fast, responsive web experience built with modern frontend architecture, clean visual hierarchy, and seamless navigation.",
    whatChanged:
      "Delivered a cohesive digital storefront and brand experience live at reetraag.vercel.app with fast page loads and mobile-first usability.",
    whatWentWrong:
      "Initial media-heavy layouts slowed down mobile rendering. We optimized asset loading and responsive layout shifts for smooth performance.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://reetraag.vercel.app/",
  },
  {
    id: "automation-showcase-4",
    name: "Custom AI Workflow",
    category: "AI Automation Demo",
    messBefore:
      "Repetitive manual steps across tools slowed down daily execution and required constant human handoffs.",
    whatWeBuilt:
      "An end-to-end automated workflow that connects inputs, processes tasks, and delivers structured outputs with minimal oversight.",
    whatChanged:
      "Replaced manual copy-paste and status tracking with a single reliable, repeatable automation pipeline.",
    whatWentWrong:
      "Edge-case inputs initially stalled the pipeline. We added validation guards and clean fallback handling.",
    stack: ["Python", "TypeScript", "AI Agents", "Automation"],
    videoSrc: "/demos/demo-4.mp4",
  },
];

export function ProjectsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const active = stories[activeIdx];

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-white/[0.08] bg-[#0A1020]/40 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.26em] text-[#1677FF] uppercase">
              Three Deep Stories // Real Demos
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F8FF] sm:text-5xl">
              The mess before, what we built, and what changed.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#929CAF]">
            Three focused builds—each with a real screen recording and the
            engineering lessons behind it.
          </p>
        </div>

        {/* Story Selector */}
        <div className="mb-12 flex flex-wrap gap-3">
          {stories.map((s, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  setIsPlaying(true);
                }}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${isActive
                  ? "border-[#1677FF] bg-[#1677FF]/20 text-[#F5F8FF]"
                  : "border-white/10 bg-[#05070D]/70 text-[#929CAF] hover:border-white/25 hover:text-[#F5F8FF]"
                  }`}
              >
                <span className="mr-2 text-xs text-[#1677FF]">0{idx + 1}</span>
                {s.name}
              </button>
            );
          })}
        </div>

        {/* Deep Story Split-Screen */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12"
          >
            {/* Left: 4-Part Story */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#1677FF] uppercase">
                {active.category}
              </p>
              <h3 className="font-display mt-3 text-3xl font-bold text-[#F5F8FF] sm:text-4xl">
                {active.name}
              </h3>

              <div className="mt-8 space-y-6 border-t border-white/[0.08] pt-8">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#929CAF] uppercase">
                    1. The mess before
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#929CAF]">
                    {active.messBefore}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#929CAF] uppercase">
                    2. What we built
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F8FF]/90">
                    {active.whatWeBuilt}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#929CAF] uppercase">
                    3. What changed
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F8FF]/90">
                    {active.whatChanged}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#929CAF] uppercase">
                    4. What went wrong &amp; how we fixed it
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#929CAF]">
                    {active.whatWentWrong}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8">
                <div className="flex flex-wrap gap-2">
                  {active.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-[#05070D] px-3 py-1 text-xs text-[#929CAF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={active.liveUrl || "#contact"}
                  target={active.liveUrl ? "_blank" : undefined}
                  rel={active.liveUrl ? "noopener noreferrer" : undefined}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#F5F8FF] transition-colors hover:text-[#1677FF]"
                >
                  {active.liveUrl ? "Visit Live Site" : "Automate a workflow like this"}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Right: Screen Recording or Live Site Preview */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              {active.videoSrc ? (
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#05070D]">
                  <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0A1020]/80 px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-[#1677FF]" />
                      <span className="font-display text-xs font-semibold tracking-[0.18em] text-[#F5F8FF] uppercase">
                        {active.name} // Screen Recording
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pause demo" : "Play demo"}
                        className="rounded-md border border-white/10 p-1.5 text-[#929CAF] transition-colors hover:border-[#1677FF] hover:text-[#F5F8FF]"
                      >
                        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? "Unmute demo" : "Mute demo"}
                        className="rounded-md border border-white/10 p-1.5 text-[#929CAF] transition-colors hover:border-[#1677FF] hover:text-[#F5F8FF]"
                      >
                        {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setFullscreen(true)}
                        aria-label="Expand demo"
                        className="rounded-md border border-white/10 p-1.5 text-[#929CAF] transition-colors hover:border-[#1677FF] hover:text-[#F5F8FF]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="relative aspect-video w-full bg-[#05070D]">
                    <video
                      ref={videoRef}
                      key={active.videoSrc}
                      src={active.videoSrc}
                      autoPlay
                      loop
                      muted={isMuted}
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#05070D] p-8">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                    <span className="font-display text-xs font-semibold tracking-[0.18em] text-[#1677FF] uppercase">
                      Live Deployment
                    </span>
                    <span className="text-xs text-[#929CAF]">reetraag.vercel.app</span>
                  </div>
                  <h4 className="font-display mt-6 text-2xl font-bold text-[#F5F8FF]">
                    {active.name}
                  </h4>
                  <p className="mt-2 text-sm text-[#929CAF]">
                    {active.category}
                  </p>
                  {active.liveUrl && (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F5F8FF] px-6 py-3 text-sm font-semibold text-[#05070D] transition-colors hover:bg-[#1677FF] hover:text-[#F5F8FF]"
                    >
                      Open Live Project
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#05070D]/90 p-4 backdrop-blur-lg"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/20 bg-[#05070D]"
            >
              <button
                type="button"
                onClick={() => setFullscreen(false)}
                aria-label="Close fullscreen demo"
                className="absolute right-4 top-4 z-10 rounded-full border border-white/15 bg-[#05070D]/80 p-2 text-[#F5F8FF] hover:border-[#1677FF]"
              >
                <X className="h-4 w-4" />
              </button>
              <video
                src={active.videoSrc}
                controls
                autoPlay
                className="aspect-video w-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
