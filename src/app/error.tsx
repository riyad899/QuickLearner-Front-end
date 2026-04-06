"use client";

import Link from "next/link";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorProps) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6 text-white">

      <style>{`
        @keyframes spin-cw  { to { transform: rotate(360deg); } }
        @keyframes spin-ccw { to { transform: rotate(-360deg); } }
        @keyframes ripple {
          0%   { transform: translate(-50%,-50%) scale(1); opacity: 0.45; }
          100% { transform: translate(-50%,-50%) scale(4); opacity: 0; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes aurora-drift {
          0%,100% { transform: scale(1) rotate(0deg); }
          50%      { transform: scale(1.07) rotate(-3deg); }
        }
        @keyframes err-pulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(248,113,113,0); }
          50%      { box-shadow: 0 0 0 8px rgba(248,113,113,0.08); }
        }

        .ring-cw  { animation: spin-cw  3.4s linear infinite; }
        .ring-ccw { animation: spin-ccw 2.2s linear infinite; }
        .ring-cw2 { animation: spin-cw  1.5s linear infinite; }

        .orbit-dot-1 {
          position: absolute;
          top: 0; left: 50%;
          width: 7px; height: 7px;
          margin-left: -3.5px;
          border-radius: 9999px;
          background: #f87171;
          box-shadow: 0 0 10px rgba(248,113,113,0.9);
          transform-origin: 3.5px 72px;
          animation: spin-cw 3.4s linear infinite;
        }
        .orbit-dot-2 {
          position: absolute;
          top: 18px; left: 50%;
          width: 5px; height: 5px;
          margin-left: -2.5px;
          border-radius: 9999px;
          background: #a78bfa;
          box-shadow: 0 0 8px rgba(167,139,250,0.9);
          transform-origin: 2.5px 54px;
          animation: spin-ccw 2.2s linear infinite;
        }
        .ripple-ring {
          position: absolute;
          top: 50%; left: 50%;
          width: 144px; height: 144px;
          margin-left: -72px; margin-top: -72px;
          border-radius: 9999px;
          border: 1px solid rgba(248,113,113,0.18);
          animation: ripple 2.8s ease-out infinite;
        }
        .ripple-ring-2 { animation-delay: 1.4s; }

        .aurora { animation: aurora-drift 10s ease-in-out infinite; }

        .fade-1 { opacity:0; animation: fadeUp .7s .1s ease forwards; }
        .fade-2 { opacity:0; animation: fadeUp .7s .22s ease forwards; }
        .fade-3 { opacity:0; animation: fadeUp .7s .36s ease forwards; }
        .fade-4 { opacity:0; animation: fadeUp .7s .5s ease forwards; }
        .fade-5 { opacity:0; animation: fadeUp .7s .64s ease forwards; }
        .fade-6 { opacity:0; animation: fadeUp .7s .78s ease forwards; }

        .err-box { animation: err-pulse 2.4s ease-in-out infinite; }
        .btn-primary:hover  { background: #fca5a5; }
        .btn-secondary:hover { background: rgba(167,139,250,0.1); border-color: #a78bfa; }
      `}</style>

      {/* aurora — violet + red tones for "error" mood */}
      <div
        className="aurora pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 48% at 18% 28%, rgba(167,139,250,0.18) 0%, transparent 65%)," +
            "radial-gradient(ellipse 50% 44% at 80% 70%, rgba(248,113,113,0.14) 0%, transparent 62%)," +
            "radial-gradient(ellipse 38% 32% at 55% 5%,  rgba(220,38,38,0.07)  0%, transparent 55%)",
        }}
      />

      {/* grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "100% 56px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">

        {/* spinner — red outer orbit instead of violet to signal error */}
        <div className="relative mb-12 flex h-[144px] w-[144px] items-center justify-center">

          <div className="ripple-ring" />
          <div className="ripple-ring ripple-ring-2" />

          {/* ring 1 */}
          <div
            className="ring-cw absolute inset-0 rounded-full"
            style={{
              border: "1.5px solid transparent",
              borderTopColor: "#f87171",
              borderRightColor: "rgba(248,113,113,0.12)",
              borderBottomColor: "rgba(248,113,113,0.04)",
              borderLeftColor: "rgba(248,113,113,0.28)",
            }}
          />
          {/* ring 2 */}
          <div
            className="ring-ccw absolute rounded-full"
            style={{
              inset: "18px",
              border: "1.5px solid transparent",
              borderTopColor: "rgba(167,139,250,0.9)",
              borderRightColor: "rgba(167,139,250,0.06)",
              borderBottomColor: "rgba(167,139,250,0.22)",
              borderLeftColor: "rgba(167,139,250,0.04)",
            }}
          />
          {/* ring 3 */}
          <div
            className="ring-cw2 absolute rounded-full"
            style={{
              inset: "36px",
              border: "1.5px solid transparent",
              borderTopColor: "rgba(252,165,165,0.65)",
              borderRightColor: "rgba(252,165,165,0.3)",
              borderBottomColor: "rgba(252,165,165,0.04)",
              borderLeftColor: "rgba(252,165,165,0.12)",
            }}
          />

          <div className="orbit-dot-1" />
          <div className="orbit-dot-2" />

          {/* center — red dot for error state */}
          <div
            className="relative z-10 h-3 w-3 rounded-full"
            style={{ background: "#f87171", boxShadow: "0 0 12px rgba(248,113,113,0.85)" }}
          />
        </div>

        {/* eyebrow */}
        <p
          className="fade-1 mb-5 flex items-center gap-2 text-[10px] uppercase tracking-[0.22em]"
          style={{ color: "#a78bfa" }}
        >
          <span className="inline-block h-[1px] w-5" style={{ background: "#a78bfa" }} />
          QuickLearner
        </p>

        {/* heading */}
        <h1
          className="fade-2 font-['Syne'] font-extrabold leading-tight"
          style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)", letterSpacing: "-0.025em" }}
        >
          Something went{" "}
          <em className="not-italic" style={{ color: "#f87171" }}>wrong</em>
        </h1>

        {/* sub */}
        <p
          className="fade-3 mt-4 max-w-md text-sm leading-7"
          style={{ color: "rgba(255,255,255,0.42)" }}
        >
          We hit an unexpected issue while loading this page.
          You can retry now or return home.
        </p>

        {/* error message box */}
        {error?.message ? (
          <div
            className="err-box fade-4 mt-7 w-full max-w-md rounded-2xl border px-5 py-4 text-left text-sm leading-6"
            style={{
              background: "rgba(248,113,113,0.07)",
              border: "1px solid rgba(248,113,113,0.22)",
              color: "rgba(252,165,165,0.9)",
              fontFamily: "monospace",
            }}
          >
            <span
              className="mb-1 block text-[10px] uppercase tracking-widest"
              style={{ color: "rgba(248,113,113,0.55)" }}
            >
              Error details
            </span>
            {error.message}
            {error.digest && (
              <span
                className="mt-2 block text-[10px]"
                style={{ color: "rgba(248,113,113,0.4)" }}
              >
                digest: {error.digest}
              </span>
            )}
          </div>
        ) : null}

        {/* buttons */}
        <div className={`flex flex-wrap items-center justify-center gap-3 ${error?.message ? "fade-5 mt-8" : "fade-4 mt-10"}`}>
          <button
            type="button"
            onClick={reset}
            className="btn-primary rounded-full px-7 py-3 text-sm font-bold transition-colors"
            style={{
              fontFamily: "'Syne', sans-serif",
              background: "#f87171",
              color: "#000",
              letterSpacing: "0.04em",
            }}
          >
            Try again
          </button>
          <Link
            href="/"
            className="btn-secondary rounded-full px-7 py-3 text-sm font-bold transition-all"
            style={{
              fontFamily: "'Syne', sans-serif",
              border: "1px solid rgba(167,139,250,0.35)",
              color: "#a78bfa",
              letterSpacing: "0.04em",
            }}
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}