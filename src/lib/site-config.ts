export const siteConfig = {
  name: "YPTECH.AI",
  tagline: "INNOVATE • AUTOMATE • GROW",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://yptech.ai",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  },
  socials: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "",
  },
};
