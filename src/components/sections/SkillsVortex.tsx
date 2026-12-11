"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SKILLS, SkillItem } from "@/data/skills";

const SpiralCanvas = dynamic(
  () => import("@/components/three/SpiralCanvas").then((m) => m.SpiralCanvas),
  { ssr: false }
);

export function SkillsVortex() {
  const [active, setActive] = useState(0);
  const [inspecting, setInspecting] = useState<SkillItem | null>(null);

  const total = SKILLS.length;
  const current = SKILLS[active];

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  const handleCardSelect = (index: number) => {
    if (index === active) {
      setInspecting(SKILLS[index]);
    } else {
      setActive(index);
    }
  };

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 px-4 sm:px-8 border-t overflow-hidden"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-mono-hud text-xs uppercase tracking-[0.25em]" style={{ color: "var(--accent)" }}>
              03 / Technical Arsenal
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mt-2">
              Skills Spiral
            </h2>
          </div>
          <p className="font-mono-hud text-xs uppercase tracking-widest" style={{ color: "var(--muted)" }}>
            Click any card to focus · click active card for tools
          </p>
        </div>

        {/* 3D Spiral Vortex */}
        <SpiralCanvas skills={SKILLS} activeIndex={active} onSelect={handleCardSelect} />

        {/* Bottom HUD (Video 2 inspired) */}
        <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-3">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: current.color }}
              />
              <span className="font-mono-hud text-xs tracking-widest" style={{ color: "var(--muted)" }}>
                {current.index} / 0{total}
              </span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base" style={{ color: "var(--muted)" }}>
              {current.tagline}
            </p>
          </div>

          {/* Tick-Bar Scrubber + Controls */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex items-center gap-1.5">
              {SKILLS.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setActive(idx)}
                  aria-label={`Select ${s.title}`}
                  className="transition-all rounded-full cursor-pointer"
                  style={{
                    width: "4px",
                    height: idx === active ? "26px" : "12px",
                    backgroundColor: idx === active ? "var(--accent)" : "var(--border)",
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                aria-label="Previous skill"
                className="p-3 rounded-xl border cursor-pointer hover:opacity-80"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => setInspecting(current)}
                className="px-4 py-3 rounded-xl font-mono-hud text-xs uppercase tracking-wider font-semibold cursor-pointer"
                style={{ backgroundColor: "var(--accent)", color: "#09090B" }}
              >
                View Tools
              </button>
              <button
                onClick={next}
                aria-label="Next skill"
                className="p-3 rounded-xl border cursor-pointer hover:opacity-80"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Skill Details Popup */}
      <AnimatePresence>
        {inspecting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspecting(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border p-6 sm:p-8 space-y-5"
              style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
            >
              <button
                onClick={() => setInspecting(null)}
                aria-label="Close skill popup"
                className="absolute top-5 right-5 p-2 rounded-full border cursor-pointer"
                style={{ borderColor: "var(--border)" }}
              >
                <X size={16} />
              </button>

              <div>
                <p className="font-mono-hud text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  Skill {inspecting.index} / 0{total}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1">{inspecting.title}</h3>
                <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>{inspecting.tagline}</p>
              </div>

              <div>
                <p className="font-mono-hud text-[11px] uppercase tracking-widest mb-2.5" style={{ color: "var(--muted)" }}>
                  Tools & Libraries
                </p>
                <div className="flex flex-wrap gap-2">
                  {inspecting.tools.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 rounded-lg font-mono-hud text-xs border"
                      style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono-hud text-[11px] uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>
                  Applied In
                </p>
                <p className="text-sm font-medium">{inspecting.usedIn.join(" · ")}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}