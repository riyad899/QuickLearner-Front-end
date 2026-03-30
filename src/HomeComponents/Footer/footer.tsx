"use client";

import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────
   AIEra Footer Component
   Usage in AIEraLanding.tsx:
     import Footer from "./AIEraFooter";
     ...
     <Footer />
   ───────────────────────────────────────────── */

const footerCss = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

/* ── FOOTER SHELL ── */
.ft{position:relative;background:#000;overflow:hidden;border-top:1px solid rgba(255,255,255,.06);font-family:'DM Sans',sans-serif;}

/* top aurora glow */
.ft-aurora{position:absolute;top:-120px;left:50%;transform:translateX(-50%);width:900px;height:320px;background:radial-gradient(ellipse at center,rgba(139,92,246,.18) 0%,rgba(80,60,200,.08) 45%,transparent 72%);filter:blur(40px);pointer-events:none;z-index:0;}

/* animated top border beam */
.ft-beam{position:absolute;top:0;left:-100%;width:60%;height:1px;background:linear-gradient(90deg,transparent,rgba(167,139,250,.8),rgba(255,255,255,.5),rgba(167,139,250,.8),transparent);animation:beamSlide 4s ease-in-out infinite;z-index:1;}
@keyframes beamSlide{0%{left:-60%;}100%{left:160%;}}

/* ── NEWSLETTER BAND ── */
.ft-news{position:relative;z-index:2;padding:64px 60px;border-bottom:1px solid rgba(255,255,255,.05);display:flex;align-items:center;justify-content:space-between;gap:40px;flex-wrap:wrap;}
.ft-news-left{flex:1;min-width:260px;}
.ft-news-tag{display:inline-flex;align-items:center;gap:10px;font-size:.65rem;letter-spacing:.18em;text-transform:uppercase;color:#a78bfa;margin-bottom:14px;}
.ft-news-tag::before{content:'';width:20px;height:1px;background:#a78bfa;}
.ft-news-h{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(1.6rem,2.6vw,2.4rem);line-height:1.1;letter-spacing:-.02em;color:#fff;}
.ft-news-h em{color:#a78bfa;font-style:normal;}
.ft-news-sub{font-size:.84rem;color:rgba(255,255,255,.4);margin-top:10px;line-height:1.7;}
.ft-news-form{flex:1;min-width:300px;max-width:480px;display:flex;gap:10px;}
.ft-news-input{flex:1;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:100px;padding:14px 22px;font-family:'DM Sans',sans-serif;font-size:.86rem;color:#fff;outline:none;transition:border-color .25s,background .25s;cursor:none;}
.ft-news-input::placeholder{color:rgba(255,255,255,.28);}
.ft-news-input:focus{border-color:rgba(167,139,250,.5);background:rgba(167,139,250,.05);}
.ft-news-btn{flex-shrink:0;font-family:'Syne',sans-serif;font-weight:700;font-size:.82rem;letter-spacing:.04em;background:#a78bfa;color:#000;border:none;border-radius:100px;padding:14px 28px;cursor:none;position:relative;overflow:hidden;transition:background .2s,transform .2s;}
.ft-news-btn::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.22),transparent);opacity:0;transition:opacity .3s;}
.ft-news-btn:hover{background:#c4b5fd;transform:translateY(-2px);}
.ft-news-btn:hover::after{opacity:1;}
.ft-news-success{font-size:.82rem;color:#86efac;display:flex;align-items:center;gap:8px;opacity:0;transition:opacity .4s;}
.ft-news-success.show{opacity:1;}
.ft-news-success::before{content:'✓';width:20px;height:20px;background:rgba(134,239,172,.15);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.7rem;color:#86efac;flex-shrink:0;}

/* ── MAIN GRID ── */
.ft-main{position:relative;z-index:2;display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:0;padding:72px 60px 56px;}

/* Brand column */
.ft-brand{padding-right:60px;}
.ft-logo{font-family:'Syne',sans-serif;font-weight:800;font-size:1.3rem;color:#fff;text-decoration:none;letter-spacing:.03em;display:inline-block;margin-bottom:18px;}
.ft-logo em{color:#a78bfa;font-style:normal;}
.ft-tagline{font-size:.84rem;line-height:1.75;color:rgba(255,255,255,.38);margin-bottom:28px;max-width:260px;}

/* social row */
.ft-socials{display:flex;gap:10px;margin-bottom:36px;}
.ft-social{width:36px;height:36px;border-radius:10px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);display:flex;align-items:center;justify-content:center;cursor:none;transition:all .25s;color:rgba(255,255,255,.45);text-decoration:none;}
.ft-social:hover{border-color:rgba(167,139,250,.5);background:rgba(167,139,250,.1);color:#a78bfa;transform:translateY(-3px);}
.ft-social svg{width:15px;height:15px;fill:currentColor;}

/* status badge */
.ft-status{display:inline-flex;align-items:center;gap:8px;font-size:.72rem;color:rgba(255,255,255,.35);letter-spacing:.06em;}
.ft-status-dot{width:7px;height:7px;border-radius:50%;background:#86efac;box-shadow:0 0 8px rgba(134,239,172,.6);animation:statusPulse 2.2s ease-in-out infinite;}
@keyframes statusPulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.55;transform:scale(.85);}}

/* link columns */
.ft-col{padding:0 20px;}
.ft-col-h{font-family:'Syne',sans-serif;font-weight:700;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.25);margin-bottom:22px;}
.ft-links{list-style:none;display:flex;flex-direction:column;gap:13px;}
.ft-links a{font-size:.84rem;color:rgba(255,255,255,.45);text-decoration:none;cursor:none;transition:color .2s;display:inline-flex;align-items:center;gap:6px;position:relative;}
.ft-links a::after{content:'';position:absolute;bottom:-2px;left:0;width:0;height:1px;background:#a78bfa;transition:width .25s ease;}
.ft-links a:hover{color:#fff;}
.ft-links a:hover::after{width:100%;}
.ft-links .ft-badge{font-size:.55rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#a78bfa;background:rgba(167,139,250,.12);border-radius:100px;padding:2px 7px;margin-left:4px;}
.ft-links .ft-badge.new{color:#86efac;background:rgba(134,239,172,.1);}

/* ── TECH STRIP ── */
.ft-tech{position:relative;z-index:2;padding:28px 60px;border-top:1px solid rgba(255,255,255,.05);border-bottom:1px solid rgba(255,255,255,.05);display:flex;align-items:center;gap:32px;overflow:hidden;}
.ft-tech-label{font-size:.65rem;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.2);white-space:nowrap;flex-shrink:0;}
.ft-tech-pills{display:flex;gap:10px;flex-wrap:wrap;}
.ft-tech-pill{font-size:.7rem;font-weight:500;letter-spacing:.06em;color:rgba(255,255,255,.35);background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:100px;padding:5px 14px;transition:all .25s;cursor:none;}
.ft-tech-pill:hover{color:#a78bfa;border-color:rgba(167,139,250,.3);background:rgba(167,139,250,.06);}

/* ── BOTTOM BAR ── */
.ft-bottom{position:relative;z-index:2;padding:24px 60px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;}
.ft-copy{font-size:.76rem;color:rgba(255,255,255,.22);}
.ft-copy em{color:rgba(167,139,250,.6);font-style:normal;}
.ft-legal{display:flex;gap:28px;}
.ft-legal a{font-size:.76rem;color:rgba(255,255,255,.22);text-decoration:none;cursor:none;transition:color .2s;}
.ft-legal a:hover{color:rgba(255,255,255,.55);}
.ft-made{font-size:.72rem;color:rgba(255,255,255,.18);display:flex;align-items:center;gap:6px;}
.ft-made span{color:rgba(167,139,250,.5);}

/* ── SCROLL REVEAL (reuse from main) ── */
.ft .sr{opacity:0;transition:opacity .75s ease,transform .75s ease;}
.ft .sr.sr-up{transform:translateY(32px);}
.ft .sr.in{opacity:1;transform:none;}
.ft .sr.in.delay-1{transition-delay:.06s;}
.ft .sr.in.delay-2{transition-delay:.14s;}
.ft .sr.in.delay-3{transition-delay:.22s;}
.ft .sr.in.delay-4{transition-delay:.30s;}

/* ── RESPONSIVE ── */
@media(max-width:1024px){
  .ft-main{grid-template-columns:1fr 1fr;gap:48px;}
  .ft-brand{padding-right:0;grid-column:1/-1;}
}
@media(max-width:768px){
  .ft-news{padding:48px 24px;flex-direction:column;gap:28px;}
  .ft-news-form{max-width:100%;width:100%;}
  .ft-main{grid-template-columns:1fr 1fr;padding:48px 24px 40px;}
  .ft-brand{grid-column:1/-1;}
  .ft-col{padding:0;}
  .ft-tech{padding:22px 24px;gap:16px;flex-wrap:wrap;}
  .ft-bottom{padding:20px 24px;flex-direction:column;align-items:flex-start;gap:14px;}
  .ft-legal{flex-wrap:wrap;gap:16px;}
}
@media(max-width:480px){
  .ft-main{grid-template-columns:1fr;}
  .ft-news-form{flex-direction:column;}
  .ft-news-btn{width:100%;justify-content:center;}
  .ft-news-input{border-radius:12px;}
  .ft-news-btn{border-radius:12px;}
}
`;

/* ── DATA ── */
const NAV_COLS = [
  {
    heading: "Platform",
    links: [
      { label: "Courses", badge: null },
      { label: "Tutorials", badge: null },
      { label: "Podcast", badge: null },
      { label: "Live Cohorts", badge: "Live" },
      { label: "AI Playground", badge: "New" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", badge: null },
      { label: "Blog", badge: null },
      { label: "Careers", badge: "Hiring" },
      { label: "Press Kit", badge: null },
      { label: "Contact", badge: null },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Documentation", badge: null },
      { label: "Community", badge: null },
      { label: "Changelog", badge: null },
      { label: "Open Source", badge: null },
      { label: "Affiliates", badge: null },
    ],
  },
];

const TECH_PILLS = ["Claude API","GPT-4o","Gemini","Llama 3","Midjourney","Stable Diffusion","LangChain","Vercel AI","Next.js","Supabase"];

/* ── SOCIAL SVG ICONS ── */
const Icons = {
  twitter: <svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117Z"/></svg>,
  github:  <svg viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>,
  youtube: <svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
  discord: <svg viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03z"/></svg>,
};

/* ── HOOK ── */
function useFooterInView(ref: React.RefObject<HTMLElement | null>) {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); o.disconnect(); }
    }, { threshold: 0.06, rootMargin: "0px 0px -20px 0px" });
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return vis;
}

/* ── FOOTER COMPONENT ── */
export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const vis = useFooterInView(ref as React.RefObject<HTMLElement>);

  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 5000);
  };

  const sr = (extra = "", delay = 0) =>
    `sr sr-up${vis ? ` in${delay ? ` delay-${delay}` : ""}` : ""} ${extra}`.trim();

  return (
    <>
      <style>{footerCss}</style>

      <footer className="ft" ref={ref}>
        {/* aurora + beam */}
        <div className="ft-aurora" />
        <div className="ft-beam" />

        {/* ── NEWSLETTER BAND ── */}
        <div className="ft-news">
          <div className={`ft-news-left ${sr("", 0)}`}>
            <div className="ft-news-tag">Stay in the loop</div>
            <h2 className="ft-news-h">
              Get the latest <em>AI drops</em>
            </h2>
            <p className="ft-news-sub">
              Courses, tools, tutorials — delivered weekly. No spam, ever.
            </p>
          </div>

          <div className={`ft-news-right ${sr("", 1)}`} style={{ flex: 1, minWidth: 300, maxWidth: 480 }}>
            {!sent ? (
              <form className="ft-news-form" onSubmit={handleSubmit}>
                <input
                  className="ft-news-input"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <button className="ft-news-btn" type="submit">
                  Subscribe
                </button>
              </form>
            ) : (
              <div className={`ft-news-success show`}>
                You're in! Welcome to AIEra 🎉
              </div>
            )}
            <p style={{ fontSize: ".7rem", color: "rgba(255,255,255,.2)", marginTop: 10, paddingLeft: 4 }}>
              By subscribing you agree to our Privacy Policy.
            </p>
          </div>
        </div>

        {/* ── MAIN LINK GRID ── */}
        <div className="ft-main">
          {/* Brand */}
          <div className={`ft-brand ${sr("", 0)}`}>
            <a href="#" className="ft-logo">AI<em>Era</em></a>
            <p className="ft-tagline">
              The platform where the world's best AI builders share how they ship products,
              automate workflows, and thrive in the age of AI.
            </p>

            <div className="ft-socials">
              {(Object.entries(Icons) as [string, React.ReactNode][]).map(([key, icon]) => (
                <a key={key} href="#" className="ft-social" aria-label={key}>
                  {icon}
                </a>
              ))}
            </div>

            <div className="ft-status">
              <span className="ft-status-dot" />
              All systems operational
            </div>
          </div>

          {/* Link columns */}
          {NAV_COLS.map((col, ci) => (
            <div key={ci} className={`ft-col ${sr("", ci + 1)}`}>
              <div className="ft-col-h">{col.heading}</div>
              <ul className="ft-links">
                {col.links.map((lnk, li) => (
                  <li key={li}>
                    <a href="#">
                      {lnk.label}
                      {lnk.badge && (
                        <span className={`ft-badge${lnk.badge === "New" || lnk.badge === "Hiring" ? " new" : ""}`}>
                          {lnk.badge}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

   

        {/* ── BOTTOM BAR ── */}
        <div className="ft-bottom">
          <p className="ft-copy">
            © {new Date().getFullYear()} <em>AIEra</em>. All rights reserved.
          </p>
          <nav className="ft-legal">
            {["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"].map(l => (
              <a key={l} href="#">{l}</a>
            ))}
          </nav>
          <p className="ft-made">
            Crafted with <span>♥</span> for the AI generation
          </p>
        </div>
      </footer>
    </>
  );
}