"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import Courses from "./Courses";
import CTA from "./CTA";
import SectionWithSeam from "./SectionWithSeam";
import Split from "./Split";

import Testimonials from "./Testimonials";

const CRYSTAL = "/image copy.png";

/* ─── CHAR-BY-CHAR reveal ─── */
function RevealText({ text, delay = 0, className = '' }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className} style={{ display: 'inline-block' }}>
      {text.split('').map((ch, i) => (
        <span key={i} className="char" style={{ animationDelay: `${delay + i * 0.04}s` }}>
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

/* ─────────────── HERO ─────────────── */
function Hero({ scrollY }: { scrollY: number }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const auroraRef = useRef<HTMLCanvasElement>(null);
  const dustRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const heroRef = useRef<HTMLElement>(null);

  // Multi-layer hero parallax
  const bgY = scrollY * 0.18;         // background image: slow
  const midY = scrollY * 0.08;        // glass cards: slower than text
  const textY = scrollY * 0.12;       // text: mid
  const glassY = scrollY * 0.22;      // glass cards: faster
  const textOpacity = Math.max(0, 1 - scrollY * 0.0014);
  const bgScale = 1 + scrollY * 0.0002;

  useEffect(() => {
    if (!imgRef.current) return;
    imgRef.current.style.transform = `translateY(-${bgY}px) scale(${bgScale})`;
  }, [bgY, bgScale]);

  // aurora + dust canvas
  useEffect(() => {
    const heroEl = auroraRef.current?.parentElement;
    if (!heroEl || !auroraRef.current || !dustRef.current) return;
    const aC = auroraRef.current;
    const dC = dustRef.current;
    const resize = () => {
      const W = heroEl.offsetWidth, H = heroEl.offsetHeight;
      aC.width = W; aC.height = H;
      dC.width = W; dC.height = H;
      return { W, H };
    };
    let { W, H } = resize();
    const aCtx = aC.getContext('2d')!;
    const dCtx = dC.getContext('2d')!;

    const rays = Array.from({ length: 18 }, (_, i) => ({
      x: W * (0.20 + (i / 17) * 0.68),
      width: 18 + Math.random() * 70,
      height: H * (0.35 + Math.random() * 0.65),
      hue: [258, 266, 275, 250, 286, 243, 295][Math.floor(Math.random() * 7)],
      phase: Math.random() * Math.PI * 2,
      speed: 0.0025 + Math.random() * 0.0045,
      alpha: 0.035 + Math.random() * 0.10,
    }));

    const orbs = [
      { cx: 0.62, cy: 0.38, r: 110, hue: 265, phase: 0, speed: 0.0018 },
      { cx: 0.78, cy: 0.60, r: 80, hue: 285, phase: 2.1, speed: 0.0022 },
      { cx: 0.50, cy: 0.72, r: 60, hue: 240, phase: 4.3, speed: 0.0015 },
    ];

    const particles = Array.from({ length: 100 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: 0.5 + Math.random() * 2.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.08 - Math.random() * 0.38,
      alpha: 0.12 + Math.random() * 0.6,
      hue: Math.random() > 0.5 ? 258 + Math.random() * 44 : 198 + Math.random() * 32,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.018 + Math.random() * 0.038,
    }));

    const loop = (t: number) => {
      aCtx.clearRect(0, 0, W, H);
      rays.forEach(r => {
        const pulse = 0.58 + 0.42 * Math.sin(t * r.speed * 0.7 + r.phase + 1);
        const wobble = Math.sin(t * r.speed + r.phase) * 34;
        const x = r.x + wobble;
        const alpha = r.alpha * pulse;
        const grad = aCtx.createLinearGradient(x, H, x, H - r.height * pulse);
        grad.addColorStop(0, `hsla(${r.hue},80%,66%,${alpha * 1.6})`);
        grad.addColorStop(0.38, `hsla(${r.hue + 15},84%,70%,${alpha})`);
        grad.addColorStop(1, `hsla(${r.hue + 28},62%,75%,0)`);
        aCtx.beginPath();
        aCtx.ellipse(x, H, r.width * pulse, r.height, 0, Math.PI, 0);
        aCtx.fillStyle = grad;
        aCtx.fill();
      });
      const bandY = H * (0.55 + 0.08 * Math.sin(t * 0.003));
      const bg = aCtx.createLinearGradient(0, bandY - 65, 0, bandY + 65);
      bg.addColorStop(0, 'transparent');
      bg.addColorStop(0.5, `rgba(139,92,246,${0.07 + 0.04 * Math.sin(t * 0.004)})`);
      bg.addColorStop(1, 'transparent');
      aCtx.fillStyle = bg;
      aCtx.fillRect(0, bandY - 65, W, 130);
      orbs.forEach(o => {
        const pulse = 0.68 + 0.32 * Math.sin(t * o.speed + o.phase);
        const cx = o.cx * W + Math.sin(t * o.speed * 0.8 + o.phase) * 22;
        const cy = o.cy * H + Math.cos(t * o.speed * 0.6 + o.phase) * 15;
        const grad = aCtx.createRadialGradient(cx, cy, 0, cx, cy, o.r * pulse);
        grad.addColorStop(0, `hsla(${o.hue},87%,70%,${0.15 * pulse})`);
        grad.addColorStop(0.5, `hsla(${o.hue},72%,60%,${0.07 * pulse})`);
        grad.addColorStop(1, 'transparent');
        aCtx.beginPath();
        aCtx.arc(cx, cy, o.r * pulse, 0, Math.PI * 2);
        aCtx.fillStyle = grad;
        aCtx.fill();
      });

      dCtx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.vx *= 0.98; p.vy *= 0.98;
        p.x += p.vx; p.y += p.vy;
        p.twinkle += p.twinkleSpeed;
        if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; }
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        const a = p.alpha * (0.5 + 0.5 * Math.sin(p.twinkle));
        dCtx.beginPath();
        dCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        dCtx.fillStyle = `hsla(${p.hue},82%,76%,${a})`;
        dCtx.fill();
      });

      if (imgRef.current) {
        const hShift = Math.sin(t * 0.0008) * 10;
        const sat = 1.28 + 0.22 * Math.sin(t * 0.0012);
        const bri = 0.78 + 0.08 * Math.sin(t * 0.0015);
        imgRef.current.style.filter = `saturate(${sat}) hue-rotate(${hShift}deg) brightness(${bri})`;
      }

      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    const ro = new ResizeObserver(() => { ({ W, H } = resize()); });
    ro.observe(heroEl);
    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect(); };
  }, []);

  const [dot, setDot] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 640px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const TICKER_ITEMS = ["AI Engineering", "Prompt Mastery", "Ship with Claude", "LLM Fine-Tuning", "No-Code AI Apps", "Voice AI", "Computer Vision", "RAG Systems"];

  // Glass cards drift at their own parallax speed
  const gcTranslate = `translateY(${glassY * 0.35}px)`;

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-bg">
        <Image
          ref={imgRef}
          src={CRYSTAL}
          alt="AI Crystal"
          fill
          priority
          sizes="100vw"
        />
      </div>

      {/* Animated blob — parallaxes at mid layer speed */}
      <div
        className="hero-blob"
        style={{
          right: '6%',
          top: '10%',
          width: 'min(500px, 72vw)',
          height: 'min(500px, 72vw)',
          transform: `translateY(${midY * 0.5}px)`,
        }}
      >
        <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <radialGradient id="blobGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(139,92,246,0.18)" />
              <stop offset="60%" stopColor="rgba(100,60,220,0.08)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>
          <path fill="url(#blobGrad)">
            <animate attributeName="d" dur="14s" repeatCount="indefinite"
              values="
                M420,280 C500,200 580,260 560,360 C540,460 440,500 340,480 C240,460 160,380 180,280 C200,180 340,360 420,280Z;
                M400,240 C500,155 608,238 586,362 C564,486 444,524 318,502 C192,480 138,382 158,258 C178,134 300,325 400,240Z;
                M450,300 C530,215 610,282 588,386 C566,490 462,515 348,494 C234,473 155,398 178,298 C201,198 370,385 450,300Z;
                M420,280 C500,200 580,260 560,360 C540,460 440,500 340,480 C240,460 160,380 180,280 C200,180 340,360 420,280Z
              " />
          </path>
        </svg>
      </div>

      <canvas ref={auroraRef} className="hero-aurora" />
      <div className="hero-glow" />
      <canvas ref={dustRef} className="hero-dust" />
      <div className="hero-overlay" />
      <div className="hero-overlay2" />
      <div className="hero-vignette" />
      <div className="hero-scan" />

      {/* Glass cards with their own parallax layer */}
      <div style={{ transform: gcTranslate, position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
        <div className="gc gc1" /><div className="gc gc2" /><div className="gc gc3" />
        <div className="gc gc4" /><div className="gc gc5" /><div className="gc gc6" />
      </div>

      {/* Text layer — its own parallax */}
      <div className="hero-left" style={{ opacity: textOpacity, transform: `translateY(-${textY}px)` }}>
        <span className="hero-eyebrow">AI-Powered Education</span>
        <h1 className="hero-h1">
          Journey into Your<br />
          <strong data-text={isMobile ? undefined : "New Era"} className={isMobile ? "hero-no-glitch" : ""}>
            {isMobile ? "New Era" : <RevealText text="New Era" delay={0.6} />}
          </strong>
        </h1>
        <p className="hero-desc">
          The best AI builders discuss how they ship products, build websites with AI,
          and master the tools reshaping every industry.
        </p>
        <div className="hero-btn-wrap">
          <a href="#courses" className="hero-btn">
            Get started
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="#000" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      {/* Podcast aside — slowest drift */}
      <div className="podcast-aside" style={{ opacity: textOpacity, transform: `translateY(calc(-50% + ${midY * 0.3}px))` }}>
        <div className="pod-divider" />
        <p className="pod-text">The best AI builders discuss their careers in a podcast</p>
        <a href="#" className="pod-link">
          Go to podcast
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 10L10 2M10 2H4M10 2v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      <div className="dots">
        {[0, 1, 2, 3, 4].map(i => (
          <button key={i} className="dot" onClick={() => setDot(i)}
            style={{ width: dot === i ? 24 : 8, background: dot === i ? "#a78bfa" : "rgba(255,255,255,.2)" }} />
        ))}
      </div>

      <div className="ticker-wrap">
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-dot" />
              {item.split(' ').map((w, j) => j === 0 ? <em key={j}>{w} </em> : w + ' ')}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── ROOT ── */
export default function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <Hero scrollY={scrollY} />



      <SectionWithSeam>
        <Courses />
      </SectionWithSeam>

      <SectionWithSeam>
        <Split />
      </SectionWithSeam>

      <SectionWithSeam>
        <Testimonials />
      </SectionWithSeam>

      <SectionWithSeam>
        <CTA />
      </SectionWithSeam>
    </>
  );
}