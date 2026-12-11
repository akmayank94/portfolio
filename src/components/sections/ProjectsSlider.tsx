"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/projects";
import { ProjectModal } from "./ProjectModal";

export function ProjectsSlider() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [videoFailed, setVideoFailed] = useState<Record<string, boolean>>({});

  const total = PROJECTS.length;
  const current = PROJECTS[active];

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  return (
    <section id="projects" className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono-hud text-xs uppercase tracking-[0.25em]" style={{ color: "var(--accent)" }}>
              02 / Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mt-2">
              Featured Projects
            </h2>
          </div>
          <p className="font-mono-hud text-xs uppercase tracking-widest" style={{ color: "var(--muted)" }}>
            Slide or tap any card to open case study
          </p>
        </div>

        {/* Depth Card Stage */}
        <div className="relative flex items-center justify-center min-h-[400px] sm:min-h-[460px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 70, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -70, scale: 0.94 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) next();
                if (info.offset.x > 50) prev();
              }}
              onClick={() => setSelected(current)}
              className="w-full max-w-5xl cursor-pointer group rounded-3xl border overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-all hover:shadow-2xl"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                boxShadow: "0 20px 60px -20px var(--accent-glow)",
              }}
            >
              {/* Left Side: Auto-Looped Project Video + Floating Glass Title Pill */}
              <div
                className="md:col-span-7 relative min-h-[260px] sm:min-h-[380px] overflow-hidden flex flex-col justify-between p-5 sm:p-6"
                style={{
                  background: `radial-gradient(circle at 25% 25%, ${current.accent}2E, transparent 65%), var(--bg)`,
                }}
              >
                {/* Auto-playing, muted, looped, non-interactive video */}
                {!videoFailed[current.id] && (
                  <video
                    key={current.video}
                    src={current.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    onError={() =>
                      setVideoFailed((prevMap) => ({ ...prevMap, [current.id]: true }))
                    }
                    className="pointer-events-none absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                )}

                {/* Subtle bottom gradient so floating title pill stays crisp */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30" />

                {/* Top-Left Index Pill */}
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className="px-3 py-1 rounded-full font-mono-hud text-[10px] uppercase tracking-widest border backdrop-blur-md"
                    style={{
                      borderColor: "rgba(255,255,255,0.16)",
                      backgroundColor: "rgba(9,9,11,0.65)",
                      color: "#F4F4F5",
                    }}
                  >
                    {current.index} / 0{total} · {current.period}
                  </span>
                </div>

                {/* Floating Rounded Glass Heading Pill over the Video */}
                <div
                  className="relative z-10 mt-auto self-start max-w-full rounded-2xl border px-4 py-3 sm:px-5 sm:py-3.5 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5"
                  style={{
                    borderColor: "rgba(245, 196, 81, 0.35)",
                    backgroundColor: "rgba(9, 9, 11, 0.72)",
                    boxShadow: "0 10px 30px -10px rgba(0,0,0,0.7)",
                  }}
                >
                  <p className="font-mono-hud text-[10px] uppercase tracking-[0.22em]" style={{ color: "#F5C451" }}>
                    {current.category}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mt-0.5">
                    {current.title}
                  </h3>
                  <p className="text-xs text-zinc-300 mt-0.5">{current.subtitle}</p>
                </div>
              </div>

              {/* Right Side: Summary, KPIs, Tech Stack & CTA */}
              <div
                className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="space-y-5">
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {current.summary}
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                    {current.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-display text-2xl sm:text-3xl font-bold" style={{ color: "var(--accent)" }}>
                          {m.value}
                        </p>
                        <p className="font-mono-hud text-[10px] uppercase tracking-wider mt-1" style={{ color: "var(--muted)" }}>
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {current.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md font-mono-hud text-[10px] border"
                        style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 flex items-center justify-between">
                  <span
                    className="font-mono-hud text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 group-hover:translate-x-1 transition-transform"
                    style={{ color: "var(--accent)" }}
                  >
                    Open Case Study <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom HUD Controls & Tick Scrubber */}
        <div className="max-w-5xl mx-auto mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-hud text-xs tracking-widest" style={{ color: "var(--accent)" }}>
              {current.index} / 0{total}
            </span>
            <div className="flex items-center gap-2">
              {PROJECTS.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setActive(idx)}
                  aria-label={`Go to ${p.title}`}
                  className="h-1.5 rounded-full transition-all cursor-pointer"
                  style={{
                    width: idx === active ? "32px" : "10px",
                    backgroundColor: idx === active ? "var(--accent)" : "var(--border)",
                  }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous project"
              className="p-3 rounded-xl border cursor-pointer transition-transform hover:scale-105"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next project"
              className="p-3 rounded-xl border cursor-pointer transition-transform hover:scale-105"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
        onPrev={() => {
          const prevIdx = (active - 1 + total) % total;
          setActive(prevIdx);
          setSelected(PROJECTS[prevIdx]);
        }}
        onNext={() => {
          const nextIdx = (active + 1) % total;
          setActive(nextIdx);
          setSelected(PROJECTS[nextIdx]);
        }}
      />
    </section>
  );
}