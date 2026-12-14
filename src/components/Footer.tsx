import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-white/[0.08] bg-[#05070D] py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src="/logo.png"
              alt="YPTECH.AI"
              width={280}
              height={88}
              className="h-16 w-auto object-contain sm:h-20"
            />
            <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-[#00D4FF] uppercase">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#929CAF]">
              Transforming ambitious ideas into practical, intelligent, and
              scalable technology.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] text-[#F5F8FF] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[#929CAF] transition-colors hover:text-[#00D4FF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] text-[#F5F8FF] uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#929CAF]">
              {siteConfig.contact.email && (
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="transition-colors hover:text-[#00D4FF]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
              {siteConfig.contact.phone && (
                <li>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="transition-colors hover:text-[#00D4FF]"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </li>
              )}
              <li className="flex flex-wrap gap-4 pt-2">
                {siteConfig.socials.linkedin ? (
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#00D4FF]"
                  >
                    LinkedIn
                  </a>
                ) : (
                  <span className="text-[#929CAF]/60">LinkedIn</span>
                )}
                {siteConfig.socials.instagram ? (
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#00D4FF]"
                  >
                    Instagram
                  </a>
                ) : (
                  <span className="text-[#929CAF]/60">Instagram</span>
                )}
                {siteConfig.socials.github ? (
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#00D4FF]"
                  >
                    GitHub
                  </a>
                ) : (
                  <span className="text-[#929CAF]/60">GitHub</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-[#929CAF] sm:flex-row sm:items-center">
          <p>© {year} YPTECH.AI. All rights reserved.</p>
          <Link href="/privacy" className="transition-colors hover:text-[#F5F8FF]">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
