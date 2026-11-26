"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  RotateCcw,
  Sparkles,
  Terminal,
  Globe,
  CheckCircle2,
  Star,
  Volume2,
  Zap,
} from "lucide-react";
import { LAUNCH_AGY_CMD, TranslationContent } from "@/lib/translations";

interface InteractiveTerminalDemoProps {
  t: TranslationContent;
}

interface StarTarget {
  id: number;
  x: number;
  y: number;
  color: string;
}

const INITIAL_STARS: StarTarget[] = [
  { id: 1, x: 22, y: 32, color: "#38bdf8" },
  { id: 2, x: 68, y: 26, color: "#c084fc" },
  { id: 3, x: 46, y: 64, color: "#fbbf24" },
  { id: 4, x: 78, y: 68, color: "#34d399" },
];

const WEBSITE_THEMES = [
  {
    name: "Cosmic Indigo",
    cardBg: "from-indigo-600/40 via-violet-600/30 to-cyan-500/35",
    badge: "bg-cyan-400/20 text-cyan-200 border-cyan-400/40",
    orb: "rgba(56, 189, 248, 0.45)",
  },
  {
    name: "Sunset Nova",
    cardBg: "from-rose-500/40 via-amber-500/30 to-fuchsia-600/35",
    badge: "bg-amber-400/20 text-amber-200 border-amber-400/40",
    orb: "rgba(251, 191, 36, 0.45)",
  },
  {
    name: "Aurora Emerald",
    cardBg: "from-emerald-500/40 via-teal-500/30 to-indigo-600/35",
    badge: "bg-emerald-400/20 text-emerald-200 border-emerald-400/40",
    orb: "rgba(52, 211, 153, 0.45)",
  },
];

const SYNTH_PADS = [
  { id: 0, label: "C5 • Nova", freq: 523.25, gradient: "from-cyan-400 to-blue-600" },
  { id: 1, label: "E5 • Orbit", freq: 659.25, gradient: "from-indigo-400 to-violet-600" },
  { id: 2, label: "G5 • Star", freq: 783.99, gradient: "from-fuchsia-400 to-pink-600" },
  { id: 3, label: "A5 • Glow", freq: 880.0, gradient: "from-amber-400 to-orange-600" },
  { id: 4, label: "C6 • Hyper", freq: 1046.5, gradient: "from-emerald-400 to-teal-600" },
  { id: 5, label: "E6 • Spark", freq: 1318.51, gradient: "from-rose-400 to-purple-600" },
];

