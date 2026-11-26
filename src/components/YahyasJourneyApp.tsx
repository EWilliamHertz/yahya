"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDownRight,
  CheckCircle2,
  Circle,
  Code2,
  ExternalLink,
  Heart,
  Info,
  Laptop,
  MessageSquareHeart,
  PartyPopper,
  Rocket,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  CLOUD_SHELL_URL,
  INSTALL_AGY_CMD,
  LAUNCH_AGY_CMD,
  Language,
  PATH_HELPER_CMD,
  translations,
} from "@/lib/translations";
import { HyperMotionBackground } from "@/components/HyperMotionBackground";
import { Navbar } from "@/components/Navbar";
import { CopyCommandCard } from "@/components/CopyCommandCard";
import { InteractiveTerminalDemo } from "@/components/InteractiveTerminalDemo";
import { OpportunitiesShowcase } from "@/components/OpportunitiesShowcase";

export function YahyasJourneyApp() {
  const [lang, setLang] = useState<Language>("en");
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("yahya-journey-lang");
      if (saved === "sv" || saved === "en") {
        setLang(saved);
      }
      const savedSteps = window.localStorage.getItem("yahya-journey-steps");
      if (savedSteps) {
        setCompletedSteps(JSON.parse(savedSteps));
      }
    } catch {
      // Ignore storage errors in private browsing on Safari
    }
  }, []);

  const handleChangeLang = (nextLang: Language) => {
    setLang(nextLang);
    if (typeof document !== "undefined") {
      document.documentElement.lang = nextLang;
    }
    try {
      window.localStorage.setItem("yahya-journey-lang", nextLang);
    } catch {
      // Ignore private browsing storage restriction
    }
  };

  const toggleStepDone = (stepNumber: string) => {
    setCompletedSteps((prev) => {
      const next = { ...prev, [stepNumber]: !prev[stepNumber] };
      try {
        window.localStorage.setItem("yahya-journey-steps", JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const t = translations[lang];
  const completedCount = t.stepsSection.steps.filter(
    (s) => completedSteps[s.number]
  ).length;
  const allStepsDone = completedCount === t.stepsSection.steps.length;

  return (
    <div id="top" className="relative min-h-dvh flex-1">
      {/* Top Scroll Hyper-Motion Progress Ribbon */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0%" }}
        className="gpu-layer fixed top-0 right-0 left-0 z-[60] h-1 bg-gradient-to-r from-indigo-500 via-cyan-400 to-fuchsia-500"
      />

      {/* Ambient GPU Cosmic Aurora Background */}
      <HyperMotionBackground />

      {/* Sticky Glassmorphic Navigation with Bilingual Switcher */}
      <Navbar lang={lang} onChangeLang={handleChangeLang} t={t} />

      {/* Main Content */}
      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
          <div className="mx-auto max-w-4xl text-center">
            {/* Personal Greeting Pill + Instant Quick-Switch Language Chip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="inline-flex flex-wrap items-center justify-center gap-2"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-4 py-1.5 text-xs font-bold tracking-wide text-indigo-200 sm:text-sm">
                <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
                {t.hero.personalBadge}
              </span>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => handleChangeLang(lang === "en" ? "sv" : "en")}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3.5 py-1 text-xs font-bold text-cyan-200 transition hover:bg-cyan-500/25"
              >
                {t.switchHint}
              </motion.button>
            </motion.div>

            {/* Kinetic Hero Headline (Safari-safe wrapper around bg-clip-text) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-copy-${lang}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <h1 className="font-display mt-6 text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl">
                  <span className="bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                    {t.hero.title}
                  </span>
                </h1>

                <p className="font-display mt-4 text-2xl font-bold tracking-tight text-slate-100 sm:text-4xl">
                  <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                    {t.hero.subtitleHighlight}
                  </span>{" "}
                  <span>{t.hero.subtitleRest}</span>
                </p>

                <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-slate-200/95 sm:text-xl">
                  {t.hero.lead}
                </p>

                {/* Countless Opportunities Shimmer Pill */}
                <div className="mx-auto mt-6 inline-block rounded-2xl border border-fuchsia-400/35 bg-gradient-to-r from-indigo-500/20 via-fuchsia-500/20 to-cyan-500/20 px-5 py-3 text-sm font-semibold text-fuchsia-100 shadow-lg sm:text-base">
                  {t.hero.countlessBanner}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Primary & Secondary Hero Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, type: "spring", stiffness: 280, damping: 24 }}
              className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href="#steps"
                className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-7 py-3.5 text-base font-extrabold text-white shadow-[0_12px_35px_rgba(99,102,241,0.45)] sm:w-auto sm:text-lg"
              >
                <Rocket className="h-5 w-5" />
                <span>{t.hero.primaryCta}</span>
                <ArrowDownRight className="h-5 w-5" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={CLOUD_SHELL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="safari-glass flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl border border-white/20 px-7 py-3.5 text-base font-bold text-white transition hover:border-cyan-400/50 hover:bg-white/10 sm:w-auto sm:text-lg"
              >
                <Terminal className="h-5 w-5 text-cyan-300" />
                <span>{t.hero.secondaryCta}</span>
                <ExternalLink className="h-4 w-4 text-slate-300" />
              </motion.a>
            </motion.div>
          </div>

          {/* Warm "What is Vibe-Coding?" Card + 3 Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="safari-glass mt-14 rounded-3xl border border-white/12 p-6 shadow-2xl sm:p-9"
          >
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                💡 {t.hero.whatIsVibeTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                {t.hero.whatIsVibeBody}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {t.hero.pillars.map((pillar, i) => {
                const icons = [Laptop, MessageSquareHeart, Sparkles];
                const IconComp = icons[i % icons.length];
                return (
                  <motion.div
                    key={pillar.title}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-white/10 bg-slate-950/65 p-5"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/20 text-cyan-300">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-3 text-base font-bold text-white sm:text-lg">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {pillar.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </section>

        {/* THE 4 KIND & SIMPLE STEPS SECTION */}
        <section
          id="steps"
          className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24"
        >
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-500/12 px-4 py-1.5 text-xs font-bold tracking-widest text-indigo-200 uppercase">
              <Code2 className="h-4 w-4" />
              {t.stepsSection.eyebrow}
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {t.stepsSection.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {t.stepsSection.subheading}
            </p>
          </div>

          {/* Interactive Quest Progress Bar */}
          <div className="safari-glass mt-8 flex flex-col gap-3 rounded-2xl border border-white/12 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-white">
                {t.stepsSection.progressLabel}:
              </span>
              <span className="rounded-lg bg-indigo-500/25 px-2.5 py-0.5 text-xs font-extrabold text-cyan-200">
                {completedCount} / {t.stepsSection.steps.length}
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-900 sm:max-w-xs">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
                initial={{ width: 0 }}
                animate={{
                  width: `${(completedCount / t.stepsSection.steps.length) * 100}%`,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
              />
            </div>
          </div>

          {/* All Steps Completed Celebration Banner */}
          <AnimatePresence>
            {allStepsDone && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="mt-6 rounded-3xl border border-emerald-400/45 bg-gradient-to-r from-emerald-500/25 via-teal-500/20 to-cyan-500/25 p-6 text-center shadow-xl"
              >
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/25 text-emerald-200">
                  <PartyPopper className="h-6 w-6" />
                </div>
                <h3 className="font-display mt-3 text-xl font-extrabold text-white sm:text-2xl">
                  {t.stepsSection.allDoneTitle}
                </h3>
                <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-emerald-100 sm:text-base">
                  {t.stepsSection.allDoneBody}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Step Cards */}
          <div className="mt-8 space-y-7">
            {t.stepsSection.steps.map((step, idx) => {
              const isDone = Boolean(completedSteps[step.number]);
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    type: "spring",
                    stiffness: 270,
                    damping: 25,
                    delay: idx * 0.05,
                  }}
                  className={`safari-glass-strong relative overflow-hidden rounded-3xl border p-6 transition-colors sm:p-8 ${
                    isDone
                      ? "border-emerald-400/45 shadow-[0_0_35px_rgba(16,185,129,0.12)]"
                      : step.actionType === "launch"
                      ? "border-cyan-400/40 shadow-[0_0_40px_rgba(56,189,248,0.12)]"
                      : "border-white/14"
                  }`}
                >
                  {/* Top Row: Step Badge + Mark Complete Toggle */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-display flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-base font-extrabold text-white shadow-md">
                        {step.number}
                      </span>
                      <span className="rounded-full border border-white/12 bg-white/6 px-3.5 py-1 text-xs font-bold text-cyan-200 sm:text-sm">
                        {step.badge}
                      </span>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.93 }}
                      onClick={() => toggleStepDone(step.number)}
                      className={`flex min-h-[42px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                        isDone
                          ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                          : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/12 hover:text-white"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Circle className="h-4 w-4 text-slate-400" />
                      )}
                      <span>
                        {isDone ? t.stepsSection.completed : t.stepsSection.markDone}
                      </span>
                    </motion.button>
                  </div>

                  {/* Step Title & Kind Narrative */}
                  <div className="mt-5">
                    <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-indigo-300 sm:text-base">
                      {step.kindIntro}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                      {step.description}
                    </p>
                  </div>

                  {/* Step-Specific Interactive Action Block */}
                  <div className="mt-6">
                    {step.actionType === "link" && (
                      <div className="space-y-4">
                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          href={CLOUD_SHELL_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-500 px-6 py-3.5 text-base font-extrabold text-white shadow-lg shadow-cyan-500/25 sm:w-auto"
                        >
                          <ExternalLink className="h-5 w-5" />
                          <span>{t.stepsSection.openCloudShellBtn}</span>
                        </motion.a>

                        {/* Friendly Visual Map of Cloud Shell Split View */}
                        <div className="grid grid-cols-1 gap-2.5 rounded-2xl border border-white/10 bg-slate-950/80 p-4 sm:grid-cols-2">
                          <div className="flex items-center gap-3 rounded-xl border border-indigo-400/20 bg-indigo-500/10 p-3 text-xs font-medium text-indigo-100 sm:text-sm">
                            <Code2 className="h-5 w-5 shrink-0 text-indigo-300" />
                            <span>{t.stepsSection.cloudShellVisualIde}</span>
                          </div>
                          <div className="flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-100 sm:text-sm">
                            <Terminal className="h-5 w-5 shrink-0 text-emerald-300" />
                            <span>{t.stepsSection.cloudShellVisualTerminal}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {step.actionType === "install" && (
                      <div className="space-y-4">
                        <CopyCommandCard
                          command={INSTALL_AGY_CMD}
                          copyLabel={t.stepsSection.copyBtn}
                          copiedLabel={t.stepsSection.copiedBtn}
                        />
                        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-3.5">
                          <p className="mb-2.5 text-xs font-medium text-slate-300">
                            {t.stepsSection.pathFallbackLabel}
                          </p>
                          <CopyCommandCard
                            command={PATH_HELPER_CMD}
                            copyLabel={t.stepsSection.copyBtn}
                            copiedLabel={t.stepsSection.copiedBtn}
                            compact
                          />
                        </div>
                      </div>
                    )}

                    {step.actionType === "launch" && (
                      <CopyCommandCard
                        command={LAUNCH_AGY_CMD}
                        copyLabel={t.stepsSection.copyBtn}
                        copiedLabel={t.stepsSection.copiedBtn}
                        featured
                      />
                    )}

                    {step.actionType === "chat" && (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <a
                          href="#simulator"
                          className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-cyan-400/35 bg-cyan-500/15 px-5 py-3 text-sm font-bold text-cyan-100 transition hover:bg-cyan-500/25"
                        >
                          <Sparkles className="h-4 w-4" />
                          <span>{t.nav.simulator}</span>
                        </a>
                        <a
                          href="#mixer"
                          className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-fuchsia-400/35 bg-fuchsia-500/15 px-5 py-3 text-sm font-bold text-fuchsia-100 transition hover:bg-fuchsia-500/25"
                        >
                          <MessageSquareHeart className="h-4 w-4" />
                          <span>{t.nav.prompts}</span>
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Gentle Reassuring Tip Box */}
                  <div className="mt-5 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                    <div className="text-xs leading-relaxed sm:text-sm">
                      <span className="font-bold text-white">{step.tipTitle} </span>
                      <span className="text-slate-300">{step.tipBody}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* INTERACTIVE LIVE CLOUD SHELL + ANTIGRAVITY SIMULATOR */}
        <InteractiveTerminalDemo t={t} />

        {/* COUNTLESS OPPORTUNITIES + CUSTOM PROMPT MIXER */}
        <OpportunitiesShowcase t={t} />
      </main>

      {/* UPLIFTING FOOTER */}
      <footer className="relative z-10 mt-12 border-t border-white/10 bg-slate-950/75 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              {t.footer.heading}
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t.footer.message}
            </p>
            <p className="mx-auto max-w-2xl text-sm font-medium text-cyan-200/90 sm:text-base">
              {t.footer.reassurance}
            </p>

            <div className="pt-3">
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href={CLOUD_SHELL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-8 py-4 text-base font-extrabold text-white shadow-[0_12px_35px_rgba(99,102,241,0.4)]"
              >
                <Rocket className="h-5 w-5" />
                <span>{t.footer.launchBtn}</span>
                <ExternalLink className="h-4 w-4" />
              </motion.a>
            </div>

            <p className="pt-8 text-xs text-slate-400">{t.footer.madeWithLove}</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
