"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/auth.service";
import { Role } from "@/lib/auth/types";

function getRedirectPath(role?: Role | null): string {
  if (role === Role.STUDENT) {
    return "/";
  }
  if (role === Role.INSTRUCTOR) {
    return "/instructor/dashboard";
  }
  if (role === Role.ADMIN || role === Role.SUPER_ADMIN) {
    return "/admin/dashboard";
  }
  // Fallback for unknown roles
  return "/";
}

export default function GoogleCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    async function resolveAndRedirect() {
      const MAX_ATTEMPTS = 5;
      const DELAY_MS = 400;

      for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        try {
          const user = await getCurrentUser();
          if (cancelled) return;
          router.replace(getRedirectPath(user?.role));
          return;
        } catch {
          if (attempt < MAX_ATTEMPTS - 1) {
            await new Promise((res) => setTimeout(res, DELAY_MS * (attempt + 1)));
            continue;
          }
          // All attempts failed — fall back to home
          if (!cancelled) {
            router.replace("/");
          }
        }
      }
    }

    void resolveAndRedirect();

    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#000",
        color: "#fff",
        fontFamily: "'DM Sans', sans-serif",
        gap: 16,
      }}
    >
      {/* Spinner */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          border: "3px solid rgba(167,139,250,0.2)",
          borderTopColor: "#a78bfa",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem" }}>
        Signing you in…
      </p>
    </div>
  );
}
