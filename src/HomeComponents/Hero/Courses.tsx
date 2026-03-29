"use client";

import { useRef, type CSSProperties } from "react";
import TiltCard from "./TiltCard";
import { useInView, useMultiLayerParallax } from "./hooks";

const COURSES = [
  {
    tag: "New",
    tc: "new",
    name: "Build Websites with AI — Zero to Launch",
    dur: "6 weeks",
    lvl: "Beginner",
    prog: 72,
    fc: "v",
  },
  {
    tag: "Popular",
    tc: "pop",
    name: "Prompt Engineering Masterclass",
    dur: "4 weeks",
    lvl: "All levels",
    prog: 55,
    fc: "b",
  },
  {
    tag: "Live",
    tc: "live",
    name: "AI Product Strategy & Launch",
    dur: "8 weeks",
    lvl: "Advanced",
    prog: 38,
    fc: "g",
  },
  {
    tag: "New",
    tc: "new",
    name: "AI Image Generation for Designers",
    dur: "3 weeks",
    lvl: "Beginner",
    prog: 88,
    fc: "v",
  },
  {
    tag: "Popular",
    tc: "pop",
    name: "LLM Fine-tuning & Deployment",
    dur: "5 weeks",
    lvl: "Advanced",
    prog: 44,
    fc: "b",
  },
  {
    tag: "Live",
    tc: "live",
    name: "No-Code AI App Builder Bootcamp",
    dur: "4 weeks",
    lvl: "All levels",
    prog: 66,
    fc: "g",
  },
];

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

      <div className="courses-grid" style={{ position: "relative", zIndex: 2 }}>
        {COURSES.map((course, index) => {
          const cardOffset =
            contentY * (index % 3 === 1 ? 1.4 : index % 3 === 2 ? 0.6 : 1.0);

          return (
            <div
              key={index}
              style={{ transform: `translate3d(0, ${cardOffset}px, 0)` }}
            >
              <TiltCard className={`sr sr-up${vis ? ` in delay-${index + 1}` : ""}`}>
                <span className={`c-tag ${course.tc}`}>{course.tag}</span>
                <div className="c-name">{course.name}</div>
                <div className="c-meta">
                  <span>{course.dur}</span>
                  <span>·</span>
                  <span>{course.lvl}</span>
                </div>
                <div className="c-bar">
                  <div
                    className={`c-fill ${course.fc}`}
                    style={{ "--w": `${course.prog}%` } as CSSProperties}
                  />
                </div>
              </TiltCard>
            </div>
          );
        })}
      </div>
    </section>
  );
}