export function InteractiveTerminalDemo({ t }: InteractiveTerminalDemoProps) {
  const sim = t.simulatorSection;
  const [activeIdx, setActiveIdx] = useState(0);
  const [stepPhase, setStepPhase] = useState<0 | 1 | 2 | 3>(0);
  const [replayKey, setReplayKey] = useState(0);

  // Interactive mini-game state (Scenario 0)
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState<StarTarget[]>(INITIAL_STARS);

  // Interactive website state (Scenario 1)
  const [themeIndex, setThemeIndex] = useState(0);
  const [hyperBoost, setHyperBoost] = useState(false);

  // Interactive synth pad state (Scenario 2)
  const [activePad, setActivePad] = useState<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const scenario = sim.scenarios[activeIdx] || sim.scenarios[0];

  useEffect(() => {
    setStepPhase(0);
    const t1 = window.setTimeout(() => setStepPhase(1), 350);
    const t2 = window.setTimeout(() => setStepPhase(2), 1150);
    const t3 = window.setTimeout(() => setStepPhase(3), 1850);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [activeIdx, replayKey, t.langCode]);

  const playGentleTone = useCallback((freq: number) => {
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + 0.22);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    } catch {
      // Visual shockwave still plays even if audio is muted on device
    }
  }, []);

  const handleCatchStar = (id: number) => {
    setScore((prev) => prev + 10);
    playGentleTone(660 + (score % 5) * 80);
    setStars((prev) =>
      prev.map((star) =>
        star.id === id
          ? {
              ...star,
              x: Math.floor(14 + Math.random() * 72),
              y: Math.floor(18 + Math.random() * 62),
            }
          : star
      )
    );
  };

  const handlePadTap = (padId: number, freq: number) => {
    setActivePad(padId);
    playGentleTone(freq);
    window.setTimeout(() => {
      setActivePad((curr) => (curr === padId ? null : curr));
    }, 320);
  };

  const currentTheme = WEBSITE_THEMES[themeIndex % WEBSITE_THEMES.length];

  return (
    <section id="simulator" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      {/* Section Header */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold tracking-widest text-cyan-300 uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          {sim.eyebrow}
        </span>
        <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          {sim.heading}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
          {sim.subheading}
        </p>
      </div>

      {/* Scenario Selector Pills + Replay */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {sim.scenarios.map((item, index) => {
          const isSelected = index === activeIdx;
          return (
            <motion.button
              key={item.id}
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveIdx(index)}
              className={`relative min-h-[46px] rounded-2xl px-4 py-2.5 text-sm font-bold transition-colors sm:px-5 sm:text-base ${
                isSelected
                  ? "text-white"
                  : "border border-white/12 bg-slate-900/70 text-slate-300 hover:bg-slate-800/80 hover:text-white"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="simulatorScenarioTab"
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 shadow-lg shadow-indigo-500/30"
                />
              )}
              <span className="mr-2">{item.emoji}</span>
              {item.tabLabel}
            </motion.button>
          );
        })}

        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setReplayKey((k) => k + 1)}
          className="flex min-h-[46px] items-center gap-2 rounded-2xl border border-white/15 bg-white/6 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/12"
        >
          <RotateCcw className="h-4 w-4 text-cyan-300" />
          <span>{sim.replayBtn}</span>
        </motion.button>
      </div>

      {/* Split Cloud Shell Mockup: Left = Terminal, Right = Live Interactive Preview */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Terminal Column */}
        <div className="safari-glass-strong flex flex-col overflow-hidden rounded-3xl border border-white/14 shadow-2xl lg:col-span-6">
          {/* Window Chrome */}
          <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/90 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/85" />
              <span className="h-3 w-3 rounded-full bg-amber-400/85" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/85" />
              <span className="ml-2 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                <span className="truncate">{sim.terminalHeader}</span>
              </span>
            </div>
          </div>

          {/* Terminal Chat Stream */}
          <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
            <div className="space-y-4">
              {/* Command Prompt */}
              <div className="font-mono rounded-xl border border-white/8 bg-slate-950/85 px-3.5 py-2.5 text-xs text-slate-300 sm:text-sm">
                <span className="text-emerald-400">yahya@cloudshell</span>
                <span className="text-slate-500">:~$ </span>
                <span className="font-semibold text-cyan-300">{LAUNCH_AGY_CMD}</span>
              </div>

              {/* AI Ready Pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-200">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {sim.aiReadyBadge}
              </div>

              {/* Yahya's Chat Bubble */}
              <AnimatePresence mode="wait">
                {stepPhase >= 1 && (
                  <motion.div
                    key={`yahya-${scenario.id}-${replayKey}-${t.langCode}`}
                    initial={{ opacity: 0, y: 14, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 340, damping: 26 }}
                    className="ml-4 rounded-2xl rounded-tr-sm border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 p-4 text-sm leading-relaxed text-white"
                  >
                    <div className="mb-1 text-xs font-bold tracking-wide text-cyan-300 uppercase">
                      Yahya
                    </div>
                    {scenario.yahyaPrompt}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* AntiGravity AI Reply Bubble */}
              <AnimatePresence mode="wait">
                {stepPhase >= 2 && (
                  <motion.div
                    key={`ai-${scenario.id}-${replayKey}-${t.langCode}`}
                    initial={{ opacity: 0, y: 14, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 340, damping: 26 }}
                    className="mr-4 rounded-2xl rounded-tl-sm border border-violet-400/30 bg-slate-900/90 p-4 text-sm leading-relaxed text-slate-100"
                  >
                    <div className="mb-1 flex items-center gap-1.5 text-xs font-bold tracking-wide text-violet-300 uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      AntiGravity AI
                    </div>
                    {scenario.aiReply}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Created Files Chips */}
            <AnimatePresence>
              {stepPhase >= 3 && (
                <motion.div
                  key={`files-${scenario.id}-${replayKey}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3"
                >
                  {scenario.filesCreated.map((file) => (
                    <span
                      key={file}
                      className="font-mono inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/12 px-2.5 py-1 text-xs font-medium text-emerald-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      {file}
                    </span>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Live Interactive Web Preview Column */}
        <div className="safari-glass-strong flex flex-col overflow-hidden rounded-3xl border border-cyan-400/25 shadow-2xl lg:col-span-6">
          {/* Browser Preview Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/90 px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-200">
              <Globe className="h-4 w-4 text-cyan-400" />
              <span>{sim.previewHeader}</span>
            </div>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
              LIVE :3000
            </span>
          </div>

          {/* Interactive Playground Canvas */}
          <div className="relative flex min-h-[340px] flex-1 flex-col justify-between p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-indigo-300 uppercase">
                {sim.tryItLabel}
              </span>
              <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300">
                {scenario.previewHint}
              </span>
            </div>

            {/* Scenario 0: Playable Cosmic Star Catcher Touch Mini-Game */}
            {scenario.id === "game" && (
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-indigo-400/30 bg-gradient-to-b from-slate-950 via-indigo-950/65 to-slate-950 p-4">
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-white sm:text-base">
                    {scenario.previewTitle}
                  </span>
                  <motion.div
                    key={score}
                    initial={{ scale: 1.3 }}
                    animate={{ scale: 1 }}
                    className="rounded-xl border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-xs font-extrabold text-amber-200 sm:text-sm"
                  >
                    ⭐ {sim.starGameScore}: {score}
                  </motion.div>
                </div>

                <div className="relative mt-2 h-52 w-full">
                  {stars.map((star) => (
                    <motion.button
                      key={star.id}
                      type="button"
                      onClick={() => handleCatchStar(star.id)}
                      animate={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        rotate: [0, 15, -15, 0],
                        scale: [1, 1.12, 1],
                      }}
                      whileTap={{ scale: 1.55 }}
                      transition={{
                        left: { type: "spring", stiffness: 260, damping: 20 },
                        top: { type: "spring", stiffness: 260, damping: 20 },
                        rotate: { duration: 2.6, repeat: Infinity },
                        scale: { duration: 1.8, repeat: Infinity },
                      }}
                      style={{
                        boxShadow: `0 0 24px ${star.color}`,
                      }}
                      aria-label="Catch glowing star"
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex h-13 w-13 items-center justify-center rounded-2xl border border-white/30 bg-white/10 backdrop-blur-md"
                    >
                      <Star
                        className="h-7 w-7 fill-current"
                        style={{ color: star.color }}
                      />
                    </motion.button>
                  ))}
                </div>

                <p className="text-center text-xs font-medium text-slate-300">
                  {sim.starGameInstruction}
                </p>
              </div>
            )}

            {/* Scenario 1: Interactive Futuristic Website Preview */}
            {scenario.id === "website" && (
              <div
                className={`relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br ${currentTheme.cardBg} p-5 transition-all duration-500`}
              >
                <motion.div
                  animate={{
                    scale: hyperBoost ? [1, 1.35, 1] : [1, 1.08, 1],
                    rotate: hyperBoost ? [0, 180, 360] : [0, 20, 0],
                  }}
                  transition={{
                    duration: hyperBoost ? 3 : 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{
                    background: `radial-gradient(circle, ${currentTheme.orb} 0%, transparent 70%)`,
                  }}
                  className="gpu-layer pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full"
                />

                <div className="relative z-10">
                  <span
                    className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${currentTheme.badge}`}
                  >
                    {currentTheme.name}
                  </span>
                  <h4 className="font-display mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                    {sim.websiteGreeting}
                  </h4>
                  <p className="mt-1.5 text-sm text-slate-200">{sim.websiteTagline}</p>
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap gap-3">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      setThemeIndex((i) => i + 1);
                      playGentleTone(587.33);
                    }}
                    className="min-h-[44px] rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg sm:text-sm"
                  >
                    🎨 {sim.websiteThemeBtn}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      setHyperBoost((b) => !b);
                      playGentleTone(880);
                    }}
                    className={`flex min-h-[44px] items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                      hyperBoost
                        ? "border-amber-300 bg-amber-400/25 text-amber-100"
                        : "border-white/25 bg-slate-950/50 text-white"
                    }`}
                  >
                    <Zap className="h-4 w-4" />
                    {sim.websitePulseBtn}
                  </motion.button>
                </div>
              </div>
            )}

            {/* Scenario 2: Interactive 6-Pad Synth & Beat Matrix */}
            {scenario.id === "music" && (
              <div className="relative flex flex-1 flex-col justify-between rounded-2xl border border-fuchsia-400/25 bg-slate-950/85 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-white">
                    {scenario.previewTitle}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-fuchsia-300">
                    <Volume2 className="h-3.5 w-3.5" /> Web Audio Synth
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {SYNTH_PADS.map((pad) => {
                    const isLit = activePad === pad.id;
                    return (
                      <motion.button
                        key={pad.id}
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.91 }}
                        onClick={() => handlePadTap(pad.id, pad.freq)}
                        className={`relative flex min-h-[82px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${pad.gradient} p-3 text-center font-bold text-white shadow-lg transition-all ${
                          isLit ? "ring-4 ring-white brightness-125" : "opacity-90 hover:opacity-100"
                        }`}
                      >
                        {isLit && (
                          <motion.span
                            initial={{ scale: 0.3, opacity: 0.9 }}
                            animate={{ scale: 2.2, opacity: 0 }}
                            transition={{ duration: 0.35 }}
                            className="pointer-events-none absolute inset-0 rounded-full bg-white/50"
                          />
                        )}
                        <span className="text-xs font-extrabold tracking-wide drop-shadow sm:text-sm">
                          {pad.label}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                <p className="mt-3 text-center text-xs text-slate-300">
                  {sim.musicTapHint}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
