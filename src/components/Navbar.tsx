"use client";

import { motion } from "framer-motion";
import { Sparkles, ExternalLink, Globe } from "lucide-react";
import { CLOUD_SHELL_URL, Language, TranslationContent } from "@/lib/translations";

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationContent;
}

export function Navbar({ lang, onChangeLang, t }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <motion.nav
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="safari-glass-strong mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl border border-white/12 px-3.5 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] sm:px-5 sm:py-3"
      >
        {/* Brand Emblem */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-xl py-1 pr-2 focus:outline-none"
        >
          <motion.div
            whileHover={{ rotate: 16, scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-white shadow-lg shadow-indigo-500/30"
          >
            <Sparkles className="h-5 w-5" />
          </motion.div>
          <div className="leading-tight">
            <span className="font-display block text-base font-bold tracking-tight text-white sm:text-lg">
              Yahya’s Journey
            </span>
            <span className="hidden text-[11px] font-medium text-cyan-300/85 sm:block">
              Vibe-Coding • Cloud Shell + AntiGravity
            </span>
          </div>
        </a>

        {/* Quick Section Links (visible on iPad landscape & desktop) */}
        <div className="hidden items-center gap-1 lg:flex">
          {[
            { href: "#steps", label: t.nav.steps },
            { href: "#simulator", label: t.nav.simulator },
            { href: "#opportunities", label: t.nav.opportunities },
            { href: "#mixer", label: t.nav.prompts },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/8 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Controls: Language Switcher + Cloud Shell Shortcut */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Interactive Bilingual Pill Switcher (English ⇄ Svenska) */}
          <div
            role="group"
            aria-label="Select Language / Välj språk"
            className="relative flex items-center rounded-xl border border-white/15 bg-slate-950/75 p-1"
          >
            <Globe className="ml-2 mr-1 hidden h-4 w-4 text-slate-400 sm:block" />
            {(
              [
                { code: "en", flag: "🇬🇧", label: "English", short: "EN" },
                { code: "sv", flag: "🇸🇪", label: "Svenska", short: "SV" },
              ] as const
            ).map((option) => {
              const active = lang === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onChangeLang(option.code)}
                  className={`relative z-10 flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
                    active ? "text-white" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeLangPill"
                      transition={{ type: "spring", stiffness: 420, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 shadow-md shadow-indigo-500/35"
                    />
                  )}
                  <span aria-hidden="true">{option.flag}</span>
                  <span className="hidden sm:inline">{option.label}</span>
                  <span className="sm:hidden">{option.short}</span>
                </button>
              );
            })}
          </div>

          {/* Direct Cloud Shell Button */}
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            href={CLOUD_SHELL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[42px] items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25 sm:inline-flex sm:text-sm"
          >
            <span>{t.nav.openCloudShell}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </motion.a>
        </div>
      </motion.nav>
    </header>
  );
}
