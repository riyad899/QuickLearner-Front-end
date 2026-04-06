export default function Loading() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-7 overflow-hidden bg-black">
      <style>{`
        @keyframes spin-cw  { to { transform: rotate(360deg); } }
        @keyframes spin-ccw { to { transform: rotate(-360deg); } }
        @keyframes dot-pulse {
          0%, 100% { transform: scale(1);   opacity: 1;   }
          50%       { transform: scale(0.7); opacity: 0.5; }
        }
        @keyframes ripple {
          0%   { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(3); opacity: 0;   }
        }
        @keyframes text-fade {
          0%, 100% { opacity: 0.35; }
          50%       { opacity: 0.7;  }
        }

        .ring-1 { animation: spin-cw  2.4s linear infinite; }
        .ring-2 { animation: spin-ccw 1.7s linear infinite; }
        .ring-3 { animation: spin-cw  1.1s linear infinite; }

        .orbit-1 {
          position: absolute;
          top: 0; left: 50%;
          width: 6px; height: 6px;
          margin-left: -3px;
          border-radius: 9999px;
          background: #a78bfa;
          box-shadow: 0 0 8px rgba(167,139,250,0.8);
          transform-origin: 3px 60px;
          animation: spin-cw 2.4s linear infinite;
        }
        .orbit-2 {
          position: absolute;
          top: 14px; left: 50%;
          width: 4px; height: 4px;
          margin-left: -2px;
          border-radius: 9999px;
          background: #60d0f0;
          box-shadow: 0 0 6px rgba(96,208,240,0.8);
          transform-origin: 2px 46px;
          animation: spin-ccw 1.7s linear infinite;
        }
        .center-ripple::after {
          content: '';
          position: absolute;
          inset: -6px;
          border-radius: 9999px;
          border: 1px solid rgba(167,139,250,0.25);
          animation: ripple 1.8s ease-out infinite;
        }
        .dot-pulse  { animation: dot-pulse 1.8s ease-in-out infinite; }
        .text-breathe { animation: text-fade 1.8s ease-in-out infinite; }
      `}</style>

      {/* spinner scene */}
      <div className="relative flex h-[120px] w-[120px] items-center justify-center">

        {/* ring 1 — outermost */}
        <div
          className="ring-1 absolute inset-0 rounded-full"
          style={{
            border: "1.5px solid transparent",
            borderTopColor: "#a78bfa",
            borderRightColor: "rgba(167,139,250,0.15)",
            borderBottomColor: "rgba(167,139,250,0.05)",
            borderLeftColor: "rgba(167,139,250,0.3)",
          }}
        />

        {/* ring 2 — middle */}
        <div
          className="ring-2 absolute rounded-full"
          style={{
            inset: "14px",
            border: "1.5px solid transparent",
            borderTopColor: "rgba(96,208,240,0.9)",
            borderRightColor: "rgba(96,208,240,0.08)",
            borderBottomColor: "rgba(96,208,240,0.25)",
            borderLeftColor: "rgba(96,208,240,0.05)",
          }}
        />

        {/* ring 3 — innermost */}
        <div
          className="ring-3 absolute rounded-full"
          style={{
            inset: "28px",
            border: "1.5px solid transparent",
            borderTopColor: "rgba(196,181,253,0.7)",
            borderRightColor: "rgba(196,181,253,0.4)",
            borderBottomColor: "rgba(196,181,253,0.05)",
            borderLeftColor: "rgba(196,181,253,0.15)",
          }}
        />

        {/* orbiting dot on outer ring */}
        <div className="orbit-1" />

        {/* orbiting dot on middle ring */}
        <div className="orbit-2" />

        {/* center dot with ripple */}
        <div
          className="dot-pulse center-ripple relative z-10 h-3 w-3 rounded-full"
          style={{ background: "#a78bfa" }}
        />
      </div>

      {/* label */}
      <p
        className="text-breathe font-['Syne'] text-[13px] font-bold uppercase tracking-[0.14em]"
        style={{ color: "rgba(255,255,255,0.35)" }}
      >
        Loading
      </p>
    </main>
  );
}