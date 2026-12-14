"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#05070D]/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <a
          href="#home"
          className="relative flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] rounded-md"
          aria-label="YPTECH.AI Home"
        >
          <Image
            src="/logo.png"
            alt="YPTECH.AI"
            width={260}
            height={80}
            priority
            className="h-18 w-auto object-contain sm:h-18"
          />
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#929CAF] transition-colors hover:text-[#F5F8FF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-[#1677FF]/40 bg-[#1677FF]/15 px-5 py-2.5 text-sm font-medium text-[#F5F8FF] transition-all hover:border-[#00D4FF]/70 hover:bg-[#1677FF]/25 hover:shadow-[0_0_24px_-4px_rgba(0,212,255,0.45)]"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4 text-[#00D4FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#0A1020]/70 text-[#F5F8FF] md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-white/10 bg-[#05070D]/95 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2 px-6 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-[#929CAF] transition-colors hover:bg-white/5 hover:text-[#F5F8FF]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1677FF] to-[#00D4FF] px-5 py-3 text-sm font-semibold text-[#05070D]"
              >
                Let&apos;s Build Something
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
