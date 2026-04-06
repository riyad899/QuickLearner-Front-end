"use client";

import { getCurrentUser } from "@/lib/auth/auth.service";
import { AppUser } from "@/lib/auth/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

/* ── tiny helper ── */
function Field({
  label,
  value,
  accent,
}: {
  label: string;
  value: React.ReactNode;
  accent?: "purple" | "cyan" | "green" | "red";
}) {
  const accentMap = {
    purple: { color: "#a78bfa", bg: "rgba(167,139,250,0.08)", border: "rgba(167,139,250,0.2)" },
    cyan:   { color: "#60d0f0", bg: "rgba(96,208,240,0.08)",  border: "rgba(96,208,240,0.2)"  },
    green:  { color: "#86efac", bg: "rgba(134,239,172,0.08)", border: "rgba(134,239,172,0.2)" },
    red:    { color: "#f87171", bg: "rgba(248,113,113,0.08)", border: "rgba(248,113,113,0.2)" },
  };
  const a = accent ? accentMap[accent] : null;

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 16,
        padding: "18px 22px",
        transition: "border-color 0.3s, background 0.3s",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(167,139,250,0.3)";
        (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.05)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)";
        (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.03)";
      }}
    >
      <p
        style={{
          fontSize: "0.62rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.35)",
          marginBottom: 8,
        }}
      >
        {label}
      </p>
      {a ? (
        <span
          style={{
            display: "inline-block",
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: a.color,
            background: a.bg,
            border: `1px solid ${a.border}`,
            borderRadius: 100,
            padding: "3px 14px",
          }}
        >
          {value}
        </span>
      ) : (
        <p
          style={{
            fontSize: "0.9rem",
            fontWeight: 600,
            color: "#fff",
            wordBreak: "break-all",
          }}
        >
          {value ?? "—"}
        </p>
      )}
    </div>
  );
}

