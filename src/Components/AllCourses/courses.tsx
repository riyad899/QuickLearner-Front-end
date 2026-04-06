"use client";

import Link from "next/link";
import { useState, useMemo } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export type Course = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  instructor: string;
  instructorAvatar: string;
  instructorTitle: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  totalLessons: number;
  totalProjects: number;
  rating: number;
  reviewCount: number;
  studentsEnrolled: number;
  price: number;
  originalPrice: number;
  isFree: boolean;
  isBestseller: boolean;
  isNew: boolean;
  isLive: boolean;
  accent: string;
  gradient: string;
  thumbnail: string;
  tags: string[];
  lastUpdated: string;
  language: string;
  certificate: boolean;
  description: string;
};

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const ALL_COURSES: Course[] = [
  {
    id: "1", slug: "ai-engineering-claude-api",
    title: "AI Engineering with Claude API",
    subtitle: "Build production-grade AI apps using Anthropic's Claude API, RAG pipelines, and autonomous agents.",
    instructor: "Sarah Chen", instructorAvatar: "SC", instructorTitle: "AI Engineer @ Anthropic",
    category: "AI Engineering", level: "Intermediate",
    duration: "24h 30m", totalLessons: 48, totalProjects: 6,
    rating: 4.9, reviewCount: 1284, studentsEnrolled: 8420,
    price: 89, originalPrice: 199, isFree: false, isBestseller: true, isNew: false, isLive: false,
    accent: "#7c3aed",
    gradient: "linear-gradient(135deg, #1a0a3e 0%, #2d1b69 50%, #0d2818 100%)",
    thumbnail: "⚡",
    tags: ["Claude", "LLM", "API", "RAG", "Agents"],
    lastUpdated: "Mar 2026", language: "English", certificate: true,
    description: "Master the Claude API from zero to production. Build RAG systems, autonomous agents, and ship real AI-powered products.",
  },
  {
    id: "2", slug: "prompt-mastery",
    title: "Prompt Mastery: Zero to Pro",
    subtitle: "Learn every prompting technique used by top AI engineers — chain-of-thought, meta-prompting, and more.",
    instructor: "Marcus Williams", instructorAvatar: "MW", instructorTitle: "Head of AI, YC Startup",
    category: "Prompt Engineering", level: "Beginner",
    duration: "14h 15m", totalLessons: 32, totalProjects: 4,
    rating: 4.8, reviewCount: 3102, studentsEnrolled: 21500,
    price: 0, originalPrice: 0, isFree: true, isBestseller: true, isNew: false, isLive: false,
    accent: "#06b6d4",
    gradient: "linear-gradient(135deg, #021f2e 0%, #04364a 50%, #1a1040 100%)",
    thumbnail: "✦",
    tags: ["Prompting", "ChatGPT", "Claude", "Gemini"],
    lastUpdated: "Feb 2026", language: "English", certificate: true,
    description: "The most comprehensive prompting course on the internet. Master zero-shot, few-shot, chain-of-thought, tree-of-thought, and meta-prompting.",
  },
  {
    id: "3", slug: "ship-saas-claude",
    title: "Ship a SaaS with Claude API",
    subtitle: "Build and launch a complete AI SaaS product — auth, billing, AI features — in 30 days.",
    instructor: "Priya Nair", instructorAvatar: "PN", instructorTitle: "Founder, 3x Exits",
    category: "Full-Stack AI", level: "Advanced",
    duration: "32h 45m", totalLessons: 56, totalProjects: 1,
    rating: 4.9, reviewCount: 872, studentsEnrolled: 4210,
    price: 149, originalPrice: 299, isFree: false, isBestseller: false, isNew: true, isLive: true,
    accent: "#f59e0b",
    gradient: "linear-gradient(135deg, #2a1500 0%, #3d2000 50%, #1a0a0a 100%)",
    thumbnail: "🚀",
    tags: ["Next.js", "Stripe", "Claude", "SaaS"],
    lastUpdated: "Apr 2026", language: "English", certificate: true,
    description: "The complete playbook for shipping an AI SaaS. Next.js, Supabase, Stripe billing, Claude API integration, and deployment.",
  },
  {
    id: "4", slug: "llm-fine-tuning",
    title: "LLM Fine-Tuning Masterclass",
    subtitle: "Fine-tune open-source models on your own data. From LoRA to full fine-tuning pipelines.",
    instructor: "David Park", instructorAvatar: "DP", instructorTitle: "ML Research, ex-Google Brain",
    category: "AI Engineering", level: "Advanced",
    duration: "18h 20m", totalLessons: 38, totalProjects: 3,
    rating: 4.7, reviewCount: 541, studentsEnrolled: 2890,
    price: 129, originalPrice: 249, isFree: false, isBestseller: false, isNew: false, isLive: false,
    accent: "#10b981",
    gradient: "linear-gradient(135deg, #001a0f 0%, #022b1a 50%, #0a1a2e 100%)",
    thumbnail: "🧠",
    tags: ["LoRA", "Hugging Face", "PyTorch", "Fine-tuning"],
    lastUpdated: "Jan 2026", language: "English", certificate: true,
    description: "Go beyond prompting. Fine-tune Llama, Mistral, and Gemma on custom datasets using LoRA and QLoRA.",
  },
  {
    id: "5", slug: "no-code-ai-apps",
    title: "Build AI Apps — No Code",
    subtitle: "Launch AI-powered tools using Make, Zapier, and Bubble — zero programming required.",
    instructor: "Elena Russo", instructorAvatar: "ER", instructorTitle: "No-Code Educator, 50k Students",
    category: "No-Code AI", level: "Beginner",
    duration: "10h 00m", totalLessons: 24, totalProjects: 5,
    rating: 4.6, reviewCount: 4820, studentsEnrolled: 31200,
    price: 49, originalPrice: 99, isFree: false, isBestseller: true, isNew: false, isLive: false,
    accent: "#f43f5e",
    gradient: "linear-gradient(135deg, #2a0010 0%, #3d0018 50%, #1a1040 100%)",
    thumbnail: "◈",
    tags: ["Make", "Zapier", "Bubble", "No-Code"],
    lastUpdated: "Feb 2026", language: "English", certificate: false,
    description: "Build powerful AI workflows without writing a single line of code. Automate tasks, build chatbots, and create AI-powered apps.",
  },
  {
    id: "6", slug: "voice-ai-engineering",
    title: "Voice AI Engineering",
    subtitle: "Build real-time voice agents with Whisper, ElevenLabs, and Claude. Ship a voice assistant from scratch.",
    instructor: "James Okafor", instructorAvatar: "JO", instructorTitle: "Voice AI Engineer",
    category: "Voice AI", level: "Intermediate",
    duration: "16h 40m", totalLessons: 30, totalProjects: 4,
    rating: 4.8, reviewCount: 398, studentsEnrolled: 1870,
    price: 99, originalPrice: 199, isFree: false, isBestseller: false, isNew: true, isLive: false,
    accent: "#8b5cf6",
    gradient: "linear-gradient(135deg, #1a0a3e 0%, #0a1a2e 50%, #0d2818 100%)",
    thumbnail: "◎",
    tags: ["Whisper", "ElevenLabs", "Real-time", "TTS"],
    lastUpdated: "Mar 2026", language: "English", certificate: true,
    description: "Build end-to-end voice AI systems. Covers speech-to-text with Whisper, LLM reasoning with Claude, and text-to-speech with ElevenLabs.",
  },
];

