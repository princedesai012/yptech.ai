"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Copy, Loader2, Sparkles } from "lucide-react";

const presets = [
  {
    label: "Aluminium Trader Order",
    text: "Bhaiya 40 pcs 3-track sliding channel 12ft, 15 toughened glass 8mm, 20 lock set bhejo kal subah tak - Sharma Traders",
  },
  {
    label: "Hardware Distributor",
    text: "Urgent: 120 box SS hinges 4inch, 50 pcs door closer, 30 tower bolt 6inch. Dispatch today? Patel Hardware",
  },
];

interface ParsedOrder {
  customer: string;
  items: { item: string; qty: number; unit: string; stockAfter: number }[];
  reply: string;
}

function parseMessyOrder(raw: string): ParsedOrder {
  const cleaned = raw.trim();
  const dashSplit = cleaned.split(/[-–]/);
  const customer =
    dashSplit.length > 1
      ? dashSplit[dashSplit.length - 1].trim()
      : cleaned.includes("Patel Hardware")
      ? "Patel Hardware"
      : "Walk-in / WhatsApp Order";

  const body = dashSplit.length > 1 ? dashSplit[0] : cleaned;
  const parts = body
    .replace(/^(bhaiya|urgent:?|please|send)\s*/i, "")
    .split(/,|\band\b/i)
    .map((p) => p.trim())
    .filter(Boolean);

  const items = parts.slice(0, 4).map((part, idx) => {
    const qtyMatch = part.match(/(\d+)/);
    const qty = qtyMatch ? parseInt(qtyMatch[1], 10) : 10;
    const unitMatch = part.match(/\b(pcs|box|boxes|kg|ft|sets?|units?)\b/i);
    const unit = unitMatch ? unitMatch[1].toLowerCase() : "pcs";
    const name = part
      .replace(/(\d+)/, "")
      .replace(/\b(pcs|box|boxes|kg|ft|sets?|units?|bhejo|kal|subah|tak|dispatch|today\??)\b/gi, "")
      .replace(/\s+/g, " ")
      .trim();

    return {
      item: name || `Line Item ${idx + 1}`,
      qty,
      unit,
      stockAfter: Math.max(12, 180 - qty * (idx + 1)),
    };
  });

  const summaryLines = items.map((i) => `• ${i.qty} ${i.unit} — ${i.item}`).join("\n");
  const reply = `Hi ${customer}, order received & confirmed:\n${summaryLines}\n\nInvoice #INV-2048 generated. Stock reserved for dispatch.`;

  return { customer, items, reply };
}

export function LiveOrderDemo() {
  const [input, setInput] = useState(presets[0].text);
  const [parsed, setParsed] = useState<ParsedOrder>(() => parseMessyOrder(presets[0].text));
  const [step, setStep] = useState<number>(3); // 0 = idle, 1 = invoice, 2 = stock, 3 = reply
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleRun = () => {
    const next = parseMessyOrder(input);
    setParsed(next);

    if (prefersReducedMotion) {
      setStep(3);
      return;
    }

    setRunning(true);
    setStep(1);
    setTimeout(() => setStep(2), 380);
    setTimeout(() => {
      setStep(3);
      setRunning(false);
    }, 760);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(parsed.reply);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="live-demo"
      className="relative z-10 border-t border-white/[0.08] bg-[#0A1020]/50 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.26em] text-[#1677FF] uppercase">
              Interactive Demo // Watch It Work
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F8FF] sm:text-4xl">
              Paste a messy WhatsApp order. Sort it out in one click.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {presets.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setInput(preset.text);
                  setParsed(parseMessyOrder(preset.text));
                  setStep(3);
                }}
                className="rounded-full border border-white/10 bg-[#05070D] px-4 py-2 text-xs font-medium text-[#929CAF] transition-colors hover:border-[#1677FF]/60 hover:text-[#F5F8FF]"
              >
                Try: {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Messy Input */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#05070D] p-6 lg:col-span-5">
            <div>
              <label
                htmlFor="whatsapp-order-input"
                className="text-xs font-semibold tracking-[0.2em] text-[#929CAF] uppercase"
              >
                Incoming WhatsApp Message
              </label>
              <textarea
                id="whatsapp-order-input"
                rows={5}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="mt-4 w-full rounded-xl border border-white/10 bg-[#0A1020]/70 p-4 text-sm leading-relaxed text-[#F5F8FF] focus:border-[#1677FF] focus:outline-none"
                placeholder="Paste any messy order message..."
              />
            </div>

            <button
              type="button"
              onClick={handleRun}
              disabled={running}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F8FF] px-6 py-3.5 text-sm font-semibold text-[#05070D] transition-colors hover:bg-[#1677FF] hover:text-[#F5F8FF] disabled:opacity-70"
            >
              {running ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sorting order...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Sort this out
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>

          {/* Right: Sequential Outputs */}
          <div className="grid grid-cols-1 gap-6 lg:col-span-7 sm:grid-cols-2">
            {/* Step 1 & 2: Invoice & Stock */}
            <motion.div
              animate={{ opacity: step >= 1 ? 1 : 0.35 }}
              className="rounded-2xl border border-white/10 bg-[#05070D] p-6"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#1677FF] uppercase">
                  1. Invoice &amp; Stock
                </span>
                <span className="text-xs text-[#929CAF]">#INV-2048</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-[#F5F8FF]">
                Customer: {parsed.customer}
              </p>

              <div className="mt-4 divide-y divide-white/[0.06]">
                {parsed.items.map((row, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2.5 text-xs">
                    <div>
                      <p className="font-medium text-[#F5F8FF]">{row.item}</p>
                      <p className="text-[#929CAF]">
                        Qty: {row.qty} {row.unit}
                      </p>
                    </div>
                    <span
                      className={`rounded-md border border-white/10 bg-[#0A1020] px-2.5 py-1 text-[11px] transition-opacity ${
                        step >= 2 ? "text-[#F5F8FF] opacity-100" : "text-[#929CAF] opacity-30"
                      }`}
                    >
                      Stock: {row.stockAfter}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Step 3: Auto Reply */}
            <motion.div
              animate={{ opacity: step >= 3 ? 1 : 0.35 }}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#05070D] p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <span className="text-xs font-semibold tracking-[0.18em] text-[#1677FF] uppercase">
                    2. Reply Draft
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 text-xs text-[#929CAF] transition-colors hover:text-[#F5F8FF]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#1677FF]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <pre className="mt-4 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#F5F8FF]/90">
                  {parsed.reply}
                </pre>
              </div>
              <p className="mt-4 border-t border-white/[0.06] pt-3 text-[11px] text-[#929CAF]">
                {step >= 3 ? "Ready to send. Zero manual Excel entry." : "Waiting for stock check..."}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
