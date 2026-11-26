"use client";

import { motion } from "framer-motion";

const STARS = [
  { top: "8%", left: "12%", size: 3, delay: 0, duration: 3.8 },
  { top: "14%", left: "78%", size: 4, delay: 0.7, duration: 4.4 },
  { top: "24%", left: "42%", size: 2.5, delay: 1.3, duration: 3.4 },
  { top: "32%", left: "88%", size: 3.5, delay: 0.3, duration: 5.0 },
  { top: "46%", left: "18%", size: 3, delay: 1.9, duration: 4.1 },
  { top: "58%", left: "68%", size: 2.5, delay: 0.9, duration: 3.6 },
  { top: "71%", left: "8%", size: 4, delay: 1.5, duration: 4.8 },
  { top: "82%", left: "84%", size: 3, delay: 0.4, duration: 4.2 },
  { top: "19%", left: "26%", size: 2, delay: 2.1, duration: 3.9 },
  { top: "64%", left: "49%", size: 3, delay: 1.1, duration: 4.6 },
];

export function HyperMotionBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle grid overlay */}
      <div className="cosmic-grid absolute inset-0" />

      {/* Primary Indigo / Violet Orbital Aurora (GPU radial-gradient — zero expensive dynamic CSS blur) */}
      <motion.div
        className="gpu-layer absolute -top-44 -left-36 h-[640px] w-[640px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.34) 0%, rgba(139,92,246,0.16) 42%, rgba(5,8,22,0) 72%)",
        }}
        animate={{
          x: [0, 90, -30, 0],
          y: [0, 60, 110, 0],
          scale: [1, 1.14, 0.94, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary Cyan / Sky Orbital Aurora */}
      <motion.div
        className="gpu-layer absolute top-[12%] -right-40 h-[620px] w-[620px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.26) 0%, rgba(56,189,248,0.13) 44%, rgba(5,8,22,0) 72%)",
        }}
        animate={{
          x: [0, -100, 35, 0],
          y: [0, 95, -45, 0],
          scale: [1, 0.92, 1.16, 1],
        }}
        transition={{
          duration: 21,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Warm Fuchsia / Rose Lower Glow */}
      <motion.div
        className="gpu-layer absolute -bottom-52 left-[22%] h-[680px] w-[680px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217,70,239,0.22) 0%, rgba(99,102,241,0.11) 46%, rgba(5,8,22,0) 74%)",
        }}
        animate={{
          x: [0, 75, -65, 0],
          y: [0, -70, 25, 0],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Kinetic Diagonal Shooting Comet Beam */}
      <motion.div
        className="gpu-layer absolute top-24 -left-64 h-[2px] w-72 rounded-full"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(103,232,249,0.85) 75%, rgba(255,255,255,1) 100%)",
          rotate: "22deg",
        }}
        animate={{
          x: ["-10vw", "130vw"],
          y: ["0vh", "52vh"],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          repeatDelay: 6.5,
          ease: "easeInOut",
        }}
      />

      {/* Twinkling Cosmic Stardust */}
      {STARS.map((star, idx) => (
        <motion.span
          key={idx}
          className="gpu-layer absolute rounded-full bg-white"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            boxShadow: "0 0 10px rgba(165, 243, 252, 0.8)",
          }}
          animate={{
            opacity: [0.2, 0.95, 0.2],
            scale: [0.85, 1.35, 0.85],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
