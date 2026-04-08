"use client";

import { useMemo, useState } from "react";
import {
  Search,
  NotebookPen,
  Zap,
  ClipboardList,
  Check,
  X,
  Play,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Loader2,
  Copy,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type LessonItem = {
  id: string;
  title: string;
  duration: string;
  done: boolean;
  type?: "video" | "quiz" | "assignment";
  videoSrc?: string;
};

type ModuleItem = {
  id: string;
  title: string;
  totalTime: string;
  progressText: string;
  lessons: LessonItem[];
  hasQuiz?: boolean;
  hasAssignment?: boolean;
};

type MilestoneItem = {
  id: string;
  title: string;
  progressText: string;
  modules: ModuleItem[];
};

// ─── Data ────────────────────────────────────────────────────────────────────

const MILESTONES: MilestoneItem[] = [
  {
    id: "ms-1",
    title: "Milestone 1: Prisma Foundations",
    progressText: "2/2 Modules",
    modules: [
      {
        id: "m22",
        title: "Module 22: Prisma ORM Fundamentals",
        totalTime: "1h 31m",
        progressText: "11/11",
        hasQuiz: true,
        lessons: [
          { id: "l22-1", title: "Prisma Schema Overview", duration: "8 min", done: true },
          { id: "l22-2", title: "Define Models & Relations", duration: "10 min", done: true },
          { id: "l22-q", title: "Quiz Module 22", duration: "", done: true, type: "quiz" },
        ],
      },
      {
        id: "m22b",
        title: "Module 22.1: Prisma Query Basics",
        totalTime: "42m",
        progressText: "6/6",
        hasQuiz: true,
        hasAssignment: true,
        lessons: [
          { id: "l22b-1", title: "Find & Filter Data with Prisma", duration: "11 min", done: true },
          { id: "l22b-2", title: "Pagination and Sorting", duration: "9 min", done: true },
          { id: "l22b-q", title: "Quiz Module 22.1", duration: "", done: true, type: "quiz" },
          { id: "l22b-a", title: "Assignment 22.1", duration: "", done: false, type: "assignment" },
        ],
      },
    ],
  },
  {
    id: "ms-2",
    title: "Milestone 2: Blog App System Design",
    progressText: "1/2 Modules",
    modules: [
      {
        id: "m23",
        title: "Module 23: Requirement Analysis, ERD & Project Setup",
        totalTime: "1h 36m",
        progressText: "11/11",
        hasQuiz: true,
        lessons: [
          { id: "l23-1", title: "23-1 Requirement Analysis of the Blog Application", duration: "9 min", done: false },
          { id: "l23-2", title: "23-2 High-Level System Design for the Blog App", duration: "9 min", done: true },
          { id: "l23-3", title: "23-3 Designing the ER Diagram for the Blog App", duration: "15 min", done: true },
          { id: "l23-4", title: "23-4 Understanding Entity Relationships in ERD", duration: "9 min", done: true },
          { id: "l23-q", title: "Quiz Module 23", duration: "", done: false, type: "quiz" },
        ],
      },
      {
        id: "m24",
        title: "Module 24: API Layer and Validation",
        totalTime: "1h 10m",
        progressText: "3/8",
        hasQuiz: true,
        hasAssignment: true,
        lessons: [
          { id: "l24-1", title: "24-1 REST Endpoint Planning", duration: "8 min", done: true },
          { id: "l24-2", title: "24-2 Input Validation Strategy", duration: "12 min", done: false },
          { id: "l24-3", title: "24-3 Error Handling Patterns", duration: "10 min", done: false },
          { id: "l24-q", title: "Quiz Module 24", duration: "", done: false, type: "quiz" },
          { id: "l24-a", title: "Assignment 24", duration: "", done: false, type: "assignment" },
        ],
      },
    ],
  },
  {
    id: "ms-3",
    title: "Milestone 3: Deployment & Optimization",
    progressText: "0/1 Modules",
    modules: [
      {
        id: "m25",
        title: "Module 25: Deploying the Learning Platform",
        totalTime: "54m",
        progressText: "0/7",
        hasQuiz: true,
        hasAssignment: true,
        lessons: [
          { id: "l25-1", title: "25-1 Environment Configuration", duration: "8 min", done: false },
          { id: "l25-2", title: "25-2 Production Build & Deploy", duration: "11 min", done: false },
          { id: "l25-q", title: "Quiz Module 25", duration: "", done: false, type: "quiz" },
          { id: "l25-a", title: "Assignment 25", duration: "", done: false, type: "assignment" },
        ],
      },
    ],
  },
];

// ─── Quiz Data ────────────────────────────────────────────────────────────────

const QUIZ_QUESTIONS = [
  {
    id: "q1",
    question: "What is the primary purpose of Prisma ORM?",
    options: ["A database", "A type-safe database client", "A REST API framework", "A caching layer"],
    correct: 1,
  },
  {
    id: "q2",
    question: "Which file defines your Prisma data models?",
    options: ["prisma.config.ts", "schema.prisma", "models.ts", "database.json"],
    correct: 1,
  },
  {
    id: "q3",
    question: "What command generates the Prisma client?",
    options: ["prisma init", "prisma migrate", "prisma generate", "prisma deploy"],
    correct: 2,
  },
];

// ─── Quiz Section ─────────────────────────────────────────────────────────────

function QuizSection({ moduleTitle }: { moduleTitle: string }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = submitted
    ? QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correct).length
    : 0;

  return (
    <div style={{ padding: "24px 0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: "linear-gradient(135deg, rgba(167,139,250,0.18), rgba(139,92,246,0.10))",
          border: "1px solid rgba(167,139,250,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}><Zap size={16} color="#A78BFA" /></div>
        <div>
          <p style={{ margin: 0, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#e2e8f0" }}>
            Module Quiz
          </p>
          <p style={{ margin: 0, fontSize: "0.75rem", color: "rgba(167,139,250,0.7)" }}>
            {moduleTitle} · {QUIZ_QUESTIONS.length} questions
          </p>
        </div>
        {submitted && (
          <div style={{
            marginLeft: "auto",
            padding: "6px 14px",
            borderRadius: 8,
            background: score === QUIZ_QUESTIONS.length
              ? "rgba(34,197,94,0.15)"
              : score >= 2
              ? "rgba(234,179,8,0.15)"
              : "rgba(239,68,68,0.15)",
            border: `1px solid ${score === QUIZ_QUESTIONS.length ? "rgba(34,197,94,0.4)" : score >= 2 ? "rgba(234,179,8,0.4)" : "rgba(239,68,68,0.4)"}`,
            color: score === QUIZ_QUESTIONS.length ? "#4ade80" : score >= 2 ? "#facc15" : "#f87171",
            fontSize: "0.82rem", fontWeight: 700,
          }}>
            {score}/{QUIZ_QUESTIONS.length} Correct
          </div>
        )}
      </div>

      <div style={{ display: "grid", gap: 16 }}>
        {QUIZ_QUESTIONS.map((q, qi) => (
          <div key={q.id} style={{
            borderRadius: 12,
            border: "1px solid rgba(167,139,250,0.15)",
            background: "rgba(10,5,30,0.5)",
            padding: "18px 20px",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ margin: "0 0 14px", fontFamily: "'Syne', sans-serif", fontSize: "0.92rem", color: "#cbd5e1", fontWeight: 600 }}>
              <span style={{ color: "rgba(167,139,250,0.6)", marginRight: 8 }}>Q{qi + 1}.</span>{q.question}
            </p>
            <div style={{ display: "grid", gap: 8 }}>
              {q.options.map((opt, oi) => {
                const isSelected = answers[q.id] === oi;
                const isCorrect = submitted && oi === q.correct;
                const isWrong = submitted && isSelected && oi !== q.correct;
                return (
                  <button
                    key={oi}
                    type="button"
                    onClick={() => !submitted && setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                    style={{
                      textAlign: "left",
                      padding: "10px 14px",
                      borderRadius: 8,
                      border: isCorrect
                        ? "1px solid rgba(34,197,94,0.6)"
                        : isWrong
                        ? "1px solid rgba(239,68,68,0.6)"
                        : isSelected
                        ? "1px solid rgba(167,139,250,0.5)"
                        : "1px solid rgba(255,255,255,0.08)",
                      background: isCorrect
                        ? "rgba(34,197,94,0.12)"
                        : isWrong
                        ? "rgba(239,68,68,0.12)"
                        : isSelected
                        ? "rgba(167,139,250,0.1)"
                        : "rgba(255,255,255,0.03)",
                      color: isCorrect ? "#4ade80" : isWrong ? "#f87171" : isSelected ? "#c4b5fd" : "#94a3b8",
                      fontSize: "0.86rem",
                      cursor: submitted ? "default" : "pointer",
                      transition: "all 0.15s ease",
                      display: "flex", alignItems: "center", gap: 10,
                    }}
                  >
                    <span style={{
                      width: 22, height: 22, flexShrink: 0, borderRadius: 6,
                      border: isCorrect ? "1px solid #4ade80" : isWrong ? "1px solid #f87171" : isSelected ? "1px solid #c4b5fd" : "1px solid rgba(255,255,255,0.15)",
                      background: isCorrect ? "rgba(34,197,94,0.2)" : isWrong ? "rgba(239,68,68,0.2)" : isSelected ? "rgba(167,139,250,0.2)" : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "0.72rem", fontWeight: 700,
                      color: isCorrect ? "#4ade80" : isWrong ? "#f87171" : isSelected ? "#c4b5fd" : "rgba(255,255,255,0.4)",
                    }}>
                      {isCorrect ? <Check size={12} /> : isWrong ? <X size={12} /> : String.fromCharCode(65 + oi)}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {!submitted ? (
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          style={{
            marginTop: 20, width: "100%", padding: "13px",
            borderRadius: 10, border: "none",
            background: "linear-gradient(135deg, #8B5CF6, #A78BFA)",
            color: "#fff", fontFamily: "'Syne', sans-serif",
            fontSize: "0.92rem", fontWeight: 700, cursor: "pointer",
            letterSpacing: "0.04em",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}>Submit Quiz <ArrowRight size={16} /></span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => { setAnswers({}); setSubmitted(false); }}
          style={{
            marginTop: 20, width: "100%", padding: "13px",
            borderRadius: 10, border: "1px solid rgba(167,139,250,0.3)",
            background: "transparent",
            color: "#A78BFA", fontFamily: "'Syne', sans-serif",
            fontSize: "0.92rem", fontWeight: 700, cursor: "pointer",
          }}
        >
          Retry Quiz
        </button>
      )}
    </div>
  );
}

// ─── Notes Section ────────────────────────────────────────────────────────────

function NotesSection({ lessonTitle, onGenerate }: { lessonTitle: string; onGenerate: () => void }) {
  const [notes, setNotes] = useState("");
  const [generatedNotes, setGeneratedNotes] = useState("");
  const [generating, setGenerating] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    onGenerate();
    await new Promise((r) => setTimeout(r, 1800));
    setGeneratedNotes(
      `## ${lessonTitle}\n\n**Key Concepts:**\n• Prisma schema defines your data models using a declarative syntax\n• Each model maps directly to a database table\n• Relations are defined using @relation decorator\n• Field types include String, Int, Boolean, DateTime, and more\n\n**Important Commands:**\n• \`prisma generate\` — generates the typed client\n• \`prisma migrate dev\` — creates and applies migrations\n• \`prisma studio\` — opens the visual DB editor\n\n**Best Practices:**\n• Always define an \`id\` field with \`@id\` and \`@default(cuid())\`\n• Use \`@updatedAt\` for automatic timestamp updates\n• Add \`@@index\` for frequently queried fields`
    );
    setGenerating(false);
  };

  return (
    <div style={{ padding: "24px 0" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, rgba(167,139,250,0.15), rgba(99,102,241,0.08))",
            border: "1px solid rgba(167,139,250,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}><NotebookPen size={16} color="#A78BFA" /></div>
          <div>
            <p style={{ margin: 0, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#e2e8f0" }}>
              Lesson Notes
            </p>
            <p style={{ margin: 0, fontSize: "0.75rem", color: "rgba(167,139,250,0.7)" }}>
              Personal notes + AI-generated summary
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleGenerate}
          disabled={generating}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "9px 16px", borderRadius: 9,
            border: "1px solid rgba(167,139,250,0.35)",
            background: generating ? "rgba(167,139,250,0.06)" : "rgba(167,139,250,0.12)",
            color: generating ? "rgba(167,139,250,0.4)" : "#c4b5fd",
            fontSize: "0.82rem", fontWeight: 700, cursor: generating ? "not-allowed" : "pointer",
            fontFamily: "'Syne', sans-serif", letterSpacing: "0.04em",
            whiteSpace: "nowrap",
          }}
        >
          {generating ? (
            <>
              <Loader2 size={14} style={{ animation: "spin 0.8s linear infinite" }} />
              Generating...
            </>
          ) : (
            <><Sparkles size={14} /> Generate AI Notes</>
          )}
        </button>
      </div>

      {generatedNotes && (
        <div style={{
          borderRadius: 12, border: "1px solid rgba(167,139,250,0.18)",
          background: "rgba(167,139,250,0.04)", padding: "18px 20px",
          marginBottom: 16,
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <p style={{ margin: 0, fontSize: "0.76rem", color: "rgba(167,139,250,0.6)", letterSpacing: "0.1em", fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
              <Sparkles size={12} /> AI GENERATED SUMMARY
            </p>
            <button type="button" onClick={() => navigator.clipboard?.writeText(generatedNotes)} style={{
              padding: "4px 10px", borderRadius: 6, display: "flex", alignItems: "center", gap: 4,
              border: "1px solid rgba(167,139,250,0.25)", background: "transparent",
              color: "rgba(167,139,250,0.6)", fontSize: "0.72rem", cursor: "pointer",
            }}>
              <Copy size={12} /> Copy
            </button>
          </div>
          <pre style={{
            margin: 0, fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.8rem", color: "#94a3b8", lineHeight: 1.7,
            whiteSpace: "pre-wrap", wordBreak: "break-word",
          }}>
            {generatedNotes}
          </pre>
        </div>
      )}

      <label style={{ display: "block", fontSize: "0.78rem", color: "rgba(167,139,250,0.6)", letterSpacing: "0.1em", fontWeight: 700, marginBottom: 8 }}>
        YOUR PERSONAL NOTES
      </label>
      <textarea
        value={notes}
        onChange={(e) => { setNotes(e.target.value); setSaved(false); }}
        placeholder="Write your own notes here... Use markdown syntax for formatting."
        style={{
          width: "100%", minHeight: 180, padding: "14px 16px",
          borderRadius: 10, border: "1px solid rgba(167,139,250,0.15)",
          background: "rgba(167,139,250,0.03)", color: "#94a3b8",
          fontFamily: "'JetBrains Mono', monospace", fontSize: "0.84rem",
          lineHeight: 1.7, resize: "vertical", outline: "none",
          boxSizing: "border-box",
        }}
      />
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10, gap: 10 }}>
        {saved && <span style={{ fontSize: "0.78rem", color: "#4ade80", alignSelf: "center" }}>✓ Saved</span>}
        <button
          type="button"
          onClick={() => setSaved(true)}
          style={{
            padding: "8px 20px", borderRadius: 8,
            border: "1px solid rgba(167,139,250,0.35)",
            background: "rgba(167,139,250,0.1)",
            color: "#A78BFA", fontSize: "0.84rem", fontWeight: 700,
            cursor: "pointer", fontFamily: "'Syne', sans-serif",
          }}
        >
          Save Notes
        </button>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function CourseVideoPage() {
  const [openMilestone, setOpenMilestone] = useState<string>("ms-2");
  const [openModule, setOpenModule] = useState<string>("m23");
  const [activeLesson, setActiveLesson] = useState<string>("l23-1");
  const [searchQuery, setSearchQuery] = useState("");
  const [notesBadge, setNotesBadge] = useState(false);

  // Track which quiz is currently visible in the main area
  const [activeQuizModuleId, setActiveQuizModuleId] = useState<string | null>(null);

  const allModules = useMemo(() => MILESTONES.flatMap((ms) => ms.modules), []);

  const currentLesson = useMemo(() => {
    for (const mod of allModules) {
      const lesson = mod.lessons.find((l) => l.id === activeLesson);
      if (lesson) return lesson;
    }
    return allModules[0].lessons[0];
  }, [activeLesson, allModules]);

  const currentModule = useMemo(
    () => allModules.find((m) => m.lessons.some((l) => l.id === activeLesson)) ?? allModules[0],
    [activeLesson, allModules]
  );

  const filteredMilestones = useMemo(() => {
    if (!searchQuery.trim()) return MILESTONES;
    const q = searchQuery.toLowerCase();
    return MILESTONES.map((ms) => ({
      ...ms,
      modules: ms.modules.map((mod) => ({
        ...mod,
        lessons: mod.lessons.filter((l) => l.title.toLowerCase().includes(q)),
      })).filter((mod) => mod.lessons.length > 0),
    })).filter((ms) => ms.modules.length > 0);
  }, [searchQuery]);

  const completedLessons = useMemo(() =>
    allModules.flatMap((m) => m.lessons).filter((l) => l.done && l.type !== "quiz" && l.type !== "assignment").length,
    [allModules]
  );
  const totalLessons = useMemo(() =>
    allModules.flatMap((m) => m.lessons).filter((l) => !l.type || l.type === "video").length,
    [allModules]
  );
  const overallProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  // Is the active item a quiz?
  const isQuizActive = currentLesson.type === "quiz";
  const isAssignmentActive = currentLesson.type === "assignment";
  const currentVideoSrc = currentLesson.videoSrc?.trim() || null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(167,139,250,0.2); border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(167,139,250,0.4); }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse-glow { 0%,100% { box-shadow: 0 0 10px rgba(139,92,246,0.15); } 50% { box-shadow: 0 0 24px rgba(139,92,246,0.3); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .lesson-btn:hover { background: rgba(167,139,250,0.07) !important; }
        .lesson-btn.active { background: linear-gradient(135deg, rgba(139,92,246,0.28), rgba(99,102,241,0.22)) !important; border-color: rgba(167,139,250,0.35) !important; }
        .quiz-row:hover { background: rgba(167,139,250,0.1) !important; }
        .quiz-row.active { background: linear-gradient(135deg, rgba(139,92,246,0.28), rgba(99,102,241,0.22)) !important; border-left-color: #A78BFA !important; }
        .assignment-row:hover { background: rgba(99,102,241,0.1) !important; }
        .assignment-row.active { background: linear-gradient(135deg, rgba(99,102,241,0.28), rgba(167,139,250,0.18)) !important; border-left-color: #818cf8 !important; }
        .nav-prev:hover { background: rgba(255,255,255,0.06) !important; }
        .nav-next:hover { filter: brightness(1.1); }
        .milestone-btn:hover { border-color: rgba(167,139,250,0.3) !important; }
        .module-btn:hover { background: rgba(167,139,250,0.06) !important; }
      `}</style>

      <div style={{
        minHeight: "100vh",
        background: "#0a0514",
        color: "#e2e8f0",
        fontFamily: "'DM Sans', sans-serif",
        padding: "88px 20px 40px",
      }}>
        {/* Ambient bg blobs */}
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          pointerEvents: "none", zIndex: 0, overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: "10%", left: "20%",
            width: 700, height: 700, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)",
          }} />
          <div style={{
            position: "absolute", bottom: "20%", right: "10%",
            width: 500, height: 500, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)",
          }} />
        </div>

        <div style={{ maxWidth: 1240, margin: "0 auto", position: "relative", zIndex: 1 }}>

          {/* Breadcrumb + Overall Progress */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            gap: 16, marginBottom: 18,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: "0.76rem", color: "rgba(167,139,250,0.5)" }}>My Course</span>
              <span style={{ color: "rgba(255,255,255,0.15)" }}>›</span>
              <span style={{ fontSize: "0.76rem", color: "rgba(167,139,250,0.5)" }}>Blog App System Design</span>
              <span style={{ color: "rgba(255,255,255,0.15)" }}>›</span>
              <span style={{ fontSize: "0.76rem", color: "#c4b5fd" }}>
                {currentLesson.title.length > 36 ? currentLesson.title.slice(0, 36) + "..." : currentLesson.title}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "6px 14px", borderRadius: 20,
                border: "1px solid rgba(167,139,250,0.2)",
                background: "rgba(167,139,250,0.06)",
              }}>
                <div style={{ width: 80, height: 5, borderRadius: 999, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                  <div style={{ width: `${overallProgress}%`, height: "100%", background: "linear-gradient(90deg, #8B5CF6, #A78BFA)", borderRadius: 999 }} />
                </div>
                <span style={{ fontSize: "0.76rem", color: "#A78BFA", fontWeight: 700 }}>{overallProgress}%</span>
              </div>
            </div>
          </div>

          {/* Title row */}
          <div style={{ marginBottom: 16, animation: "fadeUp 0.4s ease" }}>
            <p style={{
              margin: "0 0 4px",
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
              fontWeight: 800,
              background: "linear-gradient(90deg, #e2e8f0 30%, #A78BFA 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.01em",
            }}>
              {currentLesson.title}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {isQuizActive ? (
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "3px 10px", borderRadius: 6,
                  border: "1px solid rgba(167,139,250,0.3)",
                  background: "rgba(167,139,250,0.1)",
                  fontSize: "0.72rem", color: "#c4b5fd", fontWeight: 600,
                  letterSpacing: "0.06em",
                }}>
                  <Zap size={11} /> Quiz
                </span>
              ) : isAssignmentActive ? (
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "3px 10px", borderRadius: 6,
                  border: "1px solid rgba(99,102,241,0.3)",
                  background: "rgba(99,102,241,0.1)",
                  fontSize: "0.72rem", color: "#818cf8", fontWeight: 600,
                  letterSpacing: "0.06em",
                }}>
                  <ClipboardList size={11} /> Assignment
                </span>
              ) : (
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "3px 10px", borderRadius: 6,
                  border: "1px solid rgba(167,139,250,0.2)",
                  background: "rgba(167,139,250,0.07)",
                  fontSize: "0.72rem", color: "#c4b5fd", fontWeight: 600,
                  letterSpacing: "0.06em",
                }}>
                  <Play size={10} /> Module {currentModule.id.replace("m", "")}
                </span>
              )}
              <span style={{ fontSize: "0.76rem", color: "rgba(255,255,255,0.3)" }}>
                {currentLesson.duration && `${currentLesson.duration} · `}{currentModule.progressText} lessons completed
              </span>
            </div>
          </div>

          {/* Main layout */}
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 380px", gap: 20, alignItems: "start" }}>

            {/* LEFT: Video / Quiz / Assignment + Notes */}
            <section style={{ minWidth: 0 }}>

              {/* Video player (hidden for quiz/assignment items) */}
              {!isQuizActive && !isAssignmentActive && (
                <>
                  <div style={{
                    borderRadius: 16,
                    border: "1px solid rgba(139,92,246,0.18)",
                    overflow: "hidden",
                    background: "#000",
                    position: "relative",
                    animation: "pulse-glow 4s ease-in-out infinite",
                  }}>
                    {currentVideoSrc ? (
                      <video
                        controls
                        style={{ width: "100%", display: "block", aspectRatio: "16 / 9", background: "#000" }}
                      >
                        <source src={currentVideoSrc} type="video/mp4" />
                      </video>
                    ) : (
                      <div
                        style={{
                          width: "100%",
                          aspectRatio: "16 / 9",
                          display: "grid",
                          placeItems: "center",
                          color: "rgba(255,255,255,0.55)",
                          fontSize: "0.9rem",
                          background: "linear-gradient(135deg, rgba(15,12,28,0.95), rgba(7,5,16,0.95))",
                        }}
                      >
                        Video source is not available for this lesson yet.
                      </div>
                    )}
                    {/* Decorative corners */}
                    <div style={{
                      position: "absolute", top: 10, left: 10,
                      width: 20, height: 20,
                      borderTop: "2px solid rgba(167,139,250,0.5)",
                      borderLeft: "2px solid rgba(167,139,250,0.5)",
                      borderRadius: "4px 0 0 0",
                      pointerEvents: "none",
                    }} />
                    <div style={{
                      position: "absolute", top: 10, right: 10,
                      width: 20, height: 20,
                      borderTop: "2px solid rgba(167,139,250,0.5)",
                      borderRight: "2px solid rgba(167,139,250,0.5)",
                      borderRadius: "0 4px 0 0",
                      pointerEvents: "none",
                    }} />
                  </div>

                  {/* Prev / Next nav */}
                  <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", gap: 10 }}>
                    <button type="button" className="nav-prev" style={{
                      display: "flex", alignItems: "center", gap: 8,
                      borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)",
                      background: "rgba(255,255,255,0.04)",
                      color: "rgba(255,255,255,0.5)",
                      padding: "10px 20px", fontWeight: 600, cursor: "pointer",
                      fontFamily: "'Syne', sans-serif", fontSize: "0.86rem",
                      transition: "all 0.15s",
                    }}>
                      <ArrowLeft size={15} /> Previous
                    </button>
                    <button type="button" className="nav-next" style={{
                      display: "flex", alignItems: "center", gap: 8,
                      borderRadius: 10, border: "none",
                      background: "linear-gradient(135deg, #8B5CF6, #6D28D9)",
                      color: "#fff", padding: "10px 28px",
                      fontWeight: 700, cursor: "pointer",
                      fontFamily: "'Syne', sans-serif", fontSize: "0.86rem",
                      letterSpacing: "0.04em", transition: "all 0.15s",
                    }}>
                      Next Lesson <ArrowRight size={15} />
                    </button>
                  </div>
                </>
              )}

              {/* Quiz Panel — shown when a quiz lesson is active */}
              {isQuizActive && (
                <div style={{
                  borderRadius: 16,
                  border: "1px solid rgba(167,139,250,0.2)",
                  background: "rgba(10,5,30,0.85)",
                  backdropFilter: "blur(16px)",
                  padding: "8px 20px 20px",
                }}>
                  <QuizSection moduleTitle={currentModule.title} />
                </div>
              )}

              {/* Assignment Placeholder — shown when assignment lesson is active */}
              {isAssignmentActive && (
                <div style={{
                  borderRadius: 16,
                  border: "1px solid rgba(99,102,241,0.2)",
                  background: "rgba(10,5,30,0.85)",
                  backdropFilter: "blur(16px)",
                  padding: "40px 24px",
                  textAlign: "center",
                }}>
                  <div style={{ marginBottom: 16, display: "flex", justifyContent: "center" }}><ClipboardList size={48} color="#818cf8" /></div>
                  <p style={{
                    fontFamily: "'Syne', sans-serif", fontWeight: 700,
                    fontSize: "1.2rem", color: "#818cf8", margin: "0 0 10px",
                  }}>
                    Assignment — Coming Soon
                  </p>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.88rem", margin: 0 }}>
                    Assignment submission will be available soon. Stay tuned!
                  </p>
                </div>
              )}

              {/* Notes section (always visible below video/quiz) */}
              <div style={{
                marginTop: 24,
                borderRadius: 16,
                border: "1px solid rgba(167,139,250,0.1)",
                background: "rgba(10,5,30,0.8)",
                backdropFilter: "blur(16px)",
                overflow: "hidden",
              }}>
                <div style={{
                  padding: "14px 20px",
                  borderBottom: "1px solid rgba(167,139,250,0.08)",
                  background: "rgba(167,139,250,0.04)",
                }}>
                  <span style={{
                    fontFamily: "'Syne', sans-serif", fontWeight: 700,
                    fontSize: "0.8rem", color: "#A78BFA",
                    letterSpacing: "0.1em",
                    display: "flex", alignItems: "center", gap: 6,
                  }}>
                    <NotebookPen size={14} /> NOTES
                  </span>
                </div>
                <div style={{ padding: "0 20px 20px" }}>
                  <NotesSection
                    lessonTitle={currentLesson.title}
                    onGenerate={() => setNotesBadge(true)}
                  />
                </div>
              </div>
            </section>

            {/* RIGHT: Sidebar */}
            <aside style={{ minWidth: 0 }}>
              <div style={{
                borderRadius: 16,
                border: "1px solid rgba(139,92,246,0.15)",
                background: "rgba(10,5,25,0.92)",
                backdropFilter: "blur(20px)",
                overflow: "hidden",
              }}>
                {/* Sidebar header */}
                <div style={{
                  padding: "16px 16px 14px",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  background: "rgba(139,92,246,0.04)",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{
                      fontFamily: "'Syne', sans-serif", fontWeight: 700,
                      fontSize: "0.82rem", color: "#A78BFA",
                      letterSpacing: "0.1em",
                    }}>
                      COURSE CONTENT
                    </span>
                    <span style={{ fontSize: "0.76rem", color: "rgba(255,255,255,0.3)" }}>
                      {completedLessons}/{totalLessons} done
                    </span>
                  </div>

                  <div style={{
                    height: 6, borderRadius: 999,
                    background: "rgba(255,255,255,0.08)",
                    overflow: "hidden", marginBottom: 12,
                  }}>
                    <div style={{
                      width: `${overallProgress}%`, height: "100%",
                      background: "linear-gradient(90deg, #8B5CF6, #A78BFA)",
                      borderRadius: 999,
                      transition: "width 0.5s ease",
                    }} />
                  </div>

                  <div style={{ position: "relative" }}>
                    <span style={{
                      position: "absolute", left: 12, top: "50%",
                      transform: "translateY(-50%)",
                      display: "flex", alignItems: "center",
                    }}><Search size={14} color="rgba(255,255,255,0.3)" /></span>
                    <input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search lessons..."
                      style={{
                        width: "100%", paddingLeft: 34, paddingRight: 12,
                        paddingTop: 9, paddingBottom: 9,
                        borderRadius: 9,
                        border: "1px solid rgba(139,92,246,0.18)",
                        background: "rgba(139,92,246,0.05)",
                        color: "#e2e8f0",
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.84rem", outline: "none",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                </div>

                {/* Scrollable milestones */}
                <div style={{ maxHeight: 620, overflowY: "auto", padding: "10px 10px" }}>
                  {filteredMilestones.map((milestone) => {
                    const isMilestoneOpen = openMilestone === milestone.id;
                    const allDone = milestone.modules.every((m) => m.lessons.filter(l => !l.type || l.type === "video").every((l) => l.done));
                    return (
                      <div key={milestone.id} style={{ marginBottom: 8 }}>
                        <button
                          type="button"
                          className="milestone-btn"
                          onClick={() =>
                            setOpenMilestone((prev) => {
                              const next = prev === milestone.id ? "" : milestone.id;
                              if (next && milestone.modules.length > 0) setOpenModule(milestone.modules[0].id);
                              return next;
                            })
                          }
                          style={{
                            width: "100%", textAlign: "left",
                            borderRadius: 10,
                            border: isMilestoneOpen
                              ? "1px solid rgba(139,92,246,0.3)"
                              : "1px solid rgba(255,255,255,0.06)",
                            background: isMilestoneOpen
                              ? "rgba(139,92,246,0.08)"
                              : "rgba(255,255,255,0.02)",
                            color: "#e2e8f0", padding: "11px 13px",
                            cursor: "pointer", transition: "all 0.15s",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                            <div style={{
                              width: 22, height: 22, flexShrink: 0,
                              borderRadius: 6,
                              border: allDone ? "1px solid rgba(34,197,94,0.5)" : "1px solid rgba(167,139,250,0.2)",
                              background: allDone ? "rgba(34,197,94,0.15)" : "rgba(167,139,250,0.06)",
                              display: "flex", alignItems: "center", justifyContent: "center",
                              marginTop: 1,
                            }}>
                              {allDone ? <Check size={12} color="#4ade80" /> : isMilestoneOpen ? <ChevronDown size={12} color="#A78BFA" /> : <ChevronRight size={12} color="#A78BFA" />}
                            </div>
                            <div style={{ minWidth: 0 }}>
                              <p style={{
                                margin: "0 0 3px",
                                fontFamily: "'Syne', sans-serif",
                                fontSize: "0.88rem", fontWeight: 700,
                                color: isMilestoneOpen ? "#c4b5fd" : "#cbd5e1",
                                lineHeight: 1.3,
                              }}>{milestone.title}</p>
                              <p style={{ margin: 0, fontSize: "0.71rem", color: "rgba(255,255,255,0.35)" }}>
                                {milestone.progressText}
                              </p>
                            </div>
                          </div>
                        </button>

                        {isMilestoneOpen && (
                          <div style={{ marginTop: 5, paddingLeft: 6, display: "grid", gap: 5 }}>
                            {milestone.modules.map((mod) => {
                              const isModuleOpen = openModule === mod.id;
                              const [done, total] = mod.progressText.split("/").map(Number);
                              const pct = total > 0 ? (done / total) * 100 : 0;
                              const videoLessons = mod.lessons.filter(l => !l.type || l.type === "video");
                              const quizItems = mod.lessons.filter(l => l.type === "quiz");
                              const assignmentItems = mod.lessons.filter(l => l.type === "assignment");
                              return (
                                <div key={mod.id} style={{
                                  borderRadius: 10, overflow: "hidden",
                                  border: "1px solid rgba(255,255,255,0.06)",
                                }}>
                                  <button
                                    type="button"
                                    className="module-btn"
                                    onClick={() => setOpenModule((prev) => (prev === mod.id ? "" : mod.id))}
                                    style={{
                                      width: "100%", textAlign: "left",
                                      border: "none",
                                      background: isModuleOpen
                                        ? "rgba(139,92,246,0.07)"
                                        : "rgba(255,255,255,0.02)",
                                      color: "#e2e8f0",
                                      padding: "10px 12px",
                                      cursor: "pointer", transition: "background 0.15s",
                                    }}
                                  >
                                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
                                      <p style={{
                                        margin: 0,
                                        fontFamily: "'Syne', sans-serif",
                                        fontSize: "0.82rem", fontWeight: 700,
                                        color: isModuleOpen ? "#c4b5fd" : "#94a3b8",
                                        lineHeight: 1.3,
                                      }}>{mod.title}</p>
                                      <span style={{ display: "flex", color: "rgba(255,255,255,0.25)", flexShrink: 0, marginLeft: 8 }}>
                                        {isModuleOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                      </span>
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                      <div style={{
                                        flex: 1, height: 3, borderRadius: 999,
                                        background: "rgba(255,255,255,0.08)", overflow: "hidden",
                                      }}>
                                        <div style={{
                                          width: `${pct}%`, height: "100%",
                                          background: pct === 100
                                            ? "linear-gradient(90deg, #22c55e, #4ade80)"
                                            : "linear-gradient(90deg, #8B5CF6, #A78BFA)",
                                          borderRadius: 999,
                                        }} />
                                      </div>
                                      <span style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.28)", whiteSpace: "nowrap" }}>
                                        {mod.totalTime} · {mod.progressText}
                                      </span>
                                    </div>
                                  </button>

                                  {isModuleOpen && (
                                    <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                                      {/* Video lessons */}
                                      {videoLessons.map((lesson, li) => {
                                        const isActive = lesson.id === activeLesson;
                                        return (
                                          <button
                                            key={lesson.id}
                                            type="button"
                                            className={`lesson-btn${isActive ? " active" : ""}`}
                                            onClick={() => setActiveLesson(lesson.id)}
                                            style={{
                                              width: "100%", display: "flex", alignItems: "center",
                                              justifyContent: "space-between", gap: 10,
                                              textAlign: "left", cursor: "pointer",
                                              padding: "10px 12px",
                                              background: isActive
                                                ? "linear-gradient(135deg, rgba(139,92,246,0.28), rgba(99,102,241,0.22))"
                                                : "rgba(255,255,255,0.015)",
                                              border: "none",
                                              borderTop: li > 0 ? "1px solid rgba(255,255,255,0.04)" : "none",
                                              borderLeft: isActive ? "2px solid #A78BFA" : "2px solid transparent",
                                              color: "#e2e8f0",
                                              transition: "all 0.15s",
                                            }}
                                          >
                                            <div style={{ display: "flex", alignItems: "center", gap: 9, minWidth: 0 }}>
                                              <span style={{
                                                width: 20, height: 20, flexShrink: 0,
                                                borderRadius: "50%",
                                                border: lesson.done
                                                  ? "1px solid rgba(34,197,94,0.5)"
                                                  : isActive
                                                  ? "1px solid rgba(167,139,250,0.6)"
                                                  : "1px solid rgba(255,255,255,0.15)",
                                                background: lesson.done
                                                  ? "rgba(34,197,94,0.15)"
                                                  : isActive
                                                  ? "rgba(139,92,246,0.15)"
                                                  : "transparent",
                                                display: "flex", alignItems: "center", justifyContent: "center",
                                                fontSize: "0.62rem", fontWeight: 700,
                                                color: lesson.done ? "#4ade80" : isActive ? "#c4b5fd" : "rgba(255,255,255,0.3)",
                                              }}>
                                                {lesson.done ? <Check size={10} /> : isActive ? <Play size={10} /> : ""}
                                              </span>
                                              <span style={{
                                                fontSize: "0.82rem",
                                                color: isActive ? "#e2e8f0" : lesson.done ? "#64748b" : "#94a3b8",
                                                lineHeight: 1.35,
                                                overflow: "hidden",
                                                display: "-webkit-box",
                                                WebkitLineClamp: 2,
                                                WebkitBoxOrient: "vertical",
                                              }}>
                                                {lesson.title}
                                              </span>
                                            </div>
                                            <span style={{
                                              fontSize: "0.72rem",
                                              color: isActive ? "rgba(167,139,250,0.7)" : "rgba(255,255,255,0.22)",
                                              whiteSpace: "nowrap", flexShrink: 0,
                                            }}>
                                              {lesson.duration}
                                            </span>
                                          </button>
                                        );
                                      })}

                                      {/* Quiz row — always after last video */}
                                      {quizItems.map((quiz) => {
                                        const isActive = quiz.id === activeLesson;
                                        return (
                                          <button
                                            key={quiz.id}
                                            type="button"
                                            className={`quiz-row${isActive ? " active" : ""}`}
                                            onClick={() => setActiveLesson(quiz.id)}
                                            style={{
                                              width: "100%", display: "flex", alignItems: "center",
                                              justifyContent: "space-between", gap: 10,
                                              textAlign: "left", cursor: "pointer",
                                              padding: "10px 12px",
                                              background: isActive
                                                ? "linear-gradient(135deg, rgba(139,92,246,0.28), rgba(99,102,241,0.22))"
                                                : "rgba(139,92,246,0.04)",
                                              border: "none",
                                              borderTop: "1px solid rgba(167,139,250,0.08)",
                                              borderLeft: isActive ? "2px solid #A78BFA" : "2px solid rgba(167,139,250,0.2)",
                                              color: "#e2e8f0",
                                              transition: "all 0.15s",
                                            }}
                                          >
                                            <div style={{ display: "flex", alignItems: "center", gap: 9, minWidth: 0 }}>
                                              <span style={{
                                                width: 20, height: 20, flexShrink: 0,
                                                borderRadius: "50%",
                                                border: quiz.done
                                                  ? "1px solid rgba(34,197,94,0.5)"
                                                  : "1px solid rgba(167,139,250,0.4)",
                                                background: quiz.done
                                                  ? "rgba(34,197,94,0.15)"
                                                  : "rgba(167,139,250,0.1)",
                                                display: "flex", alignItems: "center", justifyContent: "center",
                                                fontSize: "0.62rem", fontWeight: 700,
                                                color: quiz.done ? "#4ade80" : "#A78BFA",
                                              }}>
                                                {quiz.done ? <Check size={10} /> : <Zap size={10} />}
                                              </span>
                                              <div>
                                                <span style={{
                                                  display: "block", fontSize: "0.82rem",
                                                  color: isActive ? "#c4b5fd" : "#94a3b8",
                                                  lineHeight: 1.35,
                                                }}>
                                                  {quiz.title}
                                                </span>
                                                <span style={{ fontSize: "0.68rem", color: "rgba(167,139,250,0.5)" }}>
                                                  Quiz
                                                </span>
                                              </div>
                                            </div>
                                          </button>
                                        );
                                      })}

                                      {/* Assignment row */}
                                      {assignmentItems.map((assignment) => {
                                        const isActive = assignment.id === activeLesson;
                                        return (
                                          <button
                                            key={assignment.id}
                                            type="button"
                                            className={`assignment-row${isActive ? " active" : ""}`}
                                            onClick={() => setActiveLesson(assignment.id)}
                                            style={{
                                              width: "100%", display: "flex", alignItems: "center",
                                              justifyContent: "space-between", gap: 10,
                                              textAlign: "left", cursor: "pointer",
                                              padding: "10px 12px",
                                              background: isActive
                                                ? "linear-gradient(135deg, rgba(99,102,241,0.28), rgba(167,139,250,0.18))"
                                                : "rgba(99,102,241,0.03)",
                                              border: "none",
                                              borderTop: "1px solid rgba(99,102,241,0.08)",
                                              borderLeft: isActive ? "2px solid #818cf8" : "2px solid rgba(99,102,241,0.2)",
                                              color: "#e2e8f0",
                                              transition: "all 0.15s",
                                            }}
                                          >
                                            <div style={{ display: "flex", alignItems: "center", gap: 9, minWidth: 0 }}>
                                              <span style={{
                                                width: 20, height: 20, flexShrink: 0,
                                                borderRadius: "50%",
                                                border: assignment.done
                                                  ? "1px solid rgba(34,197,94,0.5)"
                                                  : "1px solid rgba(99,102,241,0.4)",
                                                background: assignment.done
                                                  ? "rgba(34,197,94,0.15)"
                                                  : "rgba(99,102,241,0.1)",
                                                display: "flex", alignItems: "center", justifyContent: "center",
                                                fontSize: "0.62rem", fontWeight: 700,
                                                color: assignment.done ? "#4ade80" : "#818cf8",
                                              }}>
                                                {assignment.done ? <Check size={10} /> : <ClipboardList size={10} />}
                                              </span>
                                              <div>
                                                <span style={{
                                                  display: "block", fontSize: "0.82rem",
                                                  color: isActive ? "#818cf8" : "#94a3b8",
                                                  lineHeight: 1.35,
                                                }}>
                                                  {assignment.title}
                                                </span>
                                                <span style={{ fontSize: "0.68rem", color: "rgba(99,102,241,0.5)" }}>
                                                  Assignment
                                                </span>
                                              </div>
                                            </div>
                                          </button>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {filteredMilestones.length === 0 && (
                    <div style={{ padding: "30px", textAlign: "center" }}>
                      <p style={{ margin: 0, color: "rgba(255,255,255,0.25)", fontSize: "0.84rem" }}>
                        No lessons match "{searchQuery}"
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}