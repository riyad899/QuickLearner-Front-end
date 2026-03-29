"use client";

import { useEffect, useRef } from "react";
import { useInView, useMultiLayerParallax } from "./hooks";

const FEATS = [
  {
    icon: "◈",
    t: "Live cohort classes",
    d: "Learn alongside peers in mentor-led sessions with real-time feedback.",
  },
  {
    icon: "⬡",
    t: "Build real projects",
    d: "Every course ends with a shipped product, not just assignments.",
  },
  {
    icon: "◇",
    t: "AI-first curriculum",
    d: "Always updated to reflect the latest tools and models.",
  },
  {
    icon: "○",
    t: "Lifetime access",
    d: "Pay once, revisit anytime as the curriculum evolves.",
  },
];

export default function Split() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const vis = useInView(sectionRef, 0.1);

  useEffect(() => {
    const section = sectionRef.current;
    const img = imgRef.current;
    const card = cardRef.current;
    if (!section || !img || !card) return;

    let raf = 0;
    let imgCurrent = 0;
    let imgTarget = 0;
    let cardCurrent = 0;
    let cardTarget = 0;

    const calc = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh;
      const elapsed = vh - rect.top;
      const progress = Math.min(Math.max(elapsed / total, 0), 1);

      imgTarget = (progress - 0.5) * -200;
      cardTarget = (progress - 0.5) * 70;
    };

    const animate = () => {
      imgCurrent += (imgTarget - imgCurrent) * 0.06;
      cardCurrent += (cardTarget - cardCurrent) * 0.06;

      img.style.transform = `translateY(${imgCurrent}px)`;
      card.style.transform = `translate(-50%, calc(-50% + ${cardCurrent}px))`;

      raf = requestAnimationFrame(animate);
    };

    calc();
    window.addEventListener("scroll", calc, { passive: true });
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", calc);
      cancelAnimationFrame(raf);
    };
  }, []);

  const leftRef = useRef<HTMLDivElement>(null);
  const { midY: leftMidY, contentY: leftContentY } = useMultiLayerParallax(leftRef, {
    bg: 0.15,
    mid: 0.1,
    content: 0.05,
  });

  return (
    <section className="split" ref={sectionRef}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 5 }}>
        <div className="section-ticker">
          <div className="section-ticker-inner">
            {Array.from({ length: 8 }).map((_, index) => (
              <span key={index}>
                Why <em>AIEra</em> · Learn the way builders do ·
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="split-left" ref={leftRef}>
        <div style={{ transform: `translate3d(0, ${leftMidY}px, 0)` }}>
          <div className={`sr sr-right${vis ? " in" : ""}`}>
            <div className="sec-tag">Why AIEra</div>
            <h2 className="sec-h2">
              Learn the way
              <br />
              <em>builders</em> do
            </h2>
          </div>
        </div>

        <div className="feats" style={{ transform: `translate3d(0, ${leftContentY}px, 0)` }}>
          {FEATS.map((feature, index) => (
            <div key={index} className={`feat sr sr-up${vis ? ` in delay-${index + 1}` : ""}`}>
              <div className="feat-icon">{feature.icon}</div>
              <div>
                <div className="feat-t">{feature.t}</div>
                <div className="feat-d">{feature.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="split-right">
        <div className="split-img-layer">
          <div className="split-img" ref={imgRef} />
        </div>
        <div className="split-fade" />
        <div className="split-card" ref={cardRef}>
          <div className="split-card-tag">Live session</div>
          <div className="split-card-title">Build a SaaS with Claude API</div>
          <div className="split-card-desc">
            Join 340 students building together in this live cohort starting April 7.
          </div>
          <button className="split-card-btn">
            Reserve seat
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 6h8M6 2l4 4-4 4"
                stroke="#000"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