// ─── Star Rating ──────────────────────────────────────────────────────────────

function Stars({ rating }: { rating: number }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="10" height="10" viewBox="0 0 10 10"
          fill={i <= Math.round(rating) ? "#f59e0b" : "rgba(255,255,255,0.15)"}>
          <path d="M5 0.5l1.2 2.5 2.8.4-2 2 .5 2.8L5 7l-2.5 1.2.5-2.8-2-2 2.8-.4z" />
        </svg>
      ))}
    </span>
  );
}

// ─── Course Card ──────────────────────────────────────────────────────────────

function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/course/${course.slug}`}
      style={{
        display: "flex",
        flexDirection: "column",
        borderRadius: 20,
        border: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(255,255,255,0.02)",
        overflow: "hidden",
        textDecoration: "none",
        color: "inherit",
        transition: "border-color 0.25s, transform 0.25s, box-shadow 0.25s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.borderColor = "rgba(255,255,255,0.2)";
        el.style.transform = "translateY(-4px)";
        el.style.boxShadow = "0 20px 60px rgba(0,0,0,0.4)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.borderColor = "rgba(255,255,255,0.08)";
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "none";
      }}
    >
      {/* Thumbnail */}
      <div style={{
        position: "relative", height: 176,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: course.gradient, overflow: "hidden",
      }}>
        {/* Badges top-left */}
        <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 6, flexWrap: "wrap", zIndex: 2 }}>
          {course.isBestseller && (
            <span style={{
              fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
              padding: "3px 10px", borderRadius: 100,
              background: "rgba(251,191,36,0.18)", border: "1px solid rgba(251,191,36,0.4)", color: "#fde68a",
            }}>Bestseller</span>
          )}
          {course.isNew && (
            <span style={{
              fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
              padding: "3px 10px", borderRadius: 100,
              background: "rgba(52,211,153,0.18)", border: "1px solid rgba(52,211,153,0.4)", color: "#6ee7b7",
            }}>New</span>
          )}
          {course.isLive && (
            <span style={{
              fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
              padding: "3px 10px", borderRadius: 100, display: "inline-flex", alignItems: "center", gap: 5,
              background: "rgba(248,113,113,0.18)", border: "1px solid rgba(248,113,113,0.4)", color: "#fca5a5",
            }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#f87171", display: "inline-block" }} />
              Live
            </span>
          )}
        </div>

        {/* Category top-right */}
        <div style={{ position: "absolute", top: 12, right: 12, zIndex: 2 }}>
          <span style={{
            fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
            padding: "3px 10px", borderRadius: 100,
            color: course.accent, background: `${course.accent}25`, border: `1px solid ${course.accent}50`,
          }}>{course.category}</span>
        </div>

        {/* Emoji */}
        <span style={{ fontSize: "3.2rem", position: "relative", zIndex: 1, userSelect: "none" }}>
          {course.thumbnail}
        </span>

        {/* Bottom fade */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 48,
          background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
        }} />
      </div>

      {/* Body */}
      <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "18px 20px" }}>

        {/* Level + language */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "rgba(255,255,255,0.35)", fontWeight: 500 }}>
            {course.level}
          </span>
          <span style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.3)" }}>{course.language}</span>
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.92rem",
          color: "#fff", lineHeight: 1.4, marginBottom: 6,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const, overflow: "hidden",
        }}>{course.title}</h3>

        {/* Subtitle */}
        <p style={{
          fontSize: "0.72rem", color: "rgba(255,255,255,0.42)", lineHeight: 1.65, marginBottom: 14,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const, overflow: "hidden",
        }}>{course.subtitle}</p>

        {/* Instructor */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <div style={{
            width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "0.55rem", fontWeight: 700,
            background: `${course.accent}22`, color: course.accent, border: `1px solid ${course.accent}40`,
          }}>{course.instructorAvatar}</div>
          <span style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.5)" }}>{course.instructor}</span>
        </div>

        {/* Rating */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
          <span style={{ fontWeight: 700, fontSize: "0.78rem", color: "#f59e0b" }}>{course.rating}</span>
          <Stars rating={course.rating} />
          <span style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.3)" }}>
            ({course.reviewCount.toLocaleString()})
          </span>
          <span style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.25)" }}>·</span>
          <span style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.35)" }}>
            {course.studentsEnrolled.toLocaleString()} students
          </span>
        </div>

        {/* Duration / lessons */}
        <div style={{ display: "flex", gap: 10, fontSize: "0.68rem", color: "rgba(255,255,255,0.35)", marginBottom: 14, flexWrap: "wrap" }}>
          <span>⏱ {course.duration}</span>
          <span>·</span>
          <span>{course.totalLessons} lessons</span>
          <span>·</span>
          <span>{course.totalProjects} projects</span>
          {course.certificate && <><span>·</span><span>🎓</span></>}
        </div>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
          {course.tags.slice(0, 3).map(t => (
            <span key={t} style={{
              fontSize: "0.6rem", padding: "3px 10px", borderRadius: 100,
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
              color: "rgba(255,255,255,0.45)",
            }}>{t}</span>
          ))}
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Price + CTA */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.06)",
        }}>
          <div>
            {course.isFree ? (
              <span style={{ fontWeight: 800, fontSize: "1.1rem", color: "#34d399" }}>Free</span>
            ) : (
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontWeight: 800, fontSize: "1.1rem", color: "#fff" }}>${course.price}</span>
                <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)", textDecoration: "line-through" }}>
                  ${course.originalPrice}
                </span>
              </div>
            )}
          </div>
          <button style={{
            fontSize: "0.68rem", fontWeight: 700, padding: "7px 16px", borderRadius: 100, cursor: "pointer",
            background: `${course.accent}22`, color: course.accent, border: `1px solid ${course.accent}45`,
            transition: "background 0.2s",
          }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${course.accent}38`; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = `${course.accent}22`; }}
          >
            {course.isLive ? "Reserve Seat →" : "Enroll Now →"}
          </button>
        </div>
      </div>
    </Link>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const CATEGORIES = ["All", "AI Engineering", "Prompt Engineering", "Full-Stack AI", "No-Code AI", "Voice AI"];
