"use client";

import { useEffect, useRef } from "react";
import { useInView, useMultiLayerParallax } from "./hooks";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const vis = useInView(ref);

  const { bgY, midY } = useMultiLayerParallax(ref, {
    bg: 0.25,
    mid: 0.12,
    content: 0.06,
  });

  useEffect(() => {
    if (bgRef.current) {
      bgRef.current.style.transform = `translate3d(0, ${bgY}px, 0)`;
    }
  }, [bgY]);

  return (
    <section className="cta-sec" ref={ref}>
      <div className="cta-bg" ref={bgRef} />
      <div className="cta-overlay" />
      {vis &&
        [240, 340, 440].map((size, index) => (
          <div
            key={index}
            className="ring"
            style={{ width: size, height: size, animationDelay: `${index * 0.85}s` }}
          />
        ))}
      <div className="cta-glow" />
      <div
        className={`cta-inner sr sr-scale${vis ? " in" : ""}`}
        style={{ transform: `translateY(${midY * 0.4}px)` }}
      >
        <div className="sec-tag" style={{ justifyContent: "center", marginBottom: 20 }}>
          Enroll Today
        </div>
        <h2 className="cta-h">
          Start Your
          <br />
          <em>New Era</em>
        </h2>
        <p className="cta-p">
          Join thousands of builders already using AI to ship faster, smarter, and better than ever before.
        </p>
        <div className="cta-row">
          <button className="btn-primary">Enroll Now</button>
          <button className="btn-secondary">See all courses</button>
        </div>
      </div>
    </section>
  );
}
