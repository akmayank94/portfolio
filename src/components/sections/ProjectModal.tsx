"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Code2, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectItem } from "@/data/projects";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  const [videoFailed, setVideoFailed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    if (project) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/75 backdrop-blur-md"
        >
          {/* Desktop Left Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous project"
            className="hidden sm:flex fixed left-5 lg:left-10 z-50 p-3.5 rounded-full border cursor-pointer transition-transform hover:scale-110"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--accent)" }}
          >
            <ChevronLeft size={22} style={{ color: "var(--accent)" }} />
          </button>

          {/* Desktop Right Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next project"
            className="hidden sm:flex fixed right-5 lg:right-10 z-50 p-3.5 rounded-full border cursor-pointer transition-transform hover:scale-110"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--accent)" }}
          >
            <ChevronRight size={22} style={{ color: "var(--accent)" }} />
          </button>

          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: -30 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl border grid grid-cols-1 lg:grid-cols-12"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full border cursor-pointer hover:opacity-80"
              style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)" }}
            >
              <X size={18} />
            </button>

            {/* Left Visual Panel (Auto-Looped Demo Video) */}
            <div
              className="lg:col-span-6 relative min-h-[260px] lg:min-h-[500px] p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
              style={{
                background: `radial-gradient(circle at 30% 25%, ${project.accent}33, transparent 65%), var(--bg)`,
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="px-3 py-1 rounded-full font-mono-hud text-[11px] uppercase tracking-widest border"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
                >
                  Case {project.index} · {project.period}
                </span>
              </div>

              <div
                className="my-8 relative rounded-2xl border overflow-hidden aspect-[16/10] flex items-center justify-center"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              >
                {!videoFailed[project.id] ? (
                  <video
                    key={project.video}
                    src={project.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    onError={() =>
                      setVideoFailed((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="pointer-events-none w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center">
                    <p className="font-mono-hud text-[11px] uppercase tracking-[0.25em]" style={{ color: "var(--accent)" }}>
                      {project.category}
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-bold mt-2">{project.title}</p>
                    <p className="text-xs mt-2 max-w-xs" style={{ color: "var(--muted)" }}>
                      {project.subtitle}
                    </p>
                  </div>
                )}
              </div>

              {/* Tech Pills */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-lg font-mono-hud text-[11px] border"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Details Panel */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="font-mono-hud text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  {project.category}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                  {project.summary}
                </p>

                {/* Big KPI Row */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y" style={{ borderColor: "var(--border)" }}>
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-display text-3xl sm:text-4xl font-bold" style={{ color: "var(--accent)" }}>
                        {m.value}
                      </p>
                      <p className="font-mono-hud text-[11px] uppercase tracking-wider mt-1" style={{ color: "var(--muted)" }}>
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Key Highlights */}
                <ul className="space-y-2.5 pt-1">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: "var(--accent)" }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons + Mobile Slide Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                <div className="flex flex-wrap gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono-hud text-xs uppercase tracking-wider font-semibold transition-transform hover:scale-[1.02]"
                    style={{ backgroundColor: "var(--accent)", color: "#09090B" }}
                  >
                    Live Demo <ExternalLink size={15} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border font-mono-hud text-xs uppercase tracking-wider hover:opacity-80"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                  >
                    <Code2 size={15} /> Source Code
                  </a>
                </div>

                {/* Mobile Prev/Next */}
                <div className="flex sm:hidden items-center gap-2">
                  <button
                    onClick={onPrev}
                    aria-label="Previous project"
                    className="p-2.5 rounded-xl border"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={onNext}
                    aria-label="Next project"
                    className="p-2.5 rounded-xl border"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}