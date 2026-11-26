"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Sparkles, Wand2, Infinity as InfinityIcon } from "lucide-react";
import { TranslationContent } from "@/lib/translations";
import { copyToClipboard } from "@/lib/copyToClipboard";

interface OpportunitiesShowcaseProps {
  t: TranslationContent;
}

export function OpportunitiesShowcase({ t }: OpportunitiesShowcaseProps) {
  const opp = t.opportunitiesSection;
  const mixer = t.promptMixer;

  const [copiedCardId, setCopiedCardId] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState(0);
  const [selectedVibe, setSelectedVibe] = useState(0);
  const [selectedExtra, setSelectedExtra] = useState(0);
  const [copiedCustom, setCopiedCustom] = useState(false);

  const handleCopyCardPrompt = async (id: string, prompt: string) => {
    const ok = await copyToClipboard(prompt);
    if (ok) {
      setCopiedCardId(id);
      window.setTimeout(() => {
        setCopiedCardId((curr) => (curr === id ? null : curr));
      }, 2200);
    }
  };

  const composedPrompt = mixer.composePrompt(
    mixer.types[selectedType]?.promptPart || mixer.types[0].promptPart,
    mixer.vibes[selectedVibe]?.promptPart || mixer.vibes[0].promptPart,
    mixer.extras[selectedExtra]?.promptPart || mixer.extras[0].promptPart
  );

  const handleCopyComposed = async () => {
    const ok = await copyToClipboard(composedPrompt);
    if (ok) {
      setCopiedCustom(true);
      window.setTimeout(() => setCopiedCustom(false), 2400);
    }
  };

  return (
    <>
      {/* COUNTLESS OPPORTUNITIES SECTION */}
      <section
        id="opportunities"
        className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/35 bg-fuchsia-500/12 px-4 py-1.5 text-xs font-bold tracking-widest text-fuchsia-200 uppercase">
            <InfinityIcon className="h-4 w-4" />
            {opp.eyebrow}
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {opp.heading}
          </h2>

          {/* Highlighted Countless Opportunities Callout Banner */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="mt-6 rounded-2xl border border-indigo-400/35 bg-gradient-to-r from-indigo-500/20 via-fuchsia-500/20 to-cyan-500/20 p-4 text-base font-semibold leading-relaxed text-indigo-100 shadow-lg sm:p-5 sm:text-lg"
          >
            {opp.countlessCallout}
          </motion.div>

          <p className="mt-4 text-sm text-slate-300 sm:text-base">{opp.subheading}</p>
        </div>

        {/* 6 Hyper-Motion Opportunity Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {opp.cards.map((card, index) => {
            const isCopied = copiedCardId === card.id;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 24,
                  delay: index * 0.06,
                }}
                whileHover={{ y: -6, scale: 1.015 }}
                className={`safari-glass flex flex-col justify-between rounded-3xl border ${card.accentBorder} bg-gradient-to-br ${card.gradient} p-6 shadow-xl`}
              >
                <div>
                  <motion.div
                    whileHover={{ rotate: [0, -10, 12, 0], scale: 1.15 }}
                    className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-slate-950/60 text-3xl shadow-inner"
                  >
                    {card.emoji}
                  </motion.div>

                  <h3 className="font-display mt-4 text-xl font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200/90">
                    {card.subtitle}
                  </p>
                </div>

                <div className="mt-6 rounded-2xl border border-white/12 bg-slate-950/75 p-3.5">
                  <div className="text-[11px] font-bold tracking-wider text-cyan-300 uppercase">
                    {opp.tryPromptLabel}
                  </div>
                  <p className="mt-1.5 text-xs italic leading-relaxed text-slate-200">
                    “{card.examplePrompt}”
                  </p>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleCopyCardPrompt(card.id, card.examplePrompt)}
                    className={`mt-3 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition ${
                      isCopied
                        ? "bg-emerald-400 text-slate-950"
                        : "border border-white/15 bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4 stroke-[2.5]" />
                        <span>{t.stepsSection.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{opp.copyPromptBtn}</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE VIBE-PROMPT MIXER */}
      <section
        id="mixer"
        className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-20"
      >
        <div className="safari-glass-strong overflow-hidden rounded-[2rem] border border-indigo-400/30 p-6 shadow-2xl sm:p-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-3.5 py-1 text-xs font-bold tracking-widest text-indigo-200 uppercase">
              <Wand2 className="h-3.5 w-3.5" />
              {mixer.eyebrow}
            </span>
            <h2 className="font-display mt-3 text-2xl font-extrabold text-white sm:text-4xl">
              {mixer.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              {mixer.subheading}
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {/* Row 1: Project Type */}
            <div>
              <div className="mb-2.5 text-xs font-bold tracking-wider text-cyan-300 uppercase">
                {mixer.step1Label}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {mixer.types.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedType(idx)}
                    className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      selectedType === idx
                        ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/30"
                        : "border border-white/12 bg-slate-900/80 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Row 2: Visual Vibe */}
            <div>
              <div className="mb-2.5 text-xs font-bold tracking-wider text-violet-300 uppercase">
                {mixer.step2Label}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {mixer.vibes.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedVibe(idx)}
                    className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      selectedVibe === idx
                        ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30"
                        : "border border-white/12 bg-slate-900/80 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Row 3: Extra Magic */}
            <div>
              <div className="mb-2.5 text-xs font-bold tracking-wider text-emerald-300 uppercase">
                {mixer.step3Label}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {mixer.extras.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedExtra(idx)}
                    className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      selectedExtra === idx
                        ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/25"
                        : "border border-white/12 bg-slate-900/80 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Generated Prompt Output Box */}
          <div className="mt-8 rounded-2xl border border-cyan-400/30 bg-slate-950/90 p-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-cyan-300 uppercase">
              <Sparkles className="h-4 w-4" />
              {mixer.resultLabel}
            </div>
            <motion.p
              key={composedPrompt}
              initial={{ opacity: 0.5, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2.5 text-base font-medium leading-relaxed text-white sm:text-lg"
            >
              “{composedPrompt}”
            </motion.p>

            <div className="mt-4 flex justify-end">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCopyComposed}
                className={`flex min-h-[48px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-extrabold transition ${
                  copiedCustom
                    ? "bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-400/30"
                    : "bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/30 hover:brightness-110"
                }`}
              >
                {copiedCustom ? (
                  <>
                    <Check className="h-4 w-4 stroke-[2.75]" />
                    <span>{t.stepsSection.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{mixer.copyGeneratedBtn}</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
