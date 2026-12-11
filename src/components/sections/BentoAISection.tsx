"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Send, Sparkles, Trophy, GraduationCap, Loader2, User } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

const STARTER_CHIPS = [
  "Compare all 3 projects in a table",
  "What is Mayank's tech stack?",
  "Tell me about his awards & background",
];

const DOMAINS = [
  { name: "Machine Learning & Deep Learning", level: 92, color: "var(--accent)" },
  { name: "Data Analytics, SQL & Power BI", level: 88, color: "var(--accent-cyan)" },
  { name: "Applied AI, RAG & Claude Code", level: 85, color: "var(--accent-emerald)" },
  { name: "Model Deployment & Cloud", level: 82, color: "var(--accent)" },
];

export function BentoAISection() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed || loading) return;
    setQuestion(trimmed);
    setLoading(true);
    setAnswer("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = await res.json();
      setAnswer(data.answer || "No answer returned.");
    } catch {
      setAnswer("Could not connect to AI route. Please check your local server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="ai-bento"
      className="relative py-24 sm:py-32 px-4 sm:px-8 border-t overflow-hidden"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Dual Ambient Glow (Gold + Cyan) */}
      <div
        className="pointer-events-none absolute top-24 left-1/3 -translate-x-1/2 w-[420px] h-[260px] rounded-full blur-3xl opacity-55"
        style={{ background: "var(--accent-glow)" }}
      />
      <div
        className="pointer-events-none absolute top-32 right-1/4 w-[380px] h-[240px] rounded-full blur-3xl opacity-55"
        style={{ background: "var(--accent-cyan-glow)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Top AI Prompt Bar */}
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <p className="font-mono-hud text-xs uppercase tracking-[0.25em]" style={{ color: "var(--accent-cyan)" }}>
            04 / AI Portfolio Copilot
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            Hey, need info?{" "}
            <span style={{ color: "var(--muted)" }}>Just ask my AI anything.</span>
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              askAI(question);
            }}
            className="glass-panel rounded-2xl p-2 flex items-center gap-2 shadow-xl"
          >
            <Sparkles size={18} className="ml-3 shrink-0" style={{ color: "var(--accent-cyan)" }} />
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about my projects, skills, or compare everything in a table..."
              className="w-full bg-transparent px-2 py-2.5 text-sm sm:text-base outline-none"
              style={{ color: "var(--text)" }}
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2.5 rounded-xl font-mono-hud text-xs uppercase tracking-wider font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-60"
              style={{ backgroundColor: "var(--accent)", color: "#09090B" }}
            >
              {loading ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
              Ask
            </button>
          </form>

          <div className="flex flex-wrap justify-center gap-2">
            {STARTER_CHIPS.map((chip) => (
              <button
                key={chip}
                onClick={() => askAI(chip)}
                className="px-3.5 py-1.5 rounded-full border font-mono-hud text-[11px] transition-all hover:opacity-100 hover:scale-[1.02] opacity-80 cursor-pointer"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              >
                {chip}
              </button>
            ))}
          </div>

          {(loading || answer) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel rounded-2xl p-5 sm:p-6 text-left text-sm sm:text-base leading-relaxed overflow-x-auto"
            >
              {loading ? (
                <span className="font-mono-hud text-xs uppercase tracking-widest" style={{ color: "var(--accent-cyan)" }}>
                  Searching Mayank&apos;s portfolio knowledge...
                </span>
              ) : (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
                    strong: ({ children }) => (
                      <strong className="font-semibold" style={{ color: "var(--accent)" }}>
                        {children}
                      </strong>
                    ),
                    ul: ({ children }) => <ul className="list-disc pl-5 space-y-1.5 mb-3 last:mb-0">{children}</ul>,
                    ol: ({ children }) => <ol className="list-decimal pl-5 space-y-1.5 mb-3 last:mb-0">{children}</ol>,
                    table: ({ children }) => (
                      <div className="overflow-x-auto my-3 rounded-xl border" style={{ borderColor: "var(--border)" }}>
                        <table className="w-full text-left text-xs sm:text-sm border-collapse">{children}</table>
                      </div>
                    ),
                    thead: ({ children }) => <thead style={{ backgroundColor: "var(--bg)" }}>{children}</thead>,
                    th: ({ children }) => (
                      <th
                        className="px-3.5 py-2.5 font-mono-hud text-[11px] uppercase tracking-wider border-b"
                        style={{ borderColor: "var(--border)", color: "var(--accent)" }}
                      >
                        {children}
                      </th>
                    ),
                    td: ({ children }) => (
                      <td className="px-3.5 py-2.5 border-b" style={{ borderColor: "var(--border)" }}>
                        {children}
                      </td>
                    ),
                  }}
                >
                  {answer}
                </ReactMarkdown>
              )}
            </motion.div>
          )}
        </div>

        {/* Frosted-Glass Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* NEW: Human "About Me" Story Card */}
          <div className="md:col-span-12 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex items-center gap-2.5">
                <User size={18} style={{ color: "var(--accent-cyan)" }} />
                <p className="font-mono-hud text-xs uppercase tracking-widest">About Me</p>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">
                Curious builder who likes proving ideas on real data.
              </h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                I enjoy the full journey of a data problem—from cleaning millions of messy rows and catching sneaky
                evaluation bugs, to training fast models and wrapping them in clean interfaces people can actually use.
                Whether it&apos;s Data Science, Analytics, or Applied AI, I care about clarity, honest testing, and
                shipping work that makes an impact.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 md:justify-end shrink-0 max-w-xs">
              {["Fast Learner", "Clean Validation", "Product Mindset", "AI-Native Workflow"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full border font-mono-hud text-[11px]"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 1: Education */}
          <div className="md:col-span-5 glass-panel rounded-3xl p-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <GraduationCap size={18} style={{ color: "var(--accent)" }} />
              <p className="font-mono-hud text-xs uppercase tracking-widest">Education</p>
            </div>
            <div className="space-y-5">
              {PROFILE.education.map((edu) => (
                <div key={edu.degree} className="space-y-1 border-l-2 pl-4" style={{ borderColor: "var(--accent)" }}>
                  <p className="font-display font-bold text-base">{edu.degree}</p>
                  <p className="text-xs font-medium">{edu.school}</p>
                  <p className="font-mono-hud text-[11px]" style={{ color: "var(--accent)" }}>
                    {edu.period}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Performance Ring */}
          <div className="md:col-span-3 glass-panel rounded-3xl p-6 flex flex-col items-center justify-between text-center">
            <p className="font-mono-hud text-xs uppercase tracking-widest" style={{ color: "var(--muted)" }}>
              Detection Precision
            </p>
            <div className="relative w-36 h-36 my-4 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" strokeWidth="8" />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="var(--accent-emerald)"
                  strokeWidth="8"
                  strokeDasharray="314"
                  strokeDashoffset="12"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute">
                <p className="font-display text-3xl font-bold">96.4%</p>
                <p className="font-mono-hud text-[10px] uppercase" style={{ color: "var(--muted)" }}>
                  NIDS Catch
                </p>
              </div>
            </div>
            <p className="text-xs" style={{ color: "var(--muted)" }}>
              At 1% false-alarm rate on CSE-CIC-IDS2018
            </p>
          </div>

          {/* Card 3: Awards */}
          <div className="md:col-span-4 glass-panel rounded-3xl p-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <Trophy size={18} style={{ color: "var(--accent)" }} />
              <p className="font-mono-hud text-xs uppercase tracking-widest">Awards & Recognition</p>
            </div>
            <div className="space-y-4">
              {PROFILE.awards.map((award) => (
                <div
                  key={award.title}
                  className="p-4 rounded-2xl border space-y-1"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                >
                  <p className="font-display font-bold text-sm">{award.title}</p>
                  <p className="font-mono-hud text-[10px] uppercase" style={{ color: "var(--accent-cyan)" }}>
                    {award.org}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                    {award.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: Domain Strength Bars */}
          <div className="md:col-span-12 glass-panel rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <p className="font-mono-hud text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                Core Domain Focus
              </p>
              <p className="text-xs" style={{ color: "var(--muted)" }}>
                Data Science · Machine Learning · Applied AI
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DOMAINS.map((d) => (
                <div key={d.name} className="space-y-2.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span>{d.name}</span>
                    <span className="font-mono-hud" style={{ color: d.color }}>
                      {d.level}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: "var(--border)" }}>
                    <div className="h-full rounded-full" style={{ width: `${d.level}%`, backgroundColor: d.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}