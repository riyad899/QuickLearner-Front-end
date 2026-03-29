"use client";

import { useRef } from "react";
import { useInView, useMultiLayerParallax } from "./hooks";

const TESTS = [
  {
    text: "This platform completely changed how I approach web projects. Built and launched my first AI-powered site in under 3 weeks.",
    name: "Aria Chen",
    role: "Freelance Developer",
    av: "AC",
    col: "#a78bfa",
    feat: false,
  },
  {
    text: "The prompt engineering course alone was worth it. I've automated 80% of my copywriting workflow. Best investment I made this year.",
    name: "Marcus Reid",
    role: "Content Strategist",
    av: "MR",
    col: "#60d0f0",
    feat: true,
  },
  {
    text: "Real, actionable content — no fluff. The instructors are actual builders. Highly recommend for anyone serious about AI.",
    name: "Sofia Lara",
    role: "Product Designer",
    av: "SL",
    col: "#86efac",
    feat: false,
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const vis = useInView(ref);
  const { bgY, midY, contentY } = useMultiLayerParallax(ref, {
    bg: 0.22,
    mid: 0.12,
    content: 0.06,
  });

  return (
    <section className="tests-sec" ref={ref}>
      <div
        className="tests-ambient"
        style={{ transform: `translate3d(0, ${bgY}px, 0)` }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          transform: `translate3d(0, ${midY}px, 0)`,
        }}
      >
        <div className={`sr sr-up${vis ? " in" : ""}`}>
          <div className="sec-tag">Student Stories</div>
          <h2 className="sec-h2">
            Real results from <em>real builders</em>
          </h2>
        </div>
      </div>

      <div className="test-grid">
        {TESTS.map((test, index) => {
          const speed = [1.2, 0.8, 1.0][index];

          return (
            <div
              key={index}
              style={{ transform: `translate3d(0, ${contentY * speed}px, 0)` }}
            >
              <div
                className={`t-card${test.feat ? " feat" : ""} sr sr-up${
                  vis ? ` in delay-${index + 1}` : ""
                }`}
              >
                <div className="t-q">&quot;</div>
                <p className="t-text">{test.text}</p>
                <div className="t-author">
                  <div className="t-av" style={{ background: test.col }}>
                    {test.av}
                  </div>
                  <div>
                    <div className="t-name">{test.name}</div>
                    <div className="t-role">{test.role}</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