export default function MyProfilePage() {
  const pathname = usePathname();
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCurrentUser();
      setUser(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load profile.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProfile();
  }, [pathname, loadProfile]);

  useEffect(() => {
    const onFocus = () => {
      void loadProfile();
    };

    const onPageShow = () => {
      void loadProfile();
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void loadProfile();
      }
    };

    window.addEventListener("focus", onFocus);
    window.addEventListener("pageshow", onPageShow);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [loadProfile]);

  const joinedDate = useMemo(() => {
    if (!user?.createdAt) return "—";
    const d = new Date(user.createdAt);
    return Number.isNaN(d.getTime())
      ? "—"
      : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }, [user?.createdAt]);

  const initials = useMemo(() => {
    if (!user?.name) return "?";
    return user.name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  }, [user?.name]);

  /* role → accent colour */
  const roleAccent: "purple" | "cyan" | "green" =
    user?.role === "INSTRUCTOR" ? "cyan" : user?.role === "SUPER_ADMIN" || user?.role === "ADMIN" ? "green" : "purple";

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        background: "#000",
        color: "#fff",
        overflowX: "hidden",
      }}
    >
      {/* ── Aurora blobs ── */}
      <div
        aria-hidden
        style={{
          pointerEvents: "none",
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background:
            "radial-gradient(ellipse 55% 50% at 12% 18%, rgba(139,92,246,0.18) 0%, transparent 60%)," +
            "radial-gradient(ellipse 65% 55% at 88% 82%, rgba(96,208,240,0.10) 0%, transparent 58%)," +
            "radial-gradient(ellipse 40% 30% at 55% 4%,  rgba(139,92,246,0.07) 0%, transparent 55%)",
        }}
      />

      {/* ── Grid lines ── */}
      <div
        aria-hidden
        style={{
          pointerEvents: "none",
          position: "absolute",
          inset: 0,
          zIndex: 0,
          opacity: 0.035,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "100% 52px",
        }}
      />

      {/* ── Content ── */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 900,
          margin: "0 auto",
          /* push content below the fixed navbar (~84 px) */
          padding: "100px 24px 80px",
        }}
      >
        {/* Eyebrow */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <div style={{ width: 28, height: 1, background: "#a78bfa" }} />
          <span
            style={{
              fontSize: "0.62rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#a78bfa",
              fontWeight: 600,
            }}
          >
            Learner Account
          </span>
        </div>

        {/* Heading */}
        <h1
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2.4rem, 5vw, 4rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            marginBottom: 48,
          }}
        >
          My <span style={{ color: "#a78bfa" }}>Profile</span>
        </h1>

        {/* ── Loading ── */}
        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: "rgba(255,255,255,0.45)", fontSize: "0.9rem" }}>
            <span
              style={{
                display: "inline-block",
                width: 18,
                height: 18,
                borderRadius: "50%",
                border: "2px solid #a78bfa",
                borderTopColor: "transparent",
                animation: "spin 0.7s linear infinite",
              }}
            />
            Loading your profile…
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          </div>
        )}

        {/* ── Error ── */}
        {error && (
          <div
            style={{
              borderRadius: 14,
              border: "1px solid rgba(248,113,113,0.3)",
              background: "rgba(248,113,113,0.08)",
              padding: "16px 20px",
              fontSize: "0.88rem",
              color: "#fca5a5",
            }}
          >
            {error}
          </div>
        )}

        {/* ── Main content ── */}
        {!loading && !error && (
          <>
            {/* Avatar + identity row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                marginBottom: 40,
                flexWrap: "wrap",
              }}
            >
              {/* Avatar */}
              <div style={{ position: "relative", flexShrink: 0 }}>
                <div
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: "50%",
                    border: "1.5px solid rgba(167,139,250,0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.7rem",
                    fontWeight: 800,
                    color: "#e9d5ff",
                    fontFamily: "'Syne', sans-serif",
                    background:
                      "radial-gradient(circle at 30% 30%, rgba(167,139,250,0.35), rgba(96,208,240,0.06) 80%)",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  {initials}
                </div>
                {/* glow */}
                <div
                  style={{
                    position: "absolute",
                    inset: -6,
                    borderRadius: "50%",
                    background: "rgba(139,92,246,0.22)",
                    filter: "blur(14px)",
                    zIndex: 0,
                  }}
                />
              </div>

              {/* Name / Email / Status */}
              <div>
                <p style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: 4 }}>
                  {user?.name}
                </p>
                <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.45)", marginBottom: 10 }}>
                  {user?.email}
                </p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {/* Status badge */}
                  <span
                    style={{
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: user?.status === "ACTIVE" ? "#86efac" : "#f87171",
                      background: user?.status === "ACTIVE" ? "rgba(134,239,172,0.1)" : "rgba(248,113,113,0.1)",
                      border: `1px solid ${user?.status === "ACTIVE" ? "rgba(134,239,172,0.25)" : "rgba(248,113,113,0.25)"}`,
                      borderRadius: 100,
                      padding: "3px 13px",
                    }}
                  >
                    {user?.status ?? "active"}
                  </span>
                  {/* Role badge */}
                  <span
                    style={{
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#a78bfa",
                      background: "rgba(167,139,250,0.1)",
                      border: "1px solid rgba(167,139,250,0.25)",
                      borderRadius: 100,
                      padding: "3px 13px",
                    }}
                  >
                    {user?.role}
                  </span>
                </div>
              </div>
            </div>

            {/* ── Divider ── */}
            <div
              style={{
                height: 1,
                background: "linear-gradient(90deg, rgba(167,139,250,0.3), rgba(96,208,240,0.15), transparent)",
                marginBottom: 32,
              }}
            />

            {/* ── Info cards ── */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                gap: 14,
                marginBottom: 40,
              }}
            >
              <Field label="Full Name"       value={user?.name} />
              <Field label="Email Address"   value={user?.email} />
              <Field label="Role"            value={user?.role}   accent={roleAccent} />
              <Field label="Account Status"  value={user?.status} accent={user?.status === "ACTIVE" ? "green" : "red"} />
              <Field
                label="Email Verified"
                value={user?.emailVerified ? "Verified ✓" : "Not Verified"}
                accent={user?.emailVerified ? "cyan" : "red"}
              />
              <Field label="Member Since"    value={joinedDate} />
            </div>

            {/* ── Action buttons ── */}
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link
                href="/"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 28px",
                  borderRadius: 100,
                  background: "#a78bfa",
                  color: "#000",
                  fontSize: "0.84rem",
                  fontWeight: 700,
                  fontFamily: "'Syne', sans-serif",
                  letterSpacing: "0.04em",
                  textDecoration: "none",
                  transition: "background 0.2s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "#c4b5fd";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "#a78bfa";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                }}
              >
                ← Back to Home
              </Link>

              <Link
                href="/change-password"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 28px",
                  borderRadius: 100,
                  background: "transparent",
                  border: "1px solid rgba(167,139,250,0.4)",
                  color: "#c4b5fd",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  transition: "border-color 0.2s, color 0.2s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "#a78bfa";
                  el.style.color = "#fff";
                  el.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "rgba(167,139,250,0.4)";
                  el.style.color = "#c4b5fd";
                  el.style.transform = "translateY(0)";
                }}
              >
                Change Password
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}