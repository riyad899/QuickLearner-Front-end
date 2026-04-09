"use client";

/**
 * AIEraSignUp.tsx
 * ─────────────────────────────────────────────
 * Usage:
 *   import SignUpPage from "./AIEraSignUp";
 *   <SignUpPage onSuccess={(user) => router.push("/onboarding")} />
 *
 * Peer deps:
 *   @tanstack/react-query  ^5
 *   (wrap your app in <QueryClientProvider client={queryClient}>)
 * ─────────────────────────────────────────────
 */

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  useMutation,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { signUpWithEmailAndPassword, startGoogleSignIn } from "@/lib/auth/auth.service";
import { AppUser, Role } from "@/lib/auth/types";

/* ─── types ─── */
interface SignUpFields {
  name: string;
  email: string;
  password: string;
  confirm: string;
  agree: boolean;
}

interface FieldErrors {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
  agree?: string;
}

type AuthUser = AppUser;

interface SignUpProps {
  onSuccess?: (user: AuthUser) => void;
  onNavigateSignIn?: () => void;
}

async function signUpApi(data: Omit<SignUpFields, "confirm" | "agree">): Promise<AuthUser> {
  return signUpWithEmailAndPassword({
    ...data,
    role: Role.STUDENT,
  });
}

function getPostAuthRedirectPath(user: AuthUser): string {
  if (user.role === Role.STUDENT) {
    return "/";
  }

  if (user.role === Role.INSTRUCTOR) {
    return "/instructor/dashboard";
  }

  if (user.role === Role.ADMIN || user.role === Role.SUPER_ADMIN) {
    return "/admin/dashboard";
  }

  return "/";
}

/* ─── validation ─── */
function validateSignUp(f: SignUpFields): FieldErrors {
  const errs: FieldErrors = {};
  if (!f.name.trim()) {
    errs.name = "Full name is required.";
  } else if (f.name.trim().length < 2) {
    errs.name = "Name must be at least 2 characters.";
  }
  if (!f.email.trim()) {
    errs.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    errs.email = "Enter a valid email address.";
  }
  if (!f.password) {
    errs.password = "Password is required.";
  } else if (f.password.length < 8) {
    errs.password = "Password must be at least 8 characters.";
  } else if (!/[A-Z]/.test(f.password)) {
    errs.password = "Include at least one uppercase letter.";
  } else if (!/[0-9]/.test(f.password)) {
    errs.password = "Include at least one number.";
  }
  if (!f.confirm) {
    errs.confirm = "Please confirm your password.";
  } else if (f.confirm !== f.password) {
    errs.confirm = "Passwords do not match.";
  }
  if (!f.agree) {
    errs.agree = "You must accept the terms to continue.";
  }
  return errs;
}

/* ─── password strength ─── */
function getStrength(pw: string): { level: number; label: string; color: string } {
  if (!pw) return { level: 0, label: "", color: "" };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { label: "", color: "" },
    { label: "Weak", color: "#f87171" },
    { label: "Fair", color: "#fbbf24" },
    { label: "Good", color: "#60d0f0" },
    { label: "Strong", color: "#86efac" },
  ];
  return { level: score, ...map[score] };
}

/* ─── CSS (shared with sign-in, extended) ─── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
html,body{height:100%;}
body{background:#000;color:#fff;font-family:'DM Sans',sans-serif;overflow-x:hidden;}

.auth-page{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;background:#000;}

/* LEFT PANEL */
.auth-left{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:60px 48px;z-index:10;background:rgba(0,0,0,.96);border-right:1px solid rgba(255,255,255,.06);}
.auth-left-inner{width:100%;max-width:420px;}

/* RIGHT PANEL */
.auth-right{position:relative;overflow:hidden;}
.auth-right-img{position:absolute;inset:-10%;width:120%;height:120%;object-fit:cover;object-position:center;filter:saturate(1.4) brightness(.55);will-change:transform;animation:authImgBreathe 10s ease-in-out infinite;}
@keyframes authImgBreathe{0%,100%{transform:scale(1) translateY(0);}50%{transform:scale(1.04) translateY(-10px);}}
.auth-right-overlay{position:absolute;inset:0;background:linear-gradient(to right,rgba(0,0,0,.72) 0%,rgba(0,0,0,.12) 100%);}
.auth-right-glow{position:absolute;bottom:-10%;left:20%;width:70%;height:280px;background:radial-gradient(ellipse,rgba(139,92,246,.38),rgba(80,60,200,.18) 45%,transparent 72%);filter:blur(38px);animation:authGlowPulse 5s ease-in-out infinite alternate;}
@keyframes authGlowPulse{from{opacity:.5;transform:scaleX(.85);}to{opacity:1;transform:scaleX(1.1);}}
.auth-right-dust{position:absolute;inset:0;pointer-events:none;z-index:3;}

