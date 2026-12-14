import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#05070D] px-6 py-24 text-[#F5F8FF] lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#00D4FF] transition-colors hover:text-[#F5F8FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <h1 className="font-display mt-8 text-4xl font-bold tracking-tight">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-[#929CAF]">
          YPTECH.AI respects your privacy. Information submitted through our
          contact form (such as your name, email address, company, and project
          details) is used solely to respond to your inquiry and discuss
          potential collaboration.
        </p>
        <p className="mt-4 text-sm text-[#929CAF]">
          We do not sell or rent your personal information to third parties.
        </p>
      </div>
    </main>
  );
}
