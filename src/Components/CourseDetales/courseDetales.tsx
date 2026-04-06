"use client";

import Link from "next/link";
import { useState } from "react";
import { ALL_COURSES, type Course } from "@/Components/AllCourses/courses";

// ─── Types ────────────────────────────────────────────────────────────────────

type LessonType = "video" | "quiz" | "project" | "reading";

type Lesson = {
  id: string;
  title: string;
  duration: string;
  type: LessonType;
  preview: boolean;
};

type Section = {
  title: string;
  duration: string;
  lessons: Lesson[];
};

type Review = {
  name: string;
  initials: string;
  rating: number;
  date: string;
  text: string;
};

// ─── Mock Curriculum ─────────────────────────────────────────────────────────

const CURRICULUMS: Record<string, Section[]> = {
  "ai-engineering-claude-api": [
    {
      title: "Week 1 — Foundations of LLMs", duration: "3h 20m",
      lessons: [
        { id: "l1", title: "What are Large Language Models?", duration: "28 min", type: "video", preview: true },
        { id: "l2", title: "The Claude API — your first call", duration: "34 min", type: "video", preview: true },
        { id: "l3", title: "Prompting fundamentals", duration: "41 min", type: "video", preview: false },
        { id: "l4", title: "Quiz: LLM Basics", duration: "15 min", type: "quiz", preview: false },
        { id: "l5", title: "Reading: The Transformer Architecture", duration: "20 min", type: "reading", preview: false },
      ],
    },
    {
      title: "Week 2 — Prompt Engineering", duration: "2h 45m",
      lessons: [
        { id: "l6", title: "Chain-of-thought & few-shot prompting", duration: "38 min", type: "video", preview: false },
        { id: "l7", title: "System prompts in depth", duration: "29 min", type: "video", preview: false },
        { id: "l8", title: "Project: Build a prompt library", duration: "55 min", type: "project", preview: false },
        { id: "l9", title: "Quiz: Prompt Engineering", duration: "20 min", type: "quiz", preview: false },
      ],
    },
    {
      title: "Week 3 — RAG & Embeddings", duration: "3h 10m",
      lessons: [
        { id: "l10", title: "Vector databases explained", duration: "32 min", type: "video", preview: false },
        { id: "l11", title: "Building RAG pipelines", duration: "47 min", type: "video", preview: false },
        { id: "l12", title: "Chunking strategies that actually work", duration: "26 min", type: "video", preview: false },
        { id: "l13", title: "Project: Build a doc Q&A system", duration: "65 min", type: "project", preview: false },
      ],
    },
    {
      title: "Week 4 — Agents & Tool Use", duration: "4h 20m",
      lessons: [
        { id: "l14", title: "Tool use & function calling", duration: "44 min", type: "video", preview: false },
        { id: "l15", title: "Building autonomous agents", duration: "52 min", type: "video", preview: false },
        { id: "l16", title: "Memory systems for agents", duration: "38 min", type: "video", preview: false },
        { id: "l17", title: "Capstone: Ship an AI agent", duration: "90 min", type: "project", preview: false },
      ],
    },
  ],
};

const defaultCurriculum = (course: Course): Section[] => [
  {
    title: "Section 1 — Getting Started", duration: "2h 30m",
    lessons: [
      { id: "d1", title: `Introduction to ${course.title}`, duration: "25 min", type: "video", preview: true },
      { id: "d2", title: "Setup and environment", duration: "18 min", type: "video", preview: true },
      { id: "d3", title: "Core concepts overview", duration: "32 min", type: "video", preview: false },
      { id: "d4", title: "Quiz: Foundations", duration: "15 min", type: "quiz", preview: false },
    ],
  },
  {
    title: "Section 2 — Core Skills", duration: "4h 00m",
    lessons: [
      { id: "d5", title: "Deep dive: Module 1", duration: "45 min", type: "video", preview: false },
      { id: "d6", title: "Deep dive: Module 2", duration: "50 min", type: "video", preview: false },
      { id: "d7", title: "Hands-on project", duration: "60 min", type: "project", preview: false },
    ],
  },
  {
    title: "Section 3 — Advanced & Capstone", duration: "5h 30m",
    lessons: [
      { id: "d8", title: "Advanced patterns", duration: "55 min", type: "video", preview: false },
      { id: "d9", title: "Production best practices", duration: "40 min", type: "video", preview: false },
      { id: "d10", title: "Capstone project", duration: "90 min", type: "project", preview: false },
    ],
  },
];

