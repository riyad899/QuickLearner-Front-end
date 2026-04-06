"use client";

import { useRef, type CSSProperties } from "react";
import TiltCard from "./TiltCard";
import { useInView, useMultiLayerParallax } from "./hooks";

// ─── Course data ──────────────────────────────────────────────────────────────

const COURSES = [
  {
    tag: "New",
    tc: "new",
    name: "Build Websites with AI — Zero to Launch",
    dur: "6 weeks",
    lvl: "Beginner",
    instructor: "Sarah Chen",
    av: "SC",
    price: 0,
    glyph: "◈",
    thumbClass: "thumb-v",
    glyphClass: "glyph-v",
    accentColor: "#7c3aed",
    enrollLabel: "Enroll for Free",
  },
  {
    tag: "Popular",
    tc: "pop",
    name: "Prompt Engineering Masterclass",
    dur: "4 weeks",
    lvl: "All levels",
    instructor: "Marcus Williams",
    av: "MW",
    price: 79,
    orig: 149,
    glyph: "✦",
    thumbClass: "thumb-b",
    glyphClass: "glyph-b",
    accentColor: "#3b82f6",
    enrollLabel: "Enroll Now →",
  },
  {
    tag: "Live",
    tc: "live",
    name: "AI Product Strategy & Launch",
    dur: "8 weeks",
    lvl: "Advanced",
    instructor: "Priya Nair",
    av: "PN",
    price: 149,
    orig: 299,
    glyph: "⬡",
    thumbClass: "thumb-g",
    glyphClass: "glyph-g",
    accentColor: "#10b981",
    enrollLabel: "Reserve Seat →",
  },
  {
    tag: "New",
    tc: "new",
    name: "AI Image Generation for Designers",
    dur: "3 weeks",
    lvl: "Beginner",
    instructor: "Elena Russo",
    av: "ER",
    price: 49,
    orig: 99,
    glyph: "⊛",
    thumbClass: "thumb-r",
    glyphClass: "glyph-r",
    accentColor: "#f43f5e",
    enrollLabel: "Enroll Now →",
  },
  {
    tag: "Popular",
    tc: "pop",
    name: "LLM Fine-tuning & Deployment",
    dur: "5 weeks",
    lvl: "Advanced",
    instructor: "David Park",
    av: "DP",
    price: 129,
    orig: 249,
    glyph: "⟁",
    thumbClass: "thumb-o",
    glyphClass: "glyph-o",
    accentColor: "#f59e0b",
    enrollLabel: "Enroll Now →",
  },
  {
    tag: "Live",
    tc: "live",
    name: "No-Code AI App Builder Bootcamp",
    dur: "4 weeks",
    lvl: "All levels",
    instructor: "James Okafor",
    av: "JO",
    price: 0,
    glyph: "◎",
    thumbClass: "thumb-c",
    glyphClass: "glyph-c",
    accentColor: "#06b6d4",
    enrollLabel: "Reserve Seat →",
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function Courses() {
  const ref = useRef<HTMLDivElement>(null);
  const vis = useInView(ref);
  const { bgY, midY, contentY } = useMultiLayerParallax(ref, {
    bg: 0.2,
    mid: 0.12,
    content: 0.05,
  });

  return (
    <section className="section" id="courses" ref={ref}>
      <div
        className="courses-ambient"
        style={{ transform: `translate3d(0, ${bgY}px, 0)` }}
      />

      {/* Heading */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          transform: `translate3d(0, ${midY}px, 0)`,
        }}
      >
        <div className={`sr sr-right${vis ? " in" : ""}`}>
          <div className="sec-tag">Our Curriculum</div>
          <h2 className="sec-h2">
            Learn by <em>Building</em>
          </h2>
          <p className="sec-sub">
            Every course is designed around shipping real AI projects. Pick your
            path and start today.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="courses-grid" style={{ position: "relative", zIndex: 2 }}>
        {COURSES.map((course, index) => {
          const cardOffset =
            contentY *
            (index % 3 === 1 ? 1.4 : index % 3 === 2 ? 0.6 : 1.0);

          return (
            <div
              key={index}
              style={{ transform: `translate3d(0, ${cardOffset}px, 0)` }}
            >
              <TiltCard
                className={`c-card sr sr-up${vis ? ` in delay-${index + 1}` : ""}`}
              >
                {/* ── Thumbnail ── */}
                <div className="c-thumb">
                  {/* Gradient background */}
                  <div className={`c-thumb-bg ${course.thumbClass}`} />

                  {/* Grid texture */}
                  <div className="c-thumb-grid" />

                  {/* Gradient fade to card body */}
                  <div className="c-thumb-overlay" />

                  {/* Tag badge */}
                  <span className={`c-tag ${course.tc}`}>
                    {course.tc === "live" && (
                      <span className="live-dot" />
                    )}
                    {course.tag}
                  </span>

                  {/* Duration pill */}
                  <span className="c-dur-pill">⏱ {course.dur}</span>

                  {/* Hero glyph */}
                  <div
                    className={`c-thumb-glyph ${course.glyphClass}`}
                    style={
                      {
                        "--glow": course.accentColor,
                        filter: `drop-shadow(0 0 28px ${course.accentColor}99)`,
                      } as CSSProperties
                    }
                  >
                    {course.glyph}
                  </div>
                </div>

                {/* ── Body ── */}
                <div className="c-body">
                  <div className="c-name">{course.name}</div>

                  <div className="c-meta">
                    <span>{course.lvl}</span>
                    <span className="c-dot">·</span>
                    <span>{course.dur}</span>
                  </div>

                  {/* Instructor */}
                  {/* <div className="c-instructor">
                    <div
                      className="c-av"
                      style={
                        {
                          "--accent": course.accentColor,
                          background: `${course.accentColor}22`,
                          color: course.accentColor,
                          border: `1px solid ${course.accentColor}44`,
                        } as CSSProperties
                      }
                    >
                      {course.av}
                    </div>
                    <span className="c-instr-name">{course.instructor}</span>
                  </div> */}

                  {/* Footer: price + enroll */}
                  <div className="c-footer">
                    {/* Price */}
                    <div className="c-price-wrap">
                      {course.price === 0 ? (
                        <span className="c-price-free">Free</span>
                      ) : (
                        <>
                          <span className="c-price">${course.price}</span>
                          {course.orig && (
                            <span className="c-price-orig">${course.orig}</span>
                          )}
                        </>
                      )}
                    </div>

                    {/* Enroll button */}
                    <button
                      className="c-enroll"
                    >
                      {course.enrollLabel}
                    </button>
                  </div>
                </div>
              </TiltCard>
            </div>
          );
        })}
      </div>

      {/* ── Scoped styles ── */}
      <style jsx>{`
        /* ── Card shell ── */
        .c-card {
          padding: 0 !important;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.07);
          background: #0c0c0f;
          display: flex;
          flex-direction: column;
          transition: border-color 0.3s, box-shadow 0.35s;
        }
        .c-card:hover {
          border-color: rgba(255, 255, 255, 0.18);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
        }

        /* ── Thumbnail ── */
        .c-thumb {
          position: relative;
          width: calc(100% + 2px);
          height: 180px;
          overflow: hidden;
          flex-shrink: 0;
          margin: -1px -1px 0 -1px;
        }
        .c-thumb-bg {
          position: absolute;
          inset: 0;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .c-card:hover .c-thumb-bg {
          transform: scale(1.06);
        }

        /* Thumbnail gradient themes */
        .thumb-v { background: linear-gradient(135deg, #0f0527 0%, #1e0a4f 40%, #0a1f3a 100%); }
        .thumb-b { background: linear-gradient(135deg, #001a2e 0%, #003a5c 40%, #00182a 100%); }
        .thumb-g { background: linear-gradient(135deg, #021a0f 0%, #043d22 40%, #001a10 100%); }
        .thumb-r { background: linear-gradient(135deg, #1f0a0a 0%, #3d1414 40%, #1a0505 100%); }
        .thumb-o { background: linear-gradient(135deg, #1f1100 0%, #3d2400 40%, #1a0e00 100%); }
        .thumb-c { background: linear-gradient(135deg, #00191f 0%, #003545 40%, #00131a 100%); }

        /* Grid texture overlay */
        .c-thumb-grid {
          position: absolute;
          inset: 0;
          z-index: 1;
          opacity: 0.16;
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.4) 1px, transparent 1px);
          background-size: 32px 32px;
        }

        /* Fade into card body */
        .c-thumb-overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          background: linear-gradient(
            180deg,
            transparent 35%,
            rgba(12, 12, 15, 0.92) 100%
          );
        }

        /* Hero glyph */
        .c-thumb-glyph {
          position: absolute;
          z-index: 3;
          font-size: 68px;
          line-height: 1;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -58%);
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          user-select: none;
        }
        .c-card:hover .c-thumb-glyph {
          transform: translate(-50%, -64%) scale(1.12);
        }
        .glyph-v { color: #a78bfa; }
        .glyph-b { color: #60a5fa; }
        .glyph-g { color: #34d399; }
        .glyph-r { color: #f87171; }
        .glyph-o { color: #f59e0b; }
        .glyph-c { color: #22d3ee; }

        /* Tag badge */
        .c-tag {
          position: absolute;
          z-index: 4;
          top: 12px;
          left: 12px;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 3px 10px;
          border-radius: 999px;
          display: flex;
          align-items: center;
          gap: 5px;
          border-width: 1px;
          border-style: solid;
        }
        .c-tag.new  { color: #a78bfa; border-color: rgba(167,139,250,.4); background: rgba(167,139,250,.12); }
        .c-tag.pop  { color: #f59e0b; border-color: rgba(245,158,11,.4);  background: rgba(245,158,11,.12); }
        .c-tag.live { color: #34d399; border-color: rgba(52,211,153,.4);   background: rgba(52,211,153,.12); }

        /* Live pulse dot */
        .live-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #34d399;
          animation: livepulse 1.4s ease infinite;
          flex-shrink: 0;
        }
        @keyframes livepulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.3; transform: scale(0.6); }
        }

        /* Duration pill top-right */
        .c-dur-pill {
          position: absolute;
          z-index: 4;
          top: 12px;
          right: 12px;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.1em;
          padding: 3px 10px;
          border-radius: 999px;
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(6px);
        }

        /* ── Card body ── */
        .c-body {
          padding: 16px 18px 18px;
          display: flex;
          flex-direction: column;
          flex: 1;
          gap: 10px;
        }

        .c-name {
          font-size: 13.5px;
          font-weight: 700;
          line-height: 1.35;
          color: #f3f4f6;
          letter-spacing: -0.2px;
        }

        .c-meta {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 10px;
          color: #6b7280;
          font-weight: 500;
        }
        .c-dot { color: #374151; }

        /* Instructor */
        .c-instructor {
          display: flex;
          align-items: center;
          gap: 7px;
        }
        .c-av {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 7px;
          font-weight: 800;
          flex-shrink: 0;
        }
        .c-instr-name {
          font-size: 10px;
          color: #9ca3af;
        }

        /* Footer */
        .c-footer {
          margin-top: auto;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .c-price-wrap { display: flex; align-items: baseline; gap: 5px; }
        .c-price-free { font-size: 14px; font-weight: 800; color: #34d399; }
        .c-price      { font-size: 14px; font-weight: 800; color: #fff; }
        .c-price-orig { font-size: 10px; color: #4b5563; text-decoration: line-through; }

        /* Enroll button */
        .c-enroll {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.04em;
          padding: 7px 16px;
          border-radius: 999px;
          border: 1px solid rgba(167, 139, 250, 0.45);
          cursor: pointer;
          color: #a78bfa;
          background: rgba(167, 139, 250, 0.12);
          transition: background 0.2s, transform 0.2s, border-color 0.2s;
          position: relative;
          overflow: hidden;
        }
        .c-enroll:hover {
          background: rgba(167, 139, 250, 0.24);
          border-color: rgba(167, 139, 250, 0.7);
          transform: scale(1.04);
        }
      `}</style>
    </section>
  );
}