"use client";

import { useState } from "react";
import { Copy, Check, ArrowUp, Code2, ExternalLink, FileText, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="relative py-20 px-4 sm:px-8 border-t" style={{ borderColor: "var(--border)" }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
        <div className="space-y-4">
          <p className="font-mono-hud text-xs uppercase tracking-[0.25em]" style={{ color: "var(--accent-cyan)" }}>
            05 / Contact
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            Let&apos;s build something meaningful.
          </h2>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono-hud text-xs uppercase tracking-wider font-semibold transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: "var(--accent)", color: "#09090B" }}
            >
              <Mail size={15} /> Send Email
            </a>
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border font-mono-hud text-xs uppercase tracking-wider cursor-pointer transition-transform hover:scale-[1.02]"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
            >
              {copied ? <Check size={15} style={{ color: "var(--accent-emerald)" }} /> : <Copy size={15} />}
              {copied ? "Email Copied!" : PROFILE.email}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border font-mono-hud text-xs uppercase tracking-wider hover:opacity-80"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <Code2 size={15} /> GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border font-mono-hud text-xs uppercase tracking-wider hover:opacity-80"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <ExternalLink size={15} /> LinkedIn
          </a>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border font-mono-hud text-xs uppercase tracking-wider hover:opacity-80"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <FileText size={15} /> Resume
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="p-2.5 rounded-xl border hover:opacity-80"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <ArrowUp size={16} style={{ color: "var(--accent)" }} />
          </a>
        </div>
      </div>

      <div
        className="max-w-7xl mx-auto mt-14 pt-6 border-t flex flex-col sm:flex-row justify-between gap-2 font-mono-hud text-[11px] uppercase tracking-widest"
        style={{ borderColor: "var(--border)", color: "var(--muted)" }}
      >
        <span>© 2026 {PROFILE.name} · {PROFILE.location}</span>
        <span>Built with Next.js · Three.js · Gold &amp; Cyan System</span>
      </div>
    </footer>
  );
}