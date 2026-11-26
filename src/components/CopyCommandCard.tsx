"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Terminal, Sparkles } from "lucide-react";
import { copyToClipboard } from "@/lib/copyToClipboard";

interface CopyCommandCardProps {
  command: string;
  copyLabel: string;
  copiedLabel: string;
  featured?: boolean;
  compact?: boolean;
}

export function CopyCommandCard({
  command,
  copyLabel,
  copiedLabel,
  featured = false,
  compact = false,
}: CopyCommandCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(command);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div className="relative">
      {featured && (
        <motion.div
          aria-hidden="true"
          className="gpu-layer pointer-events-none absolute -inset-[2px] rounded-2xl opacity-85"
          style={{
            background:
              "linear-gradient(120deg, rgba(99,102,241,0.85), rgba(34,211,238,0.85), rgba(232,121,249,0.85), rgba(99,102,241,0.85))",
            backgroundSize: "240% 240%",
          }}
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      )}

      <div
        className={`relative flex flex-col gap-3 rounded-2xl border ${
          featured
            ? "border-transparent bg-slate-950/95 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
            : compact
            ? "border-white/12 bg-slate-950/80 p-3 sm:flex-row sm:items-center sm:justify-between"
            : "border-indigo-400/30 bg-slate-950/90 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-4"
        }`}
      >
        <div className="flex min-w-0 items-center gap-3 overflow-x-auto">
          <div
            className={`flex shrink-0 items-center justify-center rounded-xl ${
              featured
                ? "h-10 w-10 bg-gradient-to-br from-indigo-500/30 to-cyan-500/30 text-cyan-300"
                : "h-9 w-9 bg-white/8 text-indigo-300"
            }`}
          >
            <Terminal className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <code
            className={`font-mono select-all whitespace-nowrap font-semibold tracking-tight ${
              featured
                ? "text-base text-cyan-200 sm:text-lg"
                : compact
                ? "text-xs text-slate-200 sm:text-sm"
                : "text-sm text-emerald-200 sm:text-base"
            }`}
          >
            <span className="mr-2 select-none text-slate-500">$</span>
            {command}
          </code>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.94 }}
          onClick={handleCopy}
          className={`relative flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
            copied
              ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/30"
              : featured
              ? "bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/30 hover:brightness-110"
              : "border border-white/15 bg-white/10 text-white hover:bg-white/18"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="copied"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex items-center gap-1.5"
              >
                <Check className="h-4 w-4 stroke-[2.75]" />
                <span>{copiedLabel}</span>
                <Sparkles className="h-4 w-4" />
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex items-center gap-1.5"
              >
                <Copy className="h-4 w-4" />
                <span>{copyLabel}</span>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
