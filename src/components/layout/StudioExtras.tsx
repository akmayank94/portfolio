"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, ArrowRight, Copy, Check, Sun, Moon } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import { useTheme } from "./ThemeProvider";

export function StudioExtras() {
  const { theme, toggleTheme } = useTheme();
  const [cursor, setCursor] = useState({ x: -300, y: -300 });
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => setCursor({ x: e.clientX, y: e.clientY });
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const jump = (id: string) => {
    setOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <>
      {/* Desktop Ambient Warm Gold Cursor Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 hidden lg:block"
        style={{
          background: `radial-gradient(360px circle at ${cursor.x}px ${cursor.y}px, var(--accent-glow), transparent 70%)`,
        }}
      />

      {/* Ctrl + K Command Palette */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center pt-28 px-4 bg-black/70 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border p-4 space-y-2 shadow-2xl"
              style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
            >
              <div className="flex items-center justify-between px-2 pb-2 border-b" style={{ borderColor: "var(--border)" }}>
                <span className="inline-flex items-center gap-2 font-mono-hud text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                  <Command size={14} /> Quick Actions
                </span>
                <span className="font-mono-hud text-[10px]" style={{ color: "var(--muted)" }}>ESC to close</span>
              </div>

              {[
                { label: "Jump to Projects", action: () => jump("#projects") },
                { label: "Jump to 3D Skills Spiral", action: () => jump("#skills") },
                { label: "Ask Mayank's AI Copilot", action: () => jump("#ai-bento") },
                { label: "Jump to Contact", action: () => jump("#contact") },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={item.action}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm hover:bg-white/5 cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ArrowRight size={14} style={{ color: "var(--accent)" }} />
                </button>
              ))}

              <div className="pt-2 border-t flex gap-2" style={{ borderColor: "var(--border)" }}>
                <button
                  onClick={copyEmail}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border font-mono-hud text-xs cursor-pointer"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                >
                  {copied ? <Check size={14} style={{ color: "var(--accent)" }} /> : <Copy size={14} />}
                  {copied ? "Copied!" : "Copy Email"}
                </button>
                <button
                  onClick={toggleTheme}
                  className="px-4 py-2.5 rounded-xl border inline-flex items-center gap-2 font-mono-hud text-xs cursor-pointer"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                >
                  {theme === "dark" ? <Sun size={14} style={{ color: "var(--accent)" }} /> : <Moon size={14} />}
                  Theme
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}