const MOCK_REVIEWS: Review[] = [
  { name: "Alex Kim", initials: "AK", rating: 5, date: "Mar 2026", text: "Best AI course I've taken. Sarah explains complex concepts clearly and the projects are genuinely useful. Shipped my first AI product two weeks after finishing." },
  { name: "Fatima Al-Hassan", initials: "FA", rating: 5, date: "Feb 2026", text: "The RAG section alone is worth the price. I went from zero to building a production RAG pipeline in a week." },
  { name: "Tom Beranek", initials: "TB", rating: 4, date: "Feb 2026", text: "Excellent depth on agents and tool use. Would love more content on evaluation and testing. Still, highly recommended." },
  { name: "Yuki Tanaka", initials: "YT", rating: 5, date: "Jan 2026", text: "I've done 10+ online courses. This one stands out because everything is built for real-world use, not toys." },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function Stars({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width={size} height={size} viewBox="0 0 10 10"
          fill={i <= Math.round(rating) ? "#f59e0b" : "rgba(255,255,255,0.15)"}>
          <path d="M5 0.5l1.2 2.5 2.8.4-2 2 .5 2.8L5 7l-2.5 1.2.5-2.8-2-2 2.8-.4z" />
        </svg>
      ))}
    </span>
  );
}

const LESSON_TYPE_MAP: Record<LessonType, { label: string; color: string; bg: string; border: string; icon: string }> = {
  video: { label: "VIDEO", color: "#60a5fa", bg: "rgba(96,165,250,0.08)", border: "rgba(96,165,250,0.25)", icon: "▶" },
  quiz: { label: "QUIZ", color: "#facc15", bg: "rgba(250,204,21,0.08)", border: "rgba(250,204,21,0.25)", icon: "?" },
  project: { label: "PROJECT", color: "#fb923c", bg: "rgba(251,146,60,0.08)", border: "rgba(251,146,60,0.25)", icon: "◈" },
  reading: { label: "READ", color: "#a78bfa", bg: "rgba(167,139,250,0.08)", border: "rgba(167,139,250,0.25)", icon: "≡" },
};

function LessonRow({ lesson }: { lesson: Lesson }) {
  const s = LESSON_TYPE_MAP[lesson.type];
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12,
      padding: "12px 20px",
      borderBottom: "1px solid rgba(255,255,255,0.04)",
      transition: "background 0.2s",
    }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.02)"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}
    >
      {/* Icon bubble */}
      <div style={{
        width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "0.65rem", background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      }}>{s.icon}</div>

      {/* Title */}
      <span style={{ flex: 1, fontSize: "0.82rem", color: "rgba(255,255,255,0.75)" }}>{lesson.title}</span>

      {/* Preview badge */}
      {lesson.preview && (
        <span style={{
          fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.1em",
          padding: "2px 10px", borderRadius: 100,
          color: "#c4b5fd", background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.3)",
        }}>Preview</span>
      )}

      {/* Type badge */}
      <span style={{
        fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.08em",
        padding: "2px 10px", borderRadius: 4, flexShrink: 0,
        color: s.color, background: s.bg, border: `1px solid ${s.border}`,
      }}>{s.label}</span>

      {/* Duration */}
      <span style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.3)", flexShrink: 0, minWidth: 48, textAlign: "right" }}>
        {lesson.duration}
      </span>
    </div>
  );
}

// ─── Enroll Card ──────────────────────────────────────────────────────────────

