"use client";

import { useRef } from "react";
import { useInView, useMultiLayerParallax } from "./hooks";

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const vis = useInView(ref);
  const { bgY, contentY } = useMultiLayerParallax(ref, {
    bg: 0.18,
    mid: 0.1,
    content: 0.06,
  });

  const cls = (delay: number) => `sr sr-up${vis ? ` in delay-${delay}` : ""}`;

  return (
    <div className="stats" ref={ref}>
      <div
        className="stats-bg-parallax"
        style={{ transform: `translate3d(0, ${bgY}px, 0)` }}
      />

      {[
        ["12k", "+", "Students Enrolled"],
        ["48", "+", "AI Courses"],
        ["98", "%", "Completion Rate"],
        ["3.2k", "", "Projects Shipped"],
      ].map(([number, suffix, label], index) => (
        <div
          className={`stat ${cls(index + 1)}`}
          key={label}
          style={{
            transform: `translate3d(0, ${contentY * (index % 2 === 0 ? 1 : -0.5)}px, 0)`,
          }}
        >
          <div className="stat-n">
            {number}
            <em>{suffix}</em>
          </div>
          <div className="stat-l">{label}</div>
        </div>
      ))}
    </div>
  );
}