/* stats on right panel */
.auth-right-stats{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:10;display:flex;flex-direction:column;gap:14px;width:270px;}
.auth-stat-card{background:rgba(5,3,16,.78);border:1px solid rgba(167,139,250,.18);border-radius:16px;padding:18px 22px;backdrop-filter:blur(16px);animation:authCardIn 1s ease both;}
.auth-stat-card:nth-child(2){animation-delay:.2s;}
.auth-stat-card:nth-child(3){animation-delay:.4s;}
@keyframes authCardIn{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}
.auth-stat-n{font-family:'Syne',sans-serif;font-weight:800;font-size:1.7rem;color:#fff;line-height:1;margin-bottom:4px;}
.auth-stat-n em{color:#a78bfa;font-style:normal;}
.auth-stat-l{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.3);}

/* badge */
.auth-right-badge{position:absolute;top:7%;left:50%;transform:translateX(-50%);z-index:10;display:flex;align-items:center;gap:10px;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.1);border-radius:100px;padding:10px 20px;backdrop-filter:blur(12px);white-space:nowrap;animation:authCardIn .8s .3s ease both;}
.auth-right-badge-dot{width:7px;height:7px;border-radius:50%;background:#a78bfa;box-shadow:0 0 8px rgba(167,139,250,.7);animation:statusPulse 2.4s ease-in-out infinite;}
@keyframes statusPulse{0%,100%{opacity:1;}50%{opacity:.4;}}
.auth-right-badge-text{font-size:.74rem;color:rgba(255,255,255,.6);}
.auth-right-badge strong{color:#fff;font-weight:600;}

/* LOGO */
.auth-logo{font-family:'Syne',sans-serif;font-weight:800;font-size:1.15rem;color:#fff;text-decoration:none;letter-spacing:.03em;margin-bottom:40px;display:block;}
.auth-logo em{color:#a78bfa;font-style:normal;}

/* HEADINGS */
.auth-eyebrow{display:flex;align-items:center;gap:10px;font-size:.65rem;letter-spacing:.18em;text-transform:uppercase;color:#a78bfa;margin-bottom:14px;}
.auth-eyebrow::before{content:'';width:20px;height:1px;background:#a78bfa;}
.auth-h1{font-family:'Syne',sans-serif;font-weight:800;font-size:2rem;line-height:1.08;letter-spacing:-.02em;margin-bottom:8px;}
.auth-h1 em{color:#a78bfa;font-style:normal;}
.auth-sub{font-size:.85rem;color:rgba(255,255,255,.38);line-height:1.6;margin-bottom:28px;}

/* FORM */
.auth-form{display:flex;flex-direction:column;gap:16px;}
.auth-field{display:flex;flex-direction:column;gap:7px;}
.auth-label{font-size:.74rem;font-weight:500;letter-spacing:.06em;color:rgba(255,255,255,.45);text-transform:uppercase;}
.auth-input-wrap{position:relative;}
.auth-input{width:100%;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:13px 16px 13px 44px;font-family:'DM Sans',sans-serif;font-size:.9rem;color:#fff;outline:none;transition:border-color .25s,background .25s,box-shadow .25s;}
.auth-input::placeholder{color:rgba(255,255,255,.22);}
.auth-input:focus{border-color:rgba(167,139,250,.55);background:rgba(167,139,250,.04);box-shadow:0 0 0 3px rgba(167,139,250,.1);}
.auth-input.error{border-color:rgba(248,113,113,.5);background:rgba(248,113,113,.04);}
.auth-input.error:focus{box-shadow:0 0 0 3px rgba(248,113,113,.1);}
.auth-input.valid{border-color:rgba(134,239,172,.4);}
.auth-input-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:rgba(255,255,255,.25);pointer-events:none;transition:color .25s;display:flex;}
.auth-input-wrap:focus-within .auth-input-icon{color:rgba(167,139,250,.7);}
.auth-input-valid{position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#86efac;pointer-events:none;display:flex;}
.auth-eye{position:absolute;right:14px;top:50%;transform:translateY(-50%);background:none;border:none;color:rgba(255,255,255,.3);cursor:pointer;padding:4px;display:flex;transition:color .2s;}
.auth-eye:hover{color:rgba(255,255,255,.7);}

/* errors */
.auth-err{font-size:.75rem;color:#f87171;display:flex;align-items:center;gap:5px;animation:errShake .3s ease;}
@keyframes errShake{0%,100%{transform:translateX(0);}25%{transform:translateX(-4px);}75%{transform:translateX(4px);}}
.auth-err::before{content:'!';width:14px;height:14px;border-radius:50%;background:rgba(248,113,113,.18);display:flex;align-items:center;justify-content:center;font-size:.62rem;font-weight:700;flex-shrink:0;}

/* password strength bar */
.auth-strength{display:flex;gap:4px;margin-top:6px;}
.auth-strength-seg{flex:1;height:3px;border-radius:100px;background:rgba(255,255,255,.08);transition:background .35s;}
.auth-strength-row{display:flex;justify-content:space-between;margin-top:3px;}
.auth-strength-label{font-size:.68rem;color:rgba(255,255,255,.28);}

/* match indicator */
.auth-match{font-size:.72rem;display:flex;align-items:center;gap:5px;margin-top:3px;}
.auth-match.ok{color:#86efac;}
.auth-match.no{color:#f87171;}

/* checkbox */
.auth-check-row{display:flex;align-items:flex-start;gap:10px;}
.auth-check-input{width:17px;height:17px;border:1px solid rgba(255,255,255,.18);border-radius:4px;background:rgba(255,255,255,.04);cursor:pointer;appearance:none;-webkit-appearance:none;flex-shrink:0;margin-top:1px;position:relative;transition:border-color .2s,background .2s;}
.auth-check-input:checked{background:#a78bfa;border-color:#a78bfa;}
.auth-check-input:checked::after{content:'✓';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:.65rem;font-weight:700;color:#000;}
.auth-check-label{font-size:.8rem;color:rgba(255,255,255,.38);line-height:1.55;cursor:pointer;}
.auth-check-label a{color:rgba(167,139,250,.7);text-decoration:none;transition:color .2s;}
.auth-check-label a:hover{color:#a78bfa;}

/* server error */
.auth-server-err{display:flex;align-items:flex-start;gap:10px;background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.25);border-radius:10px;padding:13px 14px;font-size:.82rem;color:#f87171;animation:errShake .3s ease;}
.auth-server-err svg{width:16px;height:16px;flex-shrink:0;margin-top:1px;}

/* oauth */
.auth-divider{display:flex;align-items:center;gap:14px;margin:2px 0;}
.auth-divider::before,.auth-divider::after{content:'';flex:1;height:1px;background:rgba(255,255,255,.08);}
.auth-divider span{font-size:.72rem;color:rgba(255,255,255,.25);letter-spacing:.06em;}
.auth-oauth{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px;}
.auth-oauth-btn{display:flex;align-items:center;justify-content:center;gap:9px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:11px;font-size:.82rem;color:rgba(255,255,255,.6);cursor:pointer;transition:all .25s;}
.auth-oauth-btn:hover{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2);color:#fff;}
.auth-oauth-btn svg{width:17px;height:17px;flex-shrink:0;}

/* submit */
.auth-submit{position:relative;width:100%;font-family:'Syne',sans-serif;font-weight:700;font-size:.9rem;letter-spacing:.05em;background:#a78bfa;color:#000;border:none;border-radius:12px;padding:15px;cursor:pointer;overflow:hidden;transition:background .2s,transform .15s;margin-top:4px;}
.auth-submit::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.22),transparent);opacity:0;transition:opacity .3s;}
.auth-submit:hover:not(:disabled){background:#c4b5fd;transform:translateY(-2px);}
.auth-submit:hover::after{opacity:1;}
.auth-submit:disabled{opacity:.6;cursor:not-allowed;transform:none;}
.auth-submit-loader{display:inline-flex;align-items:center;gap:10px;}
.auth-spinner{width:16px;height:16px;border:2px solid rgba(0,0,0,.2);border-top-color:#000;border-radius:50%;animation:spin .7s linear infinite;}
@keyframes spin{to{transform:rotate(360deg);}}

/* progress steps */
.auth-steps{display:flex;align-items:center;gap:8px;margin-bottom:32px;}
.auth-step{display:flex;align-items:center;gap:8px;}
.auth-step-dot{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-weight:700;font-size:.72rem;transition:all .3s;flex-shrink:0;}
.auth-step-dot.active{background:#a78bfa;color:#000;box-shadow:0 0 16px rgba(167,139,250,.4);}
.auth-step-dot.done{background:rgba(134,239,172,.15);border:1px solid rgba(134,239,172,.4);color:#86efac;}
.auth-step-dot.idle{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.3);}
.auth-step-label{font-size:.72rem;color:rgba(255,255,255,.35);white-space:nowrap;}
.auth-step-label.active{color:rgba(255,255,255,.7);}
.auth-step-line{flex:1;height:1px;background:rgba(255,255,255,.08);}

/* success */
.auth-success-box{display:flex;flex-direction:column;align-items:center;gap:16px;padding:28px 0;text-align:center;animation:scaleIn .5s ease both;}
@keyframes scaleIn{from{opacity:0;transform:scale(.9);}to{opacity:1;transform:scale(1);}}
.auth-success-icon{width:60px;height:60px;border-radius:50%;background:rgba(167,139,250,.12);border:1px solid rgba(167,139,250,.35);display:flex;align-items:center;justify-content:center;animation:successPop .4s .1s ease both;}
@keyframes successPop{0%{transform:scale(0);}70%{transform:scale(1.15);}100%{transform:scale(1);}}
.auth-success-icon svg{width:26px;height:26px;color:#a78bfa;}
.auth-success-title{font-family:'Syne',sans-serif;font-weight:800;font-size:1.35rem;color:#fff;}
.auth-success-sub{font-size:.84rem;color:rgba(255,255,255,.4);line-height:1.6;max-width:300px;}
.auth-success-perks{display:flex;flex-direction:column;gap:10px;margin-top:8px;width:100%;max-width:280px;}
.auth-success-perk{display:flex;align-items:center;gap:10px;font-size:.8rem;color:rgba(255,255,255,.5);}
.auth-success-perk::before{content:'✓';width:20px;height:20px;border-radius:50%;background:rgba(134,239,172,.12);display:flex;align-items:center;justify-content:center;font-size:.65rem;color:#86efac;flex-shrink:0;}

/* switch */
.auth-switch{font-size:.82rem;color:rgba(255,255,255,.35);text-align:center;margin-top:20px;}
.auth-switch a{color:#a78bfa;text-decoration:none;font-weight:500;transition:color .2s;}
.auth-switch a:hover{color:#c4b5fd;}

/* RESPONSIVE */
@media(max-width:900px){
  .auth-page{grid-template-columns:1fr;}
  .auth-right{display:none;}
  .auth-left{padding:48px 24px;align-items:stretch;}
  .auth-left-inner{max-width:100%;}
}
@media(max-width:480px){
  .auth-left{padding:32px 20px;}
  .auth-h1{font-size:1.65rem;}
  .auth-oauth{grid-template-columns:1fr;}
  .auth-steps{gap:4px;}
  .auth-step-label{display:none;}
}
`;

/* ── SVG ICONS ── */
const EmailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M2 4a1 1 0 011-1h10a1 1 0 011 1v8a1 1 0 01-1 1H3a1 1 0 01-1-1V4z" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M2 4l6 5 6-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);
const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="3" y="7" width="10" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M5 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="8" cy="11" r="1.2" fill="currentColor"/>
  </svg>
);
const PersonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M2 14c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);
const EyeIcon = ({ open }: { open: boolean }) => open ? (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.3"/>
    <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.3"/>
  </svg>
) : (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M1 1l14 14M6.5 6.6A2 2 0 0010 9.5M4.2 4.3C2.4 5.4 1 8 1 8s2.5 5 7 5a6.8 6.8 0 003.8-1.2M6 3.1A6.8 6.8 0 0115 8s-.7 1.5-1.9 2.7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);
const CheckSmIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);
const AlertIcon = () => (
  <svg viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M8 5v3.5M8 11h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);
const SparkleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
  </svg>
);

/* ── DUST CANVAS ── */
import { useEffect } from "react";
function useDustCanvas(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement!;
    const resize = () => { canvas.width = parent.offsetWidth; canvas.height = parent.offsetHeight; };
    resize();
    const ctx = canvas.getContext("2d")!;
    const W = () => canvas.width, H = () => canvas.height;
    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * W(), y: Math.random() * H(),
      r: 0.5 + Math.random() * 2,
      vx: (Math.random() - .5) * .25, vy: -.08 - Math.random() * .35,
      alpha: .1 + Math.random() * .5,
      hue: 255 + Math.random() * 50,
      tw: Math.random() * Math.PI * 2, tws: .018 + Math.random() * .035,
    }));
    let raf: number;
    const loop = () => {
      ctx.clearRect(0, 0, W(), H());
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.tw += p.tws;
        if (p.y < -4) { p.y = H() + 4; p.x = Math.random() * W(); }
        if (p.x < 0) p.x = W(); if (p.x > W()) p.x = 0;
        const a = p.alpha * (.5 + .5 * Math.sin(p.tw));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},80%,75%,${a})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [canvasRef]);
}

/* ── STEP INDICATOR ── */
const STEPS = ["Account", "Security", "Done"];
function StepBar({ current }: { current: number }) {
  return (
    <div className="auth-steps">
      {STEPS.map((label, i) => (
        <div key={i} className="auth-step" style={{ flex: i < STEPS.length - 1 ? "1 1 auto" : "0 0 auto", display: "flex", alignItems: "center", gap: 8 }}>
          <div className={`auth-step-dot ${i < current ? "done" : i === current ? "active" : "idle"}`}>
            {i < current ? <CheckSmIcon /> : i + 1}
          </div>
          <span className={`auth-step-label${i === current ? " active" : ""}`}>{label}</span>
          {i < STEPS.length - 1 && <div className="auth-step-line" />}
        </div>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════
   SIGN UP COMPONENT
══════════════════════════════════════════ */
function SignUpForm({ onSuccess, onNavigateSignIn }: SignUpProps) {
  const router = useRouter();
  const [fields, setFields] = useState<SignUpFields>({
    name: "", email: "", password: "", confirm: "", agree: false,
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState(false);
  const dustRef = useRef<HTMLCanvasElement>(null);
  useDustCanvas(dustRef);

  const strength = getStrength(fields.password);

  /* derive step from filled fields */
  const step = success ? 2 : fields.name && fields.email ? 1 : 0;

  const validate = (f: SignUpFields) => {
    const errs = validateSignUp(f);
    setFieldErrors(errs);
    return errs;
  };

  const handleChange = (key: keyof SignUpFields) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = key === "agree" ? e.target.checked : e.target.value;
    const updated = { ...fields, [key]: val };
    setFields(updated);
    if (touched[key]) validate(updated);
  };

  const handleBlur = (key: keyof SignUpFields) => () => {
    setTouched(t => ({ ...t, [key]: true }));
    validate(fields);
  };

  const mutation = useMutation({
    mutationFn: (data: SignUpFields) =>
      signUpApi({ name: data.name, email: data.email, password: data.password }),
    onSuccess: (user) => {
      if (!user.emailVerified) {
        router.push(`/verify-email?email=${encodeURIComponent(user.email)}`);
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        if (onSuccess) {
          onSuccess(user);
          return;
        }

        router.push(getPostAuthRedirectPath(user));
      }, 2000);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, password: true, confirm: true, agree: true };
    setTouched(allTouched);
    const errs = validate(fields);
    if (Object.keys(errs).length > 0) return;
    mutation.mutate(fields);
  };

  const isLoading = mutation.isPending;
  const serverError = mutation.error instanceof Error ? mutation.error.message : null;
  const handleGoogleSignIn = () => {
    startGoogleSignIn(`${window.location.origin}/`);
  };

  /* field state helpers */
  const cls = (key: keyof FieldErrors) => {
    if (fieldErrors[key] && touched[key]) return " error";
    if (!fieldErrors[key] && touched[key] && fields[key]) return " valid";
    return "";
  };

  return (
    <>
      <style>{css}</style>
      <div className="auth-page">
        {/* ── LEFT PANEL ── */}
        <div className="auth-left">
          <div className="auth-left-inner">
            <Link href="/" className="auth-logo">AI<em>Era</em></Link>

            <StepBar current={step} />

            {success ? (
              <div className="auth-success-box">
                <div className="auth-success-icon"><SparkleIcon /></div>
                <div className="auth-success-title">You&apos;re in, {fields.name.split(" ")[0]}!</div>
                <div className="auth-success-sub">
                  Your account is ready. Taking you to home now.
                </div>
                <div className="auth-success-perks">
                  {["Full access to 48+ AI courses", "Live cohort starting April 7", "Community of 12k+ builders"].map(p => (
                    <div key={p} className="auth-success-perk">{p}</div>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="auth-eyebrow">Create account</div>
                <h1 className="auth-h1">Start your <em>AI Era</em></h1>
                <p className="auth-sub">Free forever on the Starter plan. No credit card needed.</p>

                {/* OAuth */}
                <div className="auth-oauth">
                  <button className="auth-oauth-btn" type="button" onClick={handleGoogleSignIn}>
                    <GoogleIcon />
                    <span>Google</span>
                  </button>
                  <button className="auth-oauth-btn" type="button" disabled title="GitHub sign-in is coming soon">
                    <GithubIcon />
                    <span>GitHub</span>
                  </button>
                </div>
                <div className="auth-divider"><span>or fill in your details</span></div>

                {serverError && (
                  <div className="auth-server-err" style={{ margin: "14px 0 0" }}>
                    <AlertIcon /><span>{serverError}</span>
                  </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit} noValidate style={{ marginTop: 18 }}>
                  {/* Full name */}
                  <div className="auth-field">
                    <label className="auth-label">Full name</label>
                    <div className="auth-input-wrap">
                      <input
                        className={`auth-input${cls("name")}`}
                        type="text" placeholder="Ada Lovelace"
                        value={fields.name}
                        onChange={handleChange("name")}
                        onBlur={handleBlur("name")}
                        autoComplete="name"
                      />
                      <span className="auth-input-icon"><PersonIcon /></span>
                      {!fieldErrors.name && touched.name && fields.name && (
                        <span className="auth-input-valid"><CheckSmIcon /></span>
                      )}
                    </div>
                    {fieldErrors.name && touched.name && <span className="auth-err">{fieldErrors.name}</span>}
                  </div>

                  {/* Email */}
                  <div className="auth-field">
                    <label className="auth-label">Email address</label>
                    <div className="auth-input-wrap">
                      <input
                        className={`auth-input${cls("email")}`}
                        type="email" placeholder="you@example.com"
                        value={fields.email}
                        onChange={handleChange("email")}
                        onBlur={handleBlur("email")}
                        autoComplete="email"
                      />
                      <span className="auth-input-icon"><EmailIcon /></span>
                      {!fieldErrors.email && touched.email && fields.email && (
                        <span className="auth-input-valid"><CheckSmIcon /></span>
                      )}
                    </div>
                    {fieldErrors.email && touched.email && <span className="auth-err">{fieldErrors.email}</span>}
                  </div>

                  {/* Password */}
                  <div className="auth-field">
                    <label className="auth-label">Password</label>
                    <div className="auth-input-wrap">
                      <input
                        className={`auth-input${cls("password")}`}
                        type={showPw ? "text" : "password"} placeholder="Min. 8 characters"
                        value={fields.password}
                        onChange={handleChange("password")}
                        onBlur={handleBlur("password")}
                        autoComplete="new-password"
                        style={{ paddingRight: 44 }}
                      />
                      <span className="auth-input-icon"><LockIcon /></span>
                      <button className="auth-eye" type="button" onClick={() => setShowPw(s => !s)} tabIndex={-1}>
                        <EyeIcon open={showPw} />
                      </button>
                    </div>

                    {/* strength meter */}
                    {fields.password && (
                      <>
                        <div className="auth-strength">
                          {[1,2,3,4].map(n => (
                            <div key={n} className="auth-strength-seg" style={{
                              background: strength.level >= n ? strength.color : undefined
                            }} />
                          ))}
                        </div>
                        <div className="auth-strength-row">
                          <span className="auth-strength-label" style={{ color: strength.color || undefined }}>
                            {strength.label}
                          </span>
                          <span className="auth-strength-label">Use 8+ chars, uppercase, number</span>
                        </div>
                      </>
                    )}
                    {fieldErrors.password && touched.password && <span className="auth-err">{fieldErrors.password}</span>}
                  </div>

                  {/* Confirm */}
                  <div className="auth-field">
                    <label className="auth-label">Confirm password</label>
                    <div className="auth-input-wrap">
                      <input
                        className={`auth-input${cls("confirm")}`}
                        type={showConfirm ? "text" : "password"} placeholder="Repeat password"
                        value={fields.confirm}
                        onChange={handleChange("confirm")}
                        onBlur={handleBlur("confirm")}
                        autoComplete="new-password"
                        style={{ paddingRight: 44 }}
                      />
                      <span className="auth-input-icon"><LockIcon /></span>
                      <button className="auth-eye" type="button" onClick={() => setShowConfirm(s => !s)} tabIndex={-1}>
                        <EyeIcon open={showConfirm} />
                      </button>
                    </div>
                    {fields.confirm && !fieldErrors.confirm && (
                      <span className="auth-match ok"><CheckSmIcon /> Passwords match</span>
                    )}
                    {fieldErrors.confirm && touched.confirm && <span className="auth-err">{fieldErrors.confirm}</span>}
                  </div>

                  {/* Agree */}
                  <div className="auth-field">
                    <div className="auth-check-row">
                      <input
                        className="auth-check-input"
                        type="checkbox" id="agree"
                        checked={fields.agree}
                        onChange={handleChange("agree")}
                        onBlur={handleBlur("agree")}
                      />
                      <label className="auth-check-label" htmlFor="agree">
                        I agree to the <a href="#">Terms of Service</a> and{" "}
                        <a href="#">Privacy Policy</a>. I&apos;m 13 years or older.
                      </label>
                    </div>
                    {fieldErrors.agree && touched.agree && <span className="auth-err">{fieldErrors.agree}</span>}
                  </div>

                  <button className="auth-submit" type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <span className="auth-submit-loader">
                        <span className="auth-spinner" />
                        Creating your account…
                      </span>
                    ) : "Create free account"}
                  </button>
                </form>

                <p className="auth-switch">
                  Already have an account?{" "}
                  <a
                    href="/signin"
                    onClick={(e) => {
                      if (!onNavigateSignIn) return;
                      e.preventDefault();
                      onNavigateSignIn();
                    }}
                  >
                    Sign in
                  </a>
                </p>
              </>
            )}
          </div>
        </div>

        {/* ── RIGHT VISUAL PANEL ── */}
        <div className="auth-right">
          <Image
            className="auth-right-img"
            src="https://res.cloudinary.com/dgjcfb8rs/image/upload/v1774807525/ChatGPT_Image_Mar_30_2026_12_04_34_AM_jtk91y.png"
            alt=""
            fill
            sizes="50vw"
            priority
          />
          <div className="auth-right-overlay" />
          <div className="auth-right-glow" />
          <canvas ref={dustRef} className="auth-right-dust" />

          <div className="auth-right-badge">
            <span className="auth-right-badge-dot" />
            <span className="auth-right-badge-text">Join <strong>12,000+</strong> AI builders today</span>
          </div>

          <div className="auth-right-stats">
            {[
              { n: "12k", s: "+", l: "Students Enrolled" },
              { n: "48",  s: "+", l: "AI Courses" },
              { n: "98",  s: "%", l: "Completion Rate" },
            ].map((stat, i) => (
              <div key={i} className="auth-stat-card">
                <div className="auth-stat-n">{stat.n}<em>{stat.s}</em></div>
                <div className="auth-stat-l">{stat.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* ── STANDALONE EXPORT ── */
const _qc = new QueryClient();

export default function SignUpPage(props: SignUpProps) {
  return (
    <QueryClientProvider client={_qc}>
      <SignUpForm {...props} />
    </QueryClientProvider>
  );
}

export { SignUpForm };