function EnrollCard({ course, discount }: { course: Course; discount: number }) {
  return (
    <div style={{
      borderRadius: 20, border: "1px solid rgba(255,255,255,0.1)",
      background: "rgba(10,8,24,0.95)", overflow: "hidden",
      boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
    }}>
      {/* Mini thumbnail */}
      <div style={{
        height: 180, display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden",
        background: course.gradient,
      }}>
        {/* Fill image */}
        <img
          src="/course-thumbnail.png"
          alt={course.title}
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center",
          }}
        />
        {/* gradient overlay so the emoji stays readable */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)" }} />
        {/* accent glow */}
        <div style={{
          position: "absolute", width: 100, height: 100, borderRadius: "50%",
          background: `radial-gradient(circle, ${course.accent}55, transparent 70%)`,
          filter: "blur(18px)",
        }} />
        <span style={{ fontSize: "3.5rem", position: "relative", zIndex: 1, userSelect: "none" }}>
          {course.thumbnail}
        </span>
      </div>

      <div style={{ padding: "22px 22px 20px" }}>
        {/* Price */}
        <div style={{ marginBottom: 18 }}>
          {course.isFree ? (
            <span style={{ fontWeight: 800, fontSize: "2rem", color: "#34d399" }}>Free</span>
          ) : (
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontWeight: 800, fontSize: "2rem", color: "#fff" }}>${course.price}</span>
              <span style={{ fontSize: "1rem", color: "rgba(255,255,255,0.3)", textDecoration: "line-through" }}>
                ${course.originalPrice}
              </span>
              {discount > 0 && (
                <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#34d399" }}>{discount}% off</span>
              )}
            </div>
          )}
          {!course.isFree && (
            <p style={{ fontSize: "0.68rem", color: "#f87171", marginTop: 4, fontWeight: 500 }}>⏰ Limited time offer</p>
          )}
        </div>

        {/* CTA buttons */}
        <button
          style={{
            width: "100%", padding: "13px 0", borderRadius: 100, border: "none",
            fontWeight: 700, fontSize: "0.88rem", color: "#fff", cursor: "pointer",
            background: course.accent, marginBottom: 10, transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.85"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
        >
          {course.isLive ? "Reserve Your Seat →" : course.isFree ? "Enroll for Free →" : "Enroll Now →"}
        </button>
        <button
          style={{
            width: "100%", padding: "12px 0", borderRadius: 100,
            fontWeight: 500, fontSize: "0.84rem", color: "rgba(255,255,255,0.65)", cursor: "pointer",
            background: "transparent", border: "1px solid rgba(255,255,255,0.15)", marginBottom: 10,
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
            el.style.color = "rgba(255,255,255,0.65)";
          }}
        >Try Free Preview</button>

        <p style={{ textAlign: "center", fontSize: "0.65rem", color: "rgba(255,255,255,0.25)", marginBottom: 20 }}>
          30-day money-back guarantee
        </p>

        {/* Includes */}
        <div style={{ paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <p style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 12 }}>
            This course includes
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              `⏱  ${course.duration} on-demand video`,
              `📚  ${course.totalLessons} lessons`,
              `◈  ${course.totalProjects} hands-on projects`,
              `🌐  ${course.language} language`,
              course.certificate ? "🎓  Certificate of completion" : "",
              "📱  Access on mobile & desktop",
              "♾   Full lifetime access",
            ].filter(Boolean).map((item, i) => (
              <p key={i} style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.5)" }}>{item}</p>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <p style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", marginBottom: 10 }}>
            Topics
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {course.tags.map(t => (
              <span key={t} style={{
                fontSize: "0.62rem", padding: "3px 10px", borderRadius: 100,
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
                color: "rgba(255,255,255,0.45)",
              }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Share / Gift */}
        <div style={{ marginTop: 16, display: "flex", justifyContent: "center", gap: 24 }}>
          {["Share", "Gift this course"].map(label => (
            <button key={label} style={{
              fontSize: "0.72rem", color: "rgba(255,255,255,0.38)", background: "none",
              border: "none", cursor: "pointer", transition: "color 0.2s",
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.7)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.38)"; }}
            >{label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function CourseDetailPage({ params }: { params: { slug: string } }) {
  const course = ALL_COURSES.find(c => c.slug === params.slug) ?? ALL_COURSES[0];
  const curriculum = CURRICULUMS[course.slug] ?? defaultCurriculum(course);

  const [openSections, setOpenSections] = useState<Set<number>>(new Set([0]));
  const [showAllReviews, setShowAllReviews] = useState(false);

  const toggleSection = (i: number) => {
    setOpenSections(prev => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  const totalCurriculumLessons = curriculum.reduce((a, s) => a + s.lessons.length, 0);
  const discount = course.originalPrice > 0
    ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
    : 0;

  const whatYouLearn = [
    `Build production-ready ${course.category} applications from scratch`,
    "Understand core architecture and design patterns used in industry",
    "Ship real projects you can add to your portfolio",
    "Debug, optimize, and deploy with confidence",
    "Apply advanced techniques used by top engineers",
    `Master the tools: ${course.tags.slice(0, 3).join(", ")}`,
  ];

  const requirements = [
    "Basic computer literacy — no prior coding required for beginner courses",
    "A laptop or desktop computer (Mac, Windows, or Linux)",
    course.level !== "Beginner" ? "Familiarity with programming concepts" : "Curiosity and willingness to learn",
    "Free accounts for the tools used (setup covered in Lesson 2)",
  ];

  return (
    <div style={{ position: "relative", minHeight: "100vh", color: "#fff", overflowX: "hidden" }}>

      {/* Aurora */}
      <div aria-hidden style={{
        pointerEvents: "none", position: "absolute", inset: 0, zIndex: 0,
        background:
          "radial-gradient(ellipse 60% 50% at 10% 15%, rgba(167,139,250,0.14) 0%, transparent 60%)," +
          "radial-gradient(ellipse 50% 45% at 90% 85%, rgba(96,208,240,0.08) 0%, transparent 55%)",
      }} />

      {/* ── Hero Banner ── */}
      <div style={{ position: "relative", overflow: "hidden", background: course.gradient }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.62)" }} />
        <div aria-hidden style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "100% 52px",
        }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto", padding: "110px 40px 48px" }}>
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.72rem", color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>
            <Link href="/" style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.7)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.4)"; }}
            >Home</Link>
            <span style={{ color: "rgba(255,255,255,0.25)" }}>/</span>
            <Link href="/course" style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.7)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.4)"; }}
            >Courses</Link>
            <span style={{ color: "rgba(255,255,255,0.25)" }}>/</span>
            <span style={{ color: "rgba(255,255,255,0.6)" }}>{course.title}</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 40, alignItems: "start" }}>
            {/* Left */}
            <div>
              {/* Badges */}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
                <span style={{
                  fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
                  padding: "4px 12px", borderRadius: 100,
                  color: course.accent, background: `${course.accent}28`, border: `1px solid ${course.accent}55`,
                }}>{course.category}</span>
                {course.isBestseller && (
                  <span style={{
                    fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                    padding: "4px 12px", borderRadius: 100,
                    color: "#fde68a", background: "rgba(251,191,36,0.18)", border: "1px solid rgba(251,191,36,0.4)",
                  }}>Bestseller</span>
                )}
                {course.isNew && (
                  <span style={{
                    fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                    padding: "4px 12px", borderRadius: 100,
                    color: "#6ee7b7", background: "rgba(52,211,153,0.18)", border: "1px solid rgba(52,211,153,0.4)",
                  }}>New</span>
                )}
                {course.isLive && (
                  <span style={{
                    fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                    padding: "4px 12px", borderRadius: 100, display: "inline-flex", alignItems: "center", gap: 6,
                    color: "#fca5a5", background: "rgba(248,113,113,0.18)", border: "1px solid rgba(248,113,113,0.4)",
                  }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#f87171" }} />
                    Live Cohort
                  </span>
                )}
              </div>

              <h1 style={{
                fontFamily: "'Syne', sans-serif", fontWeight: 800,
                fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", lineHeight: 1.1,
                color: "#fff", marginBottom: 12, letterSpacing: "-0.02em",
              }}>{course.title}</h1>

              <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.75, marginBottom: 20, maxWidth: 640 }}>
                {course.description}
              </p>

              {/* Rating row */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
                <span style={{ fontWeight: 700, fontSize: "1rem", color: "#f59e0b" }}>{course.rating}</span>
                <Stars rating={course.rating} size={14} />
                <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>
                  ({course.reviewCount.toLocaleString()} reviews)
                </span>
                <span style={{ color: "rgba(255,255,255,0.2)" }}>·</span>
                <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>
                  {course.studentsEnrolled.toLocaleString()} students
                </span>
              </div>

              {/* Instructor pill */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "0.7rem", fontWeight: 700,
                  background: `${course.accent}28`, color: course.accent, border: `1px solid ${course.accent}50`,
                }}>{course.instructorAvatar}</div>
                <div>
                  <p style={{ fontSize: "0.84rem", fontWeight: 600, color: "#fff" }}>{course.instructor}</p>
                  <p style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.45)" }}>{course.instructorTitle}</p>
                </div>
              </div>

              {/* Meta row */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px", fontSize: "0.75rem", color: "rgba(255,255,255,0.45)" }}>
                {[
                  `🕐 ${course.duration} of content`,
                  `📚 ${course.totalLessons} lessons`,
                  `◈ ${course.totalProjects} projects`,
                  `🌐 ${course.language}`,
                  `📅 Updated ${course.lastUpdated}`,
                  course.certificate ? "🎓 Certificate" : "",
                ].filter(Boolean).map((m, i) => <span key={i}>{m}</span>)}
              </div>
              {/* What you'll learn */}
              <section style={{ marginTop: 40 }}>
                <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.2rem", color: "#fff", marginBottom: 18 }}>
                  What you&apos;ll learn
                </h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {whatYouLearn.map((item, i) => (
                    <div key={i} style={{
                      display: "flex", alignItems: "flex-start", gap: 12,
                      borderRadius: 14, border: "1px solid rgba(255,255,255,0.1)",
                      background: "rgba(0,0,0,0.45)", padding: "12px 16px",
                    }}>
                      <span style={{ color: "#a78bfa", flexShrink: 0, marginTop: 2, fontSize: "0.84rem" }}>✓</span>
                      <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.65 }}>{item}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>


            {/* Right — desktop enroll card in hero */}
            <div style={{ position: "sticky", top: 100 }}>
              <EnrollCard course={course} discount={discount} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto", padding: "48px 40px 100px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 40, alignItems: "start" }}>

          {/* ── LEFT column ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>



            {/* Requirements */}
            <section>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.2rem", color: "#fff", marginBottom: 14 }}>
                Requirements
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {requirements.map((r, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <span style={{ color: "rgba(255,255,255,0.3)", flexShrink: 0, marginTop: 2 }}>→</span>
                    <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{r}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Curriculum */}
            <section>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.2rem", color: "#fff", marginBottom: 6 }}>
                Course Curriculum
              </h2>
              <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)", marginBottom: 20 }}>
                {curriculum.length} sections · {totalCurriculumLessons} lessons · {course.duration} total
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {curriculum.map((section, si) => {
                  const isOpen = openSections.has(si);
                  return (
                    <div key={si} style={{
                      borderRadius: 16, border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden",
                    }}>
                      <button
                        onClick={() => toggleSection(si)}
                        style={{
                          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                          padding: "16px 20px", background: "rgba(255,255,255,0.02)",
                          border: "none", cursor: "pointer", textAlign: "left", transition: "background 0.2s",
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.04)"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.02)"; }}
                      >
                        <div>
                          <p style={{ fontWeight: 600, fontSize: "0.88rem", color: "#fff" }}>{section.title}</p>
                          <p style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.38)", marginTop: 3 }}>
                            {section.lessons.length} lessons · {section.duration}
                          </p>
                        </div>
                        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "1.1rem", marginLeft: 16 }}>
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                          {section.lessons.map(l => <LessonRow key={l.id} lesson={l} />)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Instructor Bio */}
            <section>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.2rem", color: "#fff", marginBottom: 18 }}>
                Your Instructor
              </h2>
              <div style={{
                borderRadius: 20, border: "1px solid rgba(255,255,255,0.07)",
                background: "rgba(255,255,255,0.02)", padding: 24,
              }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 16 }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: "50%", flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.1rem", fontWeight: 700,
                    background: `${course.accent}25`, color: course.accent, border: `1px solid ${course.accent}45`,
                  }}>{course.instructorAvatar}</div>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#fff", marginBottom: 3 }}>
                      {course.instructor}
                    </h3>
                    <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.45)", marginBottom: 10 }}>
                      {course.instructorTitle}
                    </p>
                    <div style={{ display: "flex", gap: 20, fontSize: "0.7rem", color: "rgba(255,255,255,0.4)" }}>
                      <span>⭐ {course.rating} rating</span>
                      <span>👥 {course.studentsEnrolled.toLocaleString()} students</span>
                      <span>🎓 {ALL_COURSES.filter(c => c.instructor === course.instructor).length} courses</span>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.8 }}>
                  {course.instructor} is an industry practitioner with years of hands-on experience building AI systems
                  at scale. Their teaching philosophy is simple: learn by shipping real products. Every course ends with
                  students having built something they can show to the world — not just watched videos.
                </p>
              </div>
            </section>

            {/* Reviews */}
            <section>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.2rem", color: "#fff", marginBottom: 20 }}>
                Student Reviews
              </h2>

              {/* Overall rating */}
              <div style={{ display: "flex", alignItems: "center", gap: 28, marginBottom: 28, flexWrap: "wrap" }}>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontWeight: 800, fontSize: "3.5rem", color: "#fff", lineHeight: 1 }}>{course.rating}</p>
                  <Stars rating={course.rating} size={16} />
                  <p style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.35)", marginTop: 4 }}>Course Rating</p>
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                  {[5, 4, 3, 2, 1].map(star => {
                    const pct = star === 5 ? 72 : star === 4 ? 20 : star === 3 ? 6 : 1;
                    return (
                      <div key={star} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ flex: 1, height: 5, borderRadius: 100, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                          <div style={{ height: "100%", borderRadius: 100, background: "rgba(251,191,36,0.6)", width: `${pct}%` }} />
                        </div>
                        <span style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.4)", width: 12, textAlign: "right" }}>{star}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Review cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {(showAllReviews ? MOCK_REVIEWS : MOCK_REVIEWS.slice(0, 2)).map((r, i) => (
                  <div key={i} style={{
                    borderRadius: 16, border: "1px solid rgba(255,255,255,0.07)",
                    background: "rgba(255,255,255,0.02)", padding: 20,
                  }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "0.65rem", fontWeight: 700,
                        background: "rgba(167,139,250,0.15)", color: "#c4b5fd",
                        border: "1px solid rgba(167,139,250,0.3)",
                      }}>{r.initials}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                          <p style={{ fontWeight: 600, fontSize: "0.88rem", color: "#fff" }}>{r.name}</p>
                          <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.35)" }}>{r.date}</span>
                        </div>
                        <Stars rating={r.rating} size={11} />
                      </div>
                    </div>
                    <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.75 }}>{r.text}</p>
                  </div>
                ))}
              </div>

              {!showAllReviews && (
                <button
                  onClick={() => setShowAllReviews(true)}
                  style={{
                    marginTop: 14, fontSize: "0.78rem", color: "#a78bfa",
                    background: "none", border: "none", cursor: "pointer", transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#c4b5fd"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#a78bfa"; }}
                >
                  Show all {course.reviewCount.toLocaleString()} reviews →
                </button>
              )}
            </section>
          </div>

          {/* ── RIGHT — sticky enroll card ──
          <div style={{ position: "sticky", top: 100 }}>
            <EnrollCard course={course} discount={discount} />
          </div> */}
        </div>
      </div>

      {/* Mobile sticky bottom bar */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 50,
        borderTop: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(0,0,0,0.92)", backdropFilter: "blur(20px)",
        padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
      }}>
        <div>
          {course.isFree ? (
            <span style={{ fontWeight: 800, fontSize: "1.3rem", color: "#34d399" }}>Free</span>
          ) : (
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontWeight: 800, fontSize: "1.3rem", color: "#fff" }}>${course.price}</span>
              <span style={{ fontSize: "0.84rem", color: "rgba(255,255,255,0.3)", textDecoration: "line-through" }}>
                ${course.originalPrice}
              </span>
            </div>
          )}
        </div>
        <button style={{
          flex: 1, maxWidth: 280, padding: "12px 0", borderRadius: 100, border: "none",
          fontWeight: 700, fontSize: "0.88rem", color: "#fff", cursor: "pointer",
          background: course.accent, transition: "opacity 0.2s",
        }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.85"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
        >
          {course.isLive ? "Reserve Seat →" : "Enroll Now →"}
        </button>
      </div>

      {/* Responsive tweaks */}
      <style>{`
        @media (max-width: 1024px) {
          .cd-grid { grid-template-columns: 1fr !important; }
          .cd-hero-grid { grid-template-columns: 1fr !important; }
          .cd-enroll-right { display: none !important; }
          .cd-learn-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .cd-content { padding: 100px 18px 90px !important; }
          .cd-body { padding: 32px 18px 100px !important; }
        }
      `}</style>
    </div>
  );
}