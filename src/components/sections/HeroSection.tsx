"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Sparkles, Command, Cpu, BrainCircuit, BarChart3, Rocket } from "lucide-react";
import { InteractiveCharacter } from "@/components/three/InteractiveCharacter";

const HeroNodeMesh = dynamic(
  () => import("@/components/three/HeroNodeMesh").then((m) => m.HeroNodeMesh),
  { ssr: false }
);

const MINI_METRICS = [
  { label: "Data Scale", value: "47.5M+", sub: "Rows processed", pct: 95, color: "var(--accent)" },
  { label: "Live Apps", value: "3 Live", sub: "Deployed systems", pct: 92, color: "var(--accent-emerald)" },
  { label: "Competitions", value: "2× Ranked", sub: "National & SIH", pct: 88, color: "var(--accent-cyan)" },
  { label: "Approach", value: "End-to-End", sub: "ML · BI · AI Apps", pct: 96, color: "var(--accent)" },
];

const CAPABILITIES = [
  {
    icon: BrainCircuit,
    title: "Build Smart AI & ML Models",
    desc: "Turning complex patterns—images, text, and network traffic—into fast, reliable predictions.",
    accent: "var(--accent)",
  },
  {
    icon: BarChart3,
    title: "Turn Data Into Clear Decisions",
    desc: "Using SQL, Python, and interactive Power BI dashboards to uncover clear business insights.",
    accent: "var(--accent-cyan)",
  },
  {
    icon: Rocket,
    title: "Ship Complete Working Products",
    desc: "Taking ideas out of notebooks and deploying clean, fast web apps and AI copilots anyone can use.",
    accent: "var(--accent-emerald)",
  },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Smooth scroll parallax offsets
  const meshY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const meshScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 px-4 sm:px-8 overflow-hidden"
    >
      {/* Dual Ambient Parallax Glows (Warm Gold + Electric Cyan) */}
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute top-16 -left-24 w-96 h-96 rounded-full blur-3xl opacity-70"
          style={{ background: "var(--accent-glow)" }}
        />
        <div
          className="absolute bottom-20 -right-24 w-96 h-96 rounded-full blur-3xl opacity-80"
          style={{ background: "var(--accent-cyan-glow)" }}
        />
      </motion.div>

      {/* Center-Background 3D Gold Node-Mesh with Scroll Parallax */}
      <motion.div
        style={{ y: meshY, scale: meshScale }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-50 lg:opacity-70"
      >
        <div className="w-[340px] sm:w-[480px] lg:w-[560px]">
          <HeroNodeMesh />
        </div>
      </motion.div>

      {/* Main VaultVerse-Inspired Bento Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col justify-between gap-6"
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border font-mono-hud text-[11px] uppercase tracking-widest"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: "var(--accent-emerald)" }}
                />
                Delhi, IN · Open to Data Science, Analytics & AI Roles
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06]">
              Turning raw data into{" "}
              <span style={{ color: "var(--accent)" }}>smart, real-world</span>{" "}
              <span style={{ color: "var(--accent-cyan)" }}>products.</span>
            </h1>

            <p className="text-sm sm:text-base max-w-xl leading-relaxed" style={{ color: "var(--muted)" }}>
              Hey, I&apos;m Mayank — a Computer Science grad student from Delhi who loves building intelligent
              systems. From spotting cyberattacks and deepfakes to crafting interactive dashboards and AI tools, I turn
              messy data into clear, working products.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono-hud text-xs uppercase tracking-wider font-semibold transition-transform hover:scale-[1.03]"
                style={{ backgroundColor: "var(--accent)", color: "#09090B" }}
              >
                See My Work <ArrowDownRight size={16} />
              </a>
              <a
                href="#ai-bento"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border font-mono-hud text-xs uppercase tracking-wider transition-all hover:scale-[1.02]"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              >
                <Sparkles size={15} style={{ color: "var(--accent-cyan)" }} />
                Ask My AI
              </a>
            </div>
          </div>

          {/* 2x2 Broad & Easy-to-Read Metric Cards */}
          <div className="grid grid-cols-2 gap-3.5 pt-2">
            {MINI_METRICS.map((m) => (
              <div key={m.label} className="glass-panel rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-hud text-[10px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                    {m.label}
                  </span>
                  <span className="font-mono-hud text-[10px]" style={{ color: m.color }}>
                    {m.sub}
                  </span>
                </div>
                <p className="font-display text-2xl sm:text-3xl font-bold">{m.value}</p>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "var(--border)" }}>
                  <div className="h-full rounded-full" style={{ width: `${m.pct}%`, backgroundColor: m.color }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT COLUMN: VaultVerse Right Bento Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="lg:col-span-5 glass-panel rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4"
        >
          <div className="grid grid-cols-2 gap-3.5">
            <InteractiveCharacter />

            <div
              className="rounded-2xl border p-4 flex flex-col items-center justify-between text-center"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
            >
              <span className="font-mono-hud text-[10px] uppercase tracking-widest" style={{ color: "var(--muted)" }}>
                Shipped Live
              </span>
              <div className="relative w-24 h-24 flex items-center justify-center my-1">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border)" strokeWidth="7" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="var(--accent-emerald)"
                    strokeWidth="7"
                    strokeDasharray="251"
                    strokeDashoffset="20"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute">
                  <p className="font-display text-xl font-bold">3 / 3</p>
                  <p className="font-mono-hud text-[9px] uppercase" style={{ color: "var(--muted)" }}>
                    Live Apps
                  </p>
                </div>
              </div>
              <span className="font-mono-hud text-[10px]" style={{ color: "var(--accent-emerald)" }}>
                Vercel · HF Spaces
              </span>
            </div>
          </div>

          <a
            href="#ai-bento"
            className="rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 transition-transform hover:scale-[1.015]"
            style={{ backgroundColor: "var(--accent)", color: "#09090B" }}
          >
            <div className="space-y-1">
              <p className="font-mono-hud text-[10px] uppercase tracking-widest font-bold opacity-80">
                Interactive Copilot
              </p>
              <p className="font-display text-lg sm:text-xl font-bold leading-tight">
                Ask My AI Anything About Me
              </p>
              <p className="text-xs opacity-80">Get instant tables, skills & project summaries</p>
            </div>
            <div className="p-3 rounded-xl bg-black/15 shrink-0">
              <Cpu size={22} />
            </div>
          </a>

          <div
            className="rounded-2xl border p-4 flex items-center justify-between"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
          >
            <div>
              <p className="font-display text-sm font-bold">Quick Command Menu</p>
              <p className="text-xs" style={{ color: "var(--muted)" }}>
                Jump anywhere or copy email fast
              </p>
            </div>
            <kbd
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-mono-hud text-[11px]"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)", color: "var(--accent-cyan)" }}
            >
              <Command size={12} /> Ctrl + K
            </kbd>
          </div>
        </motion.div>
      </div>

      {/* NEW: "What I Can Do" 3-Card Strip */}
      <div className="relative z-10 max-w-7xl mx-auto w-full mt-12">
        <p className="font-mono-hud text-[11px] uppercase tracking-[0.25em] mb-4" style={{ color: "var(--muted)" }}>
          What I Can Do For Your Team
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div key={cap.title} className="glass-panel rounded-2xl p-5 space-y-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center border"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                >
                  <Icon size={20} style={{ color: cap.accent }} />
                </div>
                <h3 className="font-display text-lg font-bold">{cap.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {cap.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}