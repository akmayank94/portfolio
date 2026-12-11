"use client";

import { useState } from "react";
import { Sun, Moon, Menu, X, FileText } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { PROFILE } from "@/data/portfolioData";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Ask AI", href: "#ai-bento" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-3">
      <nav className="max-w-7xl mx-auto glass-panel rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Left: Monogram */}
        <a href="#hero" className="flex items-center gap-3 group">
          <span
            className="w-2.5 h-2.5 rounded-full transition-transform group-hover:scale-125"
            style={{ backgroundColor: "var(--accent)", boxShadow: "0 0 12px var(--accent)" }}
          />
          <div>
            <p className="font-display font-bold tracking-wider text-sm sm:text-base leading-none">
              MAYANK
            </p>
            <p className="font-mono-hud text-[10px] tracking-widest uppercase mt-0.5" style={{ color: "var(--muted)" }}>
              AI & DATA SCIENCE
            </p>
          </div>
        </a>

        {/* Center: Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono-hud text-xs uppercase tracking-widest transition-colors hover:opacity-100 opacity-75"
              style={{ color: "var(--text)" }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right: Theme Toggle + Resume */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl border transition-colors hover:opacity-80 cursor-pointer"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            {theme === "dark" ? <Sun size={16} style={{ color: "var(--accent)" }} /> : <Moon size={16} />}
          </button>

          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-mono-hud text-xs uppercase tracking-wider font-semibold transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: "var(--accent)", color: "#09090B" }}
          >
            <FileText size={14} />
            Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-xl border"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            {theme === "dark" ? <Sun size={16} style={{ color: "var(--accent)" }} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="p-2 rounded-xl border"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden mt-2 max-w-7xl mx-auto glass-panel rounded-2xl p-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-mono-hud text-xs uppercase tracking-widest py-2 px-3 rounded-lg"
              style={{ color: "var(--text)" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono-hud text-xs uppercase tracking-wider font-semibold"
            style={{ backgroundColor: "var(--accent)", color: "#09090B" }}
          >
            <FileText size={14} />
            View Resume
          </a>
        </div>
      )}
    </header>
  );
}