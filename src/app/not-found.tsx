import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6 text-white">

      <style>{`
        @keyframes spin-cw  { to { transform: rotate(360deg); } }
        @keyframes spin-ccw { to { transform: rotate(-360deg); } }
        @keyframes ripple {
          0%   { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
          100% { transform: translate(-50%, -50%) scale(4); opacity: 0;   }
        }
        @keyframes glitch-top {
          0%,89%,100% { transform: translate(0); }
          90%  { transform: translate(-3px, 1px); }
          92%  { transform: translate(3px, -1px); }
          94%  { transform: translate(0); }
          96%  { transform: translate(-2px, 0); }
          98%  { transform: translate(2px, 1px); }
        }
        @keyframes glitch-bot {
          0%,89%,100% { transform: translate(0); }
          90%  { transform: translate(3px, -1px); }
          92%  { transform: translate(-3px, 1px); }
          94%  { transform: translate(0); }
          96%  { transform: translate(2px, 0); }
          98%  { transform: translate(-2px, -1px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes aurora-shift {
          0%,100% { transform: scale(1) rotate(0deg); }
          50%      { transform: scale(1.08) rotate(4deg); }
        }

        .ring-cw  { animation: spin-cw  3.2s linear infinite; }
        .ring-ccw { animation: spin-ccw 2.1s linear infinite; }
        .ring-cw2 { animation: spin-cw  1.4s linear infinite; }

        .glitch-num { position: relative; display: inline-block; }
        .glitch-num::before,
        .glitch-num::after {
          content: attr(data-text);
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
        }
        .glitch-num::before {
          color: #a78bfa;
          animation: glitch-top 5s infinite linear;
          clip-path: polygon(0 0, 100% 0, 100% 35%, 0 35%);
        }
        .glitch-num::after {
          color: #60d0f0;
          animation: glitch-bot 5s infinite linear;
          clip-path: polygon(0 65%, 100% 65%, 100% 100%, 0 100%);
        }

        .fade-1 { opacity:0; animation: fadeUp .7s .1s ease forwards; }
        .fade-2 { opacity:0; animation: fadeUp .7s .25s ease forwards; }
        .fade-3 { opacity:0; animation: fadeUp .7s .4s ease forwards; }
        .fade-4 { opacity:0; animation: fadeUp .7s .55s ease forwards; }
        .fade-5 { opacity:0; animation: fadeUp .7s .7s ease forwards; }

        .aurora { animation: aurora-shift 9s ease-in-out infinite; }

        .orbit-dot-1 {
          position: absolute;
          top: 0; left: 50%;
          width: 7px; height: 7px;
          margin-left: -3.5px;
          border-radius: 9999px;
          background: #a78bfa;
          box-shadow: 0 0 10px rgba(167,139,250,0.9);
          transform-origin: 3.5px 72px;
          animation: spin-cw 3.2s linear infinite;
        }
        .orbit-dot-2 {
          position: absolute;
          top: 18px; left: 50%;
          width: 5px; height: 5px;
          margin-left: -2.5px;
          border-radius: 9999px;
          background: #60d0f0;
          box-shadow: 0 0 8px rgba(96,208,240,0.9);
          transform-origin: 2.5px 54px;
          animation: spin-ccw 2.1s linear infinite;
        }
        .ripple-ring {
          position: absolute;
          top: 50%; left: 50%;
          width: 144px; height: 144px;
          margin-left: -72px; margin-top: -72px;
          border-radius: 9999px;
          border: 1px solid rgba(167,139,250,0.2);
          animation: ripple 2.8s ease-out infinite;
          transform-origin: center;
        }
        .ripple-ring-2 {
          animation-delay: 1.4s;
        }

        .btn-primary:hover { background: #c4b5fd; }
        .btn-secondary:hover { background: rgba(167,139,250,0.1); border-color: #a78bfa; }
      `}</style>

      {/* aurora bg */}
      <div
        className="aurora pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 18% 28%, rgba(167,139,250,0.2) 0%, transparent 65%)," +
            "radial-gradient(ellipse 48% 44% at 82% 72%, rgba(96,208,240,0.12) 0%, transparent 60%)," +
            "radial-gradient(ellipse 35% 30% at 58% 8%,  rgba(139,92,246,0.08) 0%, transparent 55%)",
        }}
      />

      {/* subtle grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "100% 56px",
        }}
      />

      {/* content */}
      <div className="relative z-10 flex flex-col items-center text-center">

        {/* spinner */}
        <div className="relative mb-12 flex h-[144px] w-[144px] items-center justify-center">

          {/* ripple rings */}
          <div className="ripple-ring" />
          <div className="ripple-ring ripple-ring-2" />

          {/* ring 1 */}
          <div
            className="ring-cw absolute inset-0 rounded-full"
            style={{
              border: "1.5px solid transparent",
              borderTopColor: "#a78bfa",
              borderRightColor: "rgba(167,139,250,0.12)",
              borderBottomColor: "rgba(167,139,250,0.04)",
              borderLeftColor: "rgba(167,139,250,0.28)",
            }}
          />
          {/* ring 2 */}
          <div
            className="ring-ccw absolute rounded-full"
            style={{
              inset: "18px",
              border: "1.5px solid transparent",
              borderTopColor: "rgba(96,208,240,0.9)",
              borderRightColor: "rgba(96,208,240,0.06)",
              borderBottomColor: "rgba(96,208,240,0.22)",
              borderLeftColor: "rgba(96,208,240,0.04)",
            }}
          />
          {/* ring 3 */}
          <div
            className="ring-cw2 absolute rounded-full"
            style={{
              inset: "36px",
              border: "1.5px solid transparent",
              borderTopColor: "rgba(196,181,253,0.65)",
              borderRightColor: "rgba(196,181,253,0.35)",
              borderBottomColor: "rgba(196,181,253,0.04)",
              borderLeftColor: "rgba(196,181,253,0.12)",
            }}
          />

          <div className="orbit-dot-1" />
          <div className="orbit-dot-2" />

          {/* center */}
          <div
            className="relative z-10 h-3 w-3 rounded-full"
            style={{ background: "#a78bfa", boxShadow: "0 0 12px rgba(167,139,250,0.8)" }}
          />
        </div>

        {/* eyebrow */}
        <p
          className="fade-1 mb-5 flex items-center gap-2 text-[10px] uppercase tracking-[0.22em]"
          style={{ color: "#a78bfa" }}
        >
          <span
            className="inline-block h-[1px] w-5"
            style={{ background: "#a78bfa" }}
          />
          QuickLearner
        </p>

        {/* 404 */}
        <h1
          className="fade-2 glitch-num font-['Syne'] font-extrabold leading-none"
          data-text="404"
          style={{ fontSize: "clamp(6rem, 18vw, 11rem)", letterSpacing: "-0.04em" }}
        >
          404
        </h1>

        {/* heading */}
        <h2
          className="fade-3 mt-3 font-['Syne'] font-bold"
          style={{ fontSize: "clamp(1.25rem, 3vw, 1.75rem)", color: "rgba(255,255,255,0.75)" }}
        >
          Page not found
        </h2>

        {/* desc */}
        <p
          className="fade-4 mt-4 max-w-md text-sm leading-7"
          style={{ color: "rgba(255,255,255,0.4)" }}
        >
          This route doesn't exist or may have moved.
          Let's get you back to your learning path.
        </p>

        {/* buttons */}
        <div className="fade-5 mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="btn-primary rounded-full px-7 py-3 text-sm font-bold transition-colors"
            style={{
              fontFamily: "'Syne', sans-serif",
              background: "#a78bfa",
              color: "#000",
              letterSpacing: "0.04em",
            }}
          >
            Go home
          </Link>
          <Link
            href="/dashboard"
            className="btn-secondary rounded-full px-7 py-3 text-sm font-bold transition-all"
            style={{
              fontFamily: "'Syne', sans-serif",
              border: "1px solid rgba(167,139,250,0.35)",
              color: "#a78bfa",
              letterSpacing: "0.04em",
            }}
          >
            Open dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}