"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Sparkles, ArrowRight } from "lucide-react";
import { HyperMotionBackground } from "@/components/HyperMotionBackground";

const copy = {
  en: {
    title: "Yahya’s Journey",
    subtitle: "Enter the secret code to begin your adventure ✨",
    placeholder: "Password",
    button: "Unlock",
    error: "Oops! That code isn’t right — try again 😊",
    toggle: "🇸🇪 Svenska",
  },
  sv: {
    title: "Yahya’s Journey",
    subtitle: "Skriv in den hemliga koden för att starta ditt äventyr ✨",
    placeholder: "Lösenord",
    button: "Lås upp",
    error: "Hoppsan! Koden stämmer inte — försök igen 😊",
    toggle: "🇬🇧 English",
  },
};

export default function UnlockPage() {
  const [lang, setLang] = useState<"en" | "sv">("en");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const t = copy[lang];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        window.location.href = "/";
        return;
      }
      setError(true);
    } catch {
      setError(true);
    }
    setLoading(false);
  };

  return (
    <div className="relative flex min-h-dvh items-center justify-center px-4">
      <HyperMotionBackground />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="safari-glass-strong relative z-10 w-full max-w-md rounded-3xl border border-white/14 p-8 text-center shadow-2xl"
      >
        <button
          type="button"
          onClick={() => setLang(lang === "en" ? "sv" : "en")}
          className="absolute top-4 right-4 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-200"
        >
          {t.toggle}
        </button>

        <motion.div
          animate={{ rotate: [0, -8, 8, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-white shadow-lg shadow-indigo-500/30"
        >
          <Lock className="h-7 w-7" />
        </motion.div>

        <h1 className="font-display mt-5 bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-4xl font-extrabold text-transparent">
          {t.title}
        </h1>
        <p className="mt-2 text-sm text-slate-300">{t.subtitle}</p>

        <motion.form
          onSubmit={submit}
          animate={error ? { x: [0, -10, 10, -6, 6, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="mt-6 space-y-3"
        >
          <input
            type="password"
            inputMode="numeric"
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t.placeholder}
            className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-4 py-3.5 text-center text-lg tracking-[0.3em] text-white outline-none focus:border-cyan-400/60"
          />
          <motion.button
            whileTap={{ scale: 0.96 }}
            disabled={loading || !password}
            className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 font-extrabold text-white shadow-lg disabled:opacity-60"
          >
            <Sparkles className="h-4 w-4" />
            {t.button}
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </motion.form>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 text-sm font-semibold text-rose-300"
            >
              {t.error}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
