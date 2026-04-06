"use client";

import { verifyEmail } from "@/lib/auth/auth.service";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const COUNTDOWN_SECONDS = 120;

function formatTimer(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const email = useMemo(() => searchParams.get("email")?.trim() ?? "", [searchParams]);

  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);

  useEffect(() => {
    if (countdown <= 0) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setCountdown((current) => (current <= 1 ? 0 : current - 1));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [countdown]);

  const mutation = useMutation({
    mutationFn: () => verifyEmail({ email, otp: otp.trim() }),
    onSuccess: () => {
      router.push(`/signin?email=${encodeURIComponent(email)}`);
    },
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || otp.trim().length === 0) {
      return;
    }

    mutation.mutate();
  };

  const resetTimer = () => {
    setCountdown(COUNTDOWN_SECONDS);
  };

  const canSubmit = Boolean(email && otp.trim().length > 0 && !mutation.isPending);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_22%,rgba(167,139,250,0.24),transparent_40%),radial-gradient(circle_at_78%_70%,rgba(96,208,240,0.14),transparent_44%)]" />

      <section className="relative w-full max-w-xl rounded-3xl border border-white/10 bg-white/3 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-10">
        <p className="mb-3 text-xs uppercase tracking-[0.24em] text-violet-300">QuickLearner</p>
        <h1 className="font-['Syne'] text-3xl font-bold sm:text-4xl">Verify your email</h1>

        {email ? (
          <p className="mt-3 text-sm leading-7 text-white/65 sm:text-base">
            We sent a verification code to <span className="font-semibold text-white">{email}</span>.
          </p>
        ) : (
          <p className="mt-3 text-sm leading-7 text-red-200/90 sm:text-base">
            Missing email. Please go back to <Link href="/signup" className="text-violet-300 underline">sign up</Link>.
          </p>
        )}

        <div className="mt-5 rounded-2xl border border-violet-300/25 bg-violet-400/10 p-4 text-sm text-violet-100/90">
          Code expires in: <span className="font-semibold">{formatTimer(countdown)}</span>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-white/60">Verification code</label>
            <input
              type="text"
              inputMode="numeric"
              value={otp}
              onChange={(event) => setOtp(event.target.value)}
              placeholder="Enter code"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-violet-300/70"
            />
          </div>

          {mutation.error instanceof Error ? (
            <div className="rounded-xl border border-red-300/25 bg-red-400/10 p-3 text-sm text-red-100/95">
              {mutation.error.message}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full rounded-full bg-violet-300 px-6 py-3 text-sm font-semibold text-black transition hover:bg-violet-200 disabled:cursor-not-allowed disabled:opacity-55"
          >
            {mutation.isPending ? "Verifying..." : "Verify email"}
          </button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
          <Link href="/signin" className="text-violet-200 transition hover:text-violet-100">
            Back to sign in
          </Link>

          <button
            type="button"
            disabled={countdown > 0}
            onClick={resetTimer}
            className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.14em] text-white/75 transition hover:border-white/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
          >
            Resend in {formatTimer(countdown)}
          </button>
        </div>
      </section>
    </main>
  );
}