const LEVELS = ["All Levels", "Beginner", "Intermediate", "Advanced"];

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All Levels");
  const [sort, setSort] = useState<"popular" | "newest" | "price-low" | "rating">("popular");

  const filtered = useMemo(() => {
    let list = ALL_COURSES.filter(c => {
      const q = search.toLowerCase();
      const matchSearch = c.title.toLowerCase().includes(q) || c.tags.some(t => t.toLowerCase().includes(q));
      const matchCat = category === "All" || c.category === category;
      const matchLevel = level === "All Levels" || c.level === level;
      return matchSearch && matchCat && matchLevel;
    });
    if (sort === "popular")   list = [...list].sort((a, b) => b.studentsEnrolled - a.studentsEnrolled);
    if (sort === "newest")    list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    if (sort === "price-low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "rating")    list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, category, level, sort]);

  return (
    <div style={{ position: "relative", minHeight: "100vh", color: "#fff", overflowX: "hidden" }}>

      {/* Aurora */}
      <div aria-hidden style={{
        pointerEvents: "none", position: "absolute", inset: 0, zIndex: 0,
        background:
          "radial-gradient(ellipse 55% 48% at 14% 20%, rgba(167,139,250,0.14) 0%, transparent 62%)," +
          "radial-gradient(ellipse 62% 52% at 86% 78%, rgba(96,208,240,0.09) 0%, transparent 58%)," +
          "radial-gradient(ellipse 38% 30% at 56% 4%,  rgba(139,92,246,0.07) 0%, transparent 54%)",
      }} />
      <div aria-hidden style={{
        pointerEvents: "none", position: "absolute", inset: 0, zIndex: 0, opacity: 0.035,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.55) 1px, transparent 1px)",
        backgroundSize: "100% 56px",
      }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto", padding: "100px 40px 80px" }}>

        {/* Page header */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <div style={{ width: 28, height: 1, background: "#a78bfa" }} />
          <span style={{ fontSize: "0.62rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a78bfa", fontWeight: 600 }}>
            All Courses
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 40 }}>
          <div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.8rem)", letterSpacing: "-0.02em", lineHeight: 1.05, marginBottom: 8 }}>
              Learn the way <span style={{ color: "#a78bfa" }}>builders</span> do
            </h1>
            <p style={{ fontSize: "0.84rem", color: "rgba(255,255,255,0.4)" }}>
              {ALL_COURSES.length} courses · Built by working engineers
            </p>
          </div>
        </div>

        {/* Search */}
        <div style={{ position: "relative", maxWidth: 520, marginBottom: 20 }}>
          <span style={{
            position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)",
            color: "rgba(255,255,255,0.3)", fontSize: "1rem", pointerEvents: "none",
          }}>⌕</span>
          <input
            type="text"
            placeholder="Search courses, topics, tools…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: "100%", background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)", borderRadius: 100,
              padding: "12px 20px 12px 44px", fontSize: "0.84rem",
              color: "#fff", outline: "none", transition: "border-color 0.2s",
            }}
            onFocus={(e) => { (e.currentTarget as HTMLInputElement).style.borderColor = "rgba(167,139,250,0.5)"; }}
            onBlur={(e) => { (e.currentTarget as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
          />
        </div>

        {/* Category + Sort row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 28 }}>
          {/* Category pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  fontSize: "0.72rem", fontWeight: 600, padding: "8px 18px", borderRadius: 100,
                  cursor: "pointer", border: "1px solid", transition: "all 0.2s",
                  ...(category === cat
                    ? { background: "#7c3aed", borderColor: "#7c3aed", color: "#fff" }
                    : { background: "transparent", borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)" }),
                }}
                onMouseEnter={(e) => {
                  if (category !== cat) {
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.borderColor = "rgba(255,255,255,0.28)";
                    el.style.color = "#fff";
                  }
                }}
                onMouseLeave={(e) => {
                  if (category !== cat) {
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.borderColor = "rgba(255,255,255,0.1)";
                    el.style.color = "rgba(255,255,255,0.5)";
                  }
                }}
              >{cat}</button>
            ))}
          </div>

          {/* Level + Sort selects */}
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { value: level, options: LEVELS, onChange: setLevel },
              {
                value: sort,
                options: [
                  { label: "Most Popular", value: "popular" },
                  { label: "Newest", value: "newest" },
                  { label: "Highest Rated", value: "rating" },
                  { label: "Price: Low to High", value: "price-low" },
                ],
                onChange: (v: string) => setSort(v as typeof sort),
              },
            ].map((sel, si) => (
              <select
                key={si}
                value={sel.value}
                onChange={e => sel.onChange(e.target.value)}
                style={{
                  fontSize: "0.72rem", background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)", borderRadius: 100,
                  padding: "8px 16px", color: "rgba(255,255,255,0.6)", outline: "none", cursor: "pointer",
                }}
              >
                {Array.isArray(sel.options) && typeof sel.options[0] === "string"
                  ? (sel.options as string[]).map(o => (
                    <option key={o} value={o} style={{ background: "#111" }}>{o}</option>
                  ))
                  : (sel.options as { label: string; value: string }[]).map(o => (
                    <option key={o.value} value={o.value} style={{ background: "#111" }}>{o.label}</option>
                  ))
                }
              </select>
            ))}
          </div>
        </div>

        {/* Result count */}
        <p style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.28)", marginBottom: 24 }}>
          Showing {filtered.length} course{filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "rgba(255,255,255,0.35)" }}>
            <p style={{ fontSize: "2.5rem", marginBottom: 16 }}>◎</p>
            <p style={{ fontSize: "0.84rem" }}>No courses match your search.</p>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 20,
          }}>
            {filtered.map(c => <CourseCard key={c.id} course={c} />)}
          </div>
        )}
      </div>
    </div>
  );
}