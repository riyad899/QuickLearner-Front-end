"use client";

import Link from "next/link";
import { useState, useMemo } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type LessonType = "video" | "quiz" | "project";

type Lesson = {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  type: LessonType;
};

type Week = {
  week: number;
  title: string;
  lessons: Lesson[];
};

type Course = {
  id: string;
  title: string;
  instructor: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  totalLessons: number;
  completedLessons: number;
  totalHours: number;
  gradient: string;
  accent: string;
  nextLesson: string;
  lastAccessed: string;
  enrolled: string;
  certificate: boolean;
  schedule: Week[];
  tags: string[];
};

// ─── Mock Data ────────────────────────────────────────────────────────────────

const COURSES: Course[] = [
  {
    id: "1",
    title: "AI Engineering with Claude API",
    instructor: "Sarah Chen",
    category: "AI Engineering",
    level: "Intermediate",
    totalLessons: 48,
    completedLessons: 31,
    totalHours: 24,
    gradient: "linear-gradient(135deg, rgba(124,58,237,0.7) 0%, rgba(16,185,129,0.4) 100%)",
    accent: "#7c3aed",
    nextLesson: "Building RAG pipelines with embeddings",
    lastAccessed: "2 hours ago",
    enrolled: "Jan 12, 2026",
    certificate: true,
    tags: ["Claude", "LLM", "API", "RAG"],
    schedule: [
      {
        week: 1,
        title: "Foundations of LLMs",
        lessons: [
          { id: "l1", title: "What are Large Language Models?", duration: "28 min", completed: true, type: "video" },
          { id: "l2", title: "The Claude API — first call", duration: "34 min", completed: true, type: "video" },
          { id: "l3", title: "Prompting fundamentals", duration: "41 min", completed: true, type: "video" },
          { id: "l4", title: "Quiz: LLM Basics", duration: "15 min", completed: true, type: "quiz" },
        ],
      },
      {
        week: 2,
        title: "Prompt Engineering",
        lessons: [
          { id: "l5", title: "Chain-of-thought & few-shot", duration: "38 min", completed: true, type: "video" },
          { id: "l6", title: "System prompts in depth", duration: "29 min", completed: true, type: "video" },
          { id: "l7", title: "Project: Build a prompt library", duration: "55 min", completed: true, type: "project" },
        ],
      },
      {
        week: 3,
        title: "RAG & Embeddings",
        lessons: [
          { id: "l8", title: "Vector databases explained", duration: "32 min", completed: true, type: "video" },
          { id: "l9", title: "Building RAG pipelines with embeddings", duration: "47 min", completed: false, type: "video" },
          { id: "l10", title: "Chunking strategies", duration: "26 min", completed: false, type: "video" },
          { id: "l11", title: "Quiz: RAG Architecture", duration: "20 min", completed: false, type: "quiz" },
        ],
      },
      {
        week: 4,
        title: "Agents & Tool Use",
        lessons: [
          { id: "l12", title: "Tool use & function calling", duration: "44 min", completed: false, type: "video" },
          { id: "l13", title: "Building autonomous agents", duration: "52 min", completed: false, type: "video" },
          { id: "l14", title: "Capstone: AI agent project", duration: "90 min", completed: false, type: "project" },
        ],
      },
    ],
  },
  {
    id: "2",
    title: "Prompt Mastery: From Zero to Pro",
    instructor: "Marcus Williams",
    category: "Prompt Engineering",
    level: "Beginner",
    totalLessons: 32,
    completedLessons: 32,
    totalHours: 14,
    gradient: "linear-gradient(135deg, rgba(6,182,212,0.7) 0%, rgba(99,102,241,0.45) 100%)",
    accent: "#06b6d4",
    nextLesson: "Completed!",
    lastAccessed: "3 days ago",
    enrolled: "Nov 5, 2025",
    certificate: true,
    tags: ["Prompting", "ChatGPT", "Claude", "Gemini"],
    schedule: [
      {
        week: 1,
        title: "Core Prompting Concepts",
        lessons: [
          { id: "p1", title: "The anatomy of a great prompt", duration: "22 min", completed: true, type: "video" },
          { id: "p2", title: "Zero-shot vs few-shot", duration: "18 min", completed: true, type: "video" },
          { id: "p3", title: "Role prompting techniques", duration: "25 min", completed: true, type: "video" },
        ],
      },
      {
        week: 2,
        title: "Advanced Techniques",
        lessons: [
          { id: "p4", title: "Tree-of-thought prompting", duration: "31 min", completed: true, type: "video" },
          { id: "p5", title: "Meta-prompting", duration: "27 min", completed: true, type: "video" },
          { id: "p6", title: "Final project: Prompt library", duration: "60 min", completed: true, type: "project" },
        ],
      },
    ],
  },
  {
    id: "3",
    title: "Ship a SaaS with Claude API",
    instructor: "Priya Nair",
    category: "Full-Stack AI",
    level: "Advanced",
    totalLessons: 56,
    completedLessons: 8,
    totalHours: 32,
    gradient: "linear-gradient(135deg, rgba(245,158,11,0.6) 0%, rgba(239,68,68,0.35) 100%)",
    accent: "#f59e0b",
    nextLesson: "Setting up Stripe billing",
    lastAccessed: "Yesterday",
    enrolled: "Mar 28, 2026",
    certificate: false,
    tags: ["Next.js", "Stripe", "Claude", "SaaS"],
    schedule: [
      {
        week: 1,
        title: "SaaS Architecture",
        lessons: [
          { id: "s1", title: "SaaS boilerplate setup", duration: "45 min", completed: true, type: "video" },
          { id: "s2", title: "Auth with NextAuth.js", duration: "38 min", completed: true, type: "video" },
          { id: "s3", title: "Database schema design", duration: "33 min", completed: true, type: "video" },
          { id: "s4", title: "Quiz: Architecture basics", duration: "15 min", completed: true, type: "quiz" },
        ],
      },
      {
        week: 2,
        title: "Payments & Billing",
        lessons: [
          { id: "s5", title: "Stripe integration overview", duration: "29 min", completed: true, type: "video" },
          { id: "s6", title: "Setting up Stripe billing", duration: "42 min", completed: false, type: "video" },
          { id: "s7", title: "Subscription tiers", duration: "35 min", completed: false, type: "video" },
        ],
      },
      {
        week: 3,
        title: "AI Feature Integration",
        lessons: [
          { id: "s8", title: "Claude API in production", duration: "51 min", completed: false, type: "video" },
          { id: "s9", title: "Rate limiting AI calls", duration: "28 min", completed: false, type: "video" },
          { id: "s10", title: "Project: AI-powered feature", duration: "80 min", completed: false, type: "project" },
        ],
      },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function lessonTypeBadge(type: LessonType) {
  const map: Record<LessonType, { label: string; color: string; bg: string; border: string }> = {
    video:   { label: "VIDEO",   color: "#60a5fa", bg: "rgba(96,165,250,0.1)",  border: "rgba(96,165,250,0.3)"  },
    quiz:    { label: "QUIZ",    color: "#fbbf24", bg: "rgba(251,191,36,0.1)",  border: "rgba(251,191,36,0.3)"  },
    project: { label: "PROJECT", color: "#fb923c", bg: "rgba(251,146,60,0.1)",  border: "rgba(251,146,60,0.3)"  },
  };
  const s = map[type];
  return (
    <span style={{
      fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.1em",
      textTransform: "uppercase", color: s.color,
      background: s.bg, border: `1px solid ${s.border}`,
      borderRadius: 100, padding: "2px 10px",
    }}>{s.label}</span>
  );
}

// ─── Progress Ring ────────────────────────────────────────────────────────────

function ProgressRing({ pct, accent }: { pct: number; accent: string }) {
  const r = 26;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width="68" height="68" viewBox="0 0 68 68" style={{ flexShrink: 0 }}>
      <circle cx="34" cy="34" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4.5" />
      <circle
        cx="34" cy="34" r={r} fill="none"
        stroke={accent} strokeWidth="4.5"
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 34 34)"
        style={{ transition: "stroke-dashoffset 0.8s ease" }}
      />
      <text x="34" y="39" textAnchor="middle" fontSize="12" fontWeight="700" fill="white">{pct}%</text>
    </svg>
  );
}

// ─── Course Card ──────────────────────────────────────────────────────────────

function CourseCard({ course, selected, onSelect }: {
  course: Course;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const pct = Math.round((course.completedLessons / course.totalLessons) * 100);
  const done = pct === 100;

  return (
    <div
      onClick={() => onSelect(course.id)}
      style={{
        position: "relative",
        cursor: "pointer",
        borderRadius: 18,
        border: `1px solid ${selected ? "rgba(167,139,250,0.55)" : "rgba(255,255,255,0.07)"}`,
        background: selected ? "rgba(167,139,250,0.05)" : "rgba(255,255,255,0.02)",
        overflow: "hidden",
        transition: "border-color 0.25s, background 0.25s",
      }}
      onMouseEnter={(e) => {
        if (!selected) {
          (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.18)";
          (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.04)";
        }
      }}
      onMouseLeave={(e) => {
        if (!selected) {
          (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)";
          (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.02)";
        }
      }}
    >
      {/* Colour strip */}
      <div style={{ height: 3, background: course.gradient }} />

      <div style={{ padding: "18px 20px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 12 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
              <span style={{
                fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
                color: course.accent, background: `${course.accent}1a`,
                border: `1px solid ${course.accent}40`, borderRadius: 100, padding: "2px 10px",
              }}>{course.category}</span>
              <span style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                {course.level}
              </span>
              {done && (
                <span style={{
                  fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                  color: "#34d399", background: "rgba(52,211,153,0.1)",
                  border: "1px solid rgba(52,211,153,0.3)", borderRadius: 100, padding: "2px 10px",
                }}>✓ Complete</span>
              )}
            </div>
            <p style={{ fontWeight: 700, fontSize: "0.88rem", color: "#fff", lineHeight: 1.4, marginBottom: 2,
              overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const }}>
              {course.title}
            </p>
            <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>{course.instructor}</p>
          </div>
          <ProgressRing pct={pct} accent={done ? "#34d399" : course.accent} />
        </div>

        {/* Progress bar */}
        <div style={{ height: 3, background: "rgba(255,255,255,0.07)", borderRadius: 100, overflow: "hidden", marginBottom: 12 }}>
          <div style={{
            height: "100%", borderRadius: 100, transition: "width 0.7s ease",
            width: `${pct}%`, background: done ? "#34d399" : course.accent,
          }} />
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 12, fontSize: "0.72rem", color: "rgba(255,255,255,0.38)", marginBottom: 12 }}>
          <span>{course.completedLessons}/{course.totalLessons} lessons</span>
          <span>·</span>
          <span>{course.totalHours}h</span>
          <span>·</span>
          <span>{course.lastAccessed}</span>
        </div>

        {/* Next lesson */}
        {!done ? (
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 10, padding: "8px 12px",
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: course.accent, flexShrink: 0 }} />
            <span style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.5)",
              overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              Up next: {course.nextLesson}
            </span>
          </div>
        ) : (
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.2)",
            borderRadius: 10, padding: "8px 12px",
          }}>
            <span style={{ fontSize: "0.72rem", color: "#34d399" }}>🎓 Certificate earned</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Course Detail ────────────────────────────────────────────────────────────

function CourseDetail({ course }: { course: Course }) {
  const firstIncompleteWeek = course.schedule.findIndex(w => w.lessons.some(l => !l.completed));
  const [openWeek, setOpenWeek] = useState<number>(firstIncompleteWeek >= 0 ? firstIncompleteWeek + 1 : 1);
  const pct = Math.round((course.completedLessons / course.totalLessons) * 100);
  const done = pct === 100;

  return (
    <div style={{
      borderRadius: 20,
      border: "1px solid rgba(255,255,255,0.08)",
      background: "rgba(255,255,255,0.02)",
      overflow: "hidden",
    }}>
      {/* Hero banner */}
      <div style={{ position: "relative", padding: "32px 28px", background: course.gradient, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.52)" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(255,255,255,0.8)" }}>
              {course.category}
            </span>
            <span style={{ color: "rgba(255,255,255,0.35)" }}>·</span>
            <span style={{ fontSize: "0.65rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
              {course.level}
            </span>
          </div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(1.4rem, 3vw, 2rem)", color: "#fff", lineHeight: 1.15, marginBottom: 4 }}>
            {course.title}
          </h2>
          <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.55)", marginBottom: 16 }}>by {course.instructor}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {course.tags.map(t => (
              <span key={t} style={{
                fontSize: "0.65rem", padding: "4px 12px", borderRadius: 100,
                background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.7)", fontWeight: 500,
              }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "28px" }}>
        {/* Stats grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 24 }}>
          {[
            { label: "Progress",      value: `${pct}%`,          sub: `${course.completedLessons} done` },
            { label: "Lessons Left",  value: done ? "0" : String(course.totalLessons - course.completedLessons), sub: `of ${course.totalLessons} total` },
            { label: "Total Hours",   value: `${course.totalHours}h`, sub: "course content" },
            { label: "Enrolled",      value: course.enrolled,    sub: course.certificate ? "🎓 Certificate" : "No cert" },
          ].map(({ label, value, sub }) => (
            <div key={label} style={{
              borderRadius: 14, border: "1px solid rgba(255,255,255,0.07)",
              background: "rgba(255,255,255,0.03)", padding: "14px 16px",
            }}>
              <p style={{ fontSize: "0.6rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "rgba(255,255,255,0.38)", marginBottom: 4 }}>{label}</p>
              <p style={{ fontWeight: 700, fontSize: "1rem", color: "#fff" }}>{value}</p>
              <p style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.35)", marginTop: 2 }}>{sub}</p>
            </div>
          ))}
        </div>

        {/* Overall progress bar */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>
            <span>Overall Progress</span>
            <span>{pct}% complete</span>
          </div>
          <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 100, overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 100, transition: "width 1s ease",
              width: `${pct}%`,
              background: done
                ? "linear-gradient(90deg, #34d399, #10b981)"
                : `linear-gradient(90deg, ${course.accent}, ${course.accent}cc)`,
            }} />
          </div>
        </div>

        {/* Curriculum */}
        <div>
          <h3 style={{ fontWeight: 700, fontSize: "0.9rem", color: "#fff", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
            Course Routine
            <span style={{ fontSize: "0.65rem", fontWeight: 400, color: "rgba(255,255,255,0.35)", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              {course.schedule.length} weeks
            </span>
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {course.schedule.map((week) => {
              const weekDone = week.lessons.filter(l => l.completed).length;
              const weekTotal = week.lessons.length;
              const allDone = weekDone === weekTotal;
              const isOpen = openWeek === week.week;

              return (
                <div key={week.week} style={{
                  borderRadius: 14, border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden",
                }}>
                  <button
                    onClick={() => setOpenWeek(isOpen ? -1 : week.week)}
                    style={{
                      width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "14px 18px", background: "rgba(255,255,255,0.02)",
                      border: "none", cursor: "pointer", textAlign: "left",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.04)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.02)"; }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{
                        width: 26, height: 26, borderRadius: "50%",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "0.65rem", fontWeight: 700, flexShrink: 0,
                        background: allDone ? "rgba(52,211,153,0.15)" : `${course.accent}1a`,
                        color: allDone ? "#34d399" : course.accent,
                        border: `1px solid ${allDone ? "rgba(52,211,153,0.35)" : `${course.accent}40`}`,
                      }}>{week.week}</div>
                      <div>
                        <p style={{ fontWeight: 600, fontSize: "0.84rem", color: "#fff", lineHeight: 1.3 }}>
                          Week {week.week}: {week.title}
                        </p>
                        <p style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.38)" }}>
                          {weekDone}/{weekTotal} lessons complete
                        </p>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ display: "flex", gap: 3 }}>
                        {week.lessons.map(l => (
                          <div key={l.id} style={{
                            height: 4, width: 18, borderRadius: 100,
                            background: l.completed ? (allDone ? "#34d399" : course.accent) : "rgba(255,255,255,0.1)",
                          }} />
                        ))}
                      </div>
                      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "1rem", lineHeight: 1 }}>{isOpen ? "−" : "+"}</span>
                    </div>
                  </button>

                  {isOpen && (
                    <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                      {week.lessons.map((lesson, idx) => (
                        <div key={lesson.id} style={{
                          display: "flex", alignItems: "center", gap: 12,
                          padding: "12px 18px",
                          borderBottom: idx < week.lessons.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                          opacity: lesson.completed ? 0.6 : 1,
                          transition: "background 0.2s",
                        }}
                          onMouseEnter={(e) => {
                            if (!lesson.completed)
                              (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLDivElement).style.background = "transparent";
                          }}
                        >
                          {/* Check / number */}
                          <div style={{
                            width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: "0.7rem", fontWeight: 700,
                            ...(lesson.completed
                              ? { background: "rgba(52,211,153,0.12)", color: "#34d399", border: "1px solid rgba(52,211,153,0.28)" }
                              : { background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.45)", border: "1px solid rgba(255,255,255,0.08)" }),
                          }}>
                            {lesson.completed ? "✓" : idx + 1}
                          </div>

                          {/* Title */}
                          <p style={{
                            flex: 1, fontSize: "0.82rem", fontWeight: 500,
                            color: lesson.completed ? "rgba(255,255,255,0.45)" : "#fff",
                            textDecoration: lesson.completed ? "line-through" : "none",
                            overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                          }}>{lesson.title}</p>

                          {lessonTypeBadge(lesson.type)}

                          <span style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.35)", flexShrink: 0 }}>
                            {lesson.duration}
                          </span>

                          {!lesson.completed && (
                            <button style={{
                              fontSize: "0.65rem", fontWeight: 700, flexShrink: 0,
                              padding: "5px 14px", borderRadius: 100, cursor: "pointer",
                              background: `${course.accent}1a`, color: course.accent,
                              border: `1px solid ${course.accent}40`,
                              transition: "background 0.2s",
                            }}>
                              {week.lessons.filter(l => !l.completed).length === weekTotal && idx === 0 ? "Start" : "Resume"}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 10 }}>
          {!done ? (
            <Link
              href="/course-video"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "12px 26px", borderRadius: 100,
                background: course.accent, color: "#fff",
                border: "none", cursor: "pointer", fontSize: "0.84rem", fontWeight: 700,
                transition: "opacity 0.2s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.85"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; }}
            >
              ▶ Continue Learning
            </Link>
          ) : (
            <button style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "12px 26px", borderRadius: 100,
              background: "#10b981", color: "#fff",
              border: "none", cursor: "pointer", fontSize: "0.84rem", fontWeight: 700,
              transition: "background 0.2s",
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#34d399"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#10b981"; }}
            >
              🎓 Download Certificate
            </button>
          )}
          <button style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "12px 26px", borderRadius: 100,
            background: "transparent", color: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(255,255,255,0.15)", cursor: "pointer", fontSize: "0.84rem", fontWeight: 500,
            transition: "border-color 0.2s, color 0.2s",
          }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.borderColor = "rgba(255,255,255,0.35)";
              el.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.borderColor = "rgba(255,255,255,0.15)";
              el.style.color = "rgba(255,255,255,0.7)";
            }}
          >
            Course Resources
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function MyCoursesPage() {
  const [selectedId, setSelectedId] = useState<string>(COURSES[0].id);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const selectedCourse = useMemo(
    () => COURSES.find(c => c.id === selectedId) ?? COURSES[0],
    [selectedId]
  );

  const filtered = useMemo(() => {
    if (filter === "active")    return COURSES.filter(c => c.completedLessons < c.totalLessons);
    if (filter === "completed") return COURSES.filter(c => c.completedLessons === c.totalLessons);
    return COURSES;
  }, [filter]);

  const totalCompleted   = COURSES.reduce((a, c) => a + c.completedLessons, 0);
  const totalLessons     = COURSES.reduce((a, c) => a + c.totalLessons, 0);
  const overallPct       = Math.round((totalCompleted / totalLessons) * 100);
  const completedCourses = COURSES.filter(c => c.completedLessons === c.totalLessons).length;

  const summaryStats = [
    { label: "Enrolled",  value: String(COURSES.length) },
    { label: "Completed", value: `${completedCourses}/${COURSES.length}` },
    { label: "Progress",  value: `${overallPct}%` },
    { label: "Lessons",   value: `${totalCompleted}/${totalLessons}` },
  ];

  return (
    <div style={{ position: "relative", minHeight: "100vh", color: "#fff", overflowX: "hidden" }}>

      {/* Aurora */}
      <div
        aria-hidden
        style={{
          pointerEvents: "none", position: "absolute", inset: 0, zIndex: 0,
          background:
            "radial-gradient(ellipse 55% 48% at 14% 20%, rgba(167,139,250,0.14) 0%, transparent 62%)," +
            "radial-gradient(ellipse 62% 52% at 86% 78%, rgba(96,208,240,0.09) 0%, transparent 58%)," +
            "radial-gradient(ellipse 38% 30% at 56% 4%,  rgba(139,92,246,0.07) 0%, transparent 54%)",
        }}
      />
      <div
        aria-hidden
        style={{
          pointerEvents: "none", position: "absolute", inset: 0, zIndex: 0,
          opacity: 0.035,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.55) 1px, transparent 1px)",
          backgroundSize: "100% 56px",
        }}
      />

      {/* Content – push below fixed navbar */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1400, margin: "0 auto", padding: "100px 40px 80px" }}>

        {/* Page header */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <div style={{ width: 28, height: 1, background: "#a78bfa" }} />
          <span style={{ fontSize: "0.62rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a78bfa", fontWeight: 600 }}>
            Learning Dashboard
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 36 }}>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2.2rem, 5vw, 3.8rem)", letterSpacing: "-0.02em", lineHeight: 1.05 }}>
            My <span style={{ color: "#a78bfa" }}>Courses</span>
          </h1>
          <Link
            href="/course"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "10px 22px", borderRadius: 100,
              border: "1px solid rgba(167,139,250,0.35)", color: "#c4b5fd",
              fontSize: "0.82rem", fontWeight: 500, textDecoration: "none",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "#a78bfa";
              el.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "rgba(167,139,250,0.35)";
              el.style.color = "#c4b5fd";
            }}
          >
            + Explore More
          </Link>
        </div>

        {/* Summary stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 32 }}>
          {summaryStats.map(({ label, value }) => (
            <div key={label} style={{
              borderRadius: 18, border: "1px solid rgba(255,255,255,0.07)",
              background: "rgba(255,255,255,0.03)", padding: "18px 20px",
            }}>
              <p style={{ fontSize: "0.62rem", textTransform: "uppercase", letterSpacing: "0.18em", color: "rgba(255,255,255,0.38)", marginBottom: 6 }}>{label}</p>
              <p style={{ fontWeight: 700, fontSize: "1.6rem", color: "#fff" }}>{value}</p>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
          {(["all", "active", "completed"] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                fontSize: "0.76rem", fontWeight: 600,
                padding: "8px 18px", borderRadius: 100, cursor: "pointer",
                textTransform: "capitalize",
                ...(filter === f
                  ? { background: "#7c3aed", border: "1px solid #7c3aed", color: "#fff" }
                  : { background: "transparent", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)" }),
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                if (filter !== f) {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.borderColor = "rgba(255,255,255,0.25)";
                  el.style.color = "#fff";
                }
              }}
              onMouseLeave={(e) => {
                if (filter !== f) {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.borderColor = "rgba(255,255,255,0.1)";
                  el.style.color = "rgba(255,255,255,0.5)";
                }
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Two-column layout */}
        <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 20, alignItems: "start" }}>

          {/* Left: course list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filtered.length === 0 && (
              <p style={{ fontSize: "0.84rem", color: "rgba(255,255,255,0.4)", textAlign: "center", padding: "32px 0" }}>
                No courses match this filter.
              </p>
            )}
            {filtered.map(course => (
              <CourseCard
                key={course.id}
                course={course}
                selected={selectedId === course.id}
                onSelect={setSelectedId}
              />
            ))}
          </div>

          {/* Right: course detail */}
          <div style={{ position: "sticky", top: 100 }}>
            <CourseDetail course={selectedCourse} />
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .mc-two-col { grid-template-columns: 1fr !important; }
          .mc-stats   { grid-template-columns: repeat(2,1fr) !important; }
          .mc-detail-sticky { position: static !important; }
        }
        @media (max-width: 600px) {
          .mc-stats { grid-template-columns: repeat(2,1fr) !important; }
          .mc-content { padding: 90px 18px 60px !important; }
        }
      `}</style>
    </div>
  );
}