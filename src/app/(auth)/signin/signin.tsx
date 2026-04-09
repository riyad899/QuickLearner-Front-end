"use client";

/**
 * AIEraSignIn.tsx
 * ─────────────────────────────────────────────
 * Usage:
 *   import SignInPage from "./AIEraSignIn";
 *   <SignInPage onSuccess={(user) => router.push("/dashboard")} />
 *
 * Peer deps:
 *   @tanstack/react-query  ^5
 *   (wrap your app in <QueryClientProvider client={queryClient}>)
 * ─────────────────────────────────────────────
 */

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  useMutation,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { startGoogleSignIn, signInWithEmailAndPassword } from "@/lib/auth/auth.service";
import { AppUser, Role } from "@/lib/auth/types";

/* ─── types ─── */
interface SignInFields {
  email: string;
  password: string;
}

interface FieldErrors {
  email?: string;
  password?: string;
}

type AuthUser = AppUser;

interface SignInProps {
  onSuccess?: (user: AuthUser) => void;
  onNavigateSignUp?: () => void;
}

async function signInApi(data: SignInFields): Promise<AuthUser> {
  return signInWithEmailAndPassword(data);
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
function validateSignIn(f: SignInFields): FieldErrors {
  const errs: FieldErrors = {};
  if (!f.email.trim()) {
    errs.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    errs.email = "Enter a valid email address.";
  }
  if (!f.password) {
    errs.password = "Password is required.";
  } else if (f.password.length < 6) {
    errs.password = "Password must be at least 6 characters.";
  }
  return errs;
}

/* ─── CSS ─── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
html,body{height:100%;}
body{background:#000;color:#fff;font-family:'DM Sans',sans-serif;overflow-x:hidden;}

/* ── AUTH LAYOUT ── */
.auth-page{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;background:#000;}

/* left — form panel */
.auth-left{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:60px 48px;z-index:10;background:rgba(0,0,0,.96);border-right:1px solid rgba(255,255,255,.06);}
.auth-left-inner{width:100%;max-width:400px;}

/* right — visual panel */
.auth-right{position:relative;overflow:hidden;}
.auth-right-img{position:absolute;inset:-10%;width:120%;height:120%;object-fit:cover;object-position:center;filter:saturate(1.4) brightness(.55);will-change:transform;animation:authImgBreathe 10s ease-in-out infinite;}
@keyframes authImgBreathe{0%,100%{transform:scale(1) translateY(0);}50%{transform:scale(1.04) translateY(-10px);}}
.auth-right-overlay{position:absolute;inset:0;background:linear-gradient(to right,rgba(0,0,0,.7) 0%,rgba(0,0,0,.15) 100%);}
.auth-right-glow{position:absolute;bottom:-10%;left:20%;width:70%;height:280px;background:radial-gradient(ellipse,rgba(139,92,246,.38),rgba(80,60,200,.18) 45%,transparent 72%);filter:blur(38px);animation:authGlowPulse 5s ease-in-out infinite alternate;}
@keyframes authGlowPulse{from{opacity:.5;transform:scaleX(.85);}to{opacity:1;transform:scaleX(1.1);}}
.auth-right-canvas{position:absolute;inset:0;pointer-events:none;}

/* floating quote card on right */
.auth-quote{position:absolute;bottom:10%;left:50%;transform:translateX(-50%);z-index:10;width:300px;background:rgba(5,3,16,.82);border:1px solid rgba(167,139,250,.22);border-radius:20px;padding:26px;backdrop-filter:blur(20px);box-shadow:0 0 60px rgba(139,92,246,.2);animation:authCardIn 1s .6s ease both;}
@keyframes authCardIn{from{opacity:0;transform:translateX(-50%) translateY(24px);}to{opacity:1;transform:translateX(-50%) translateY(0);}}
.auth-quote-text{font-size:.82rem;line-height:1.75;color:rgba(255,255,255,.55);margin-bottom:16px;}
.auth-quote-author{display:flex;align-items:center;gap:10px;}
.auth-quote-av{width:30px;height:30px;border-radius:50%;background:#a78bfa;display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-weight:700;font-size:.65rem;color:#000;flex-shrink:0;}
.auth-quote-name{font-family:'Syne',sans-serif;font-weight:700;font-size:.8rem;}
.auth-quote-role{font-size:.7rem;color:rgba(255,255,255,.35);}

/* top badge on right */
.auth-right-badge{position:absolute;top:8%;left:50%;transform:translateX(-50%);z-index:10;display:flex;align-items:center;gap:10px;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.1);border-radius:100px;padding:10px 20px;backdrop-filter:blur(12px);white-space:nowrap;animation:authCardIn .8s .3s ease both;}
.auth-right-badge-dot{width:7px;height:7px;border-radius:50%;background:#86efac;box-shadow:0 0 8px rgba(134,239,172,.7);animation:statusPulse 2.2s ease-in-out infinite;}
@keyframes statusPulse{0%,100%{opacity:1;}50%{opacity:.4;}}
.auth-right-badge-text{font-size:.74rem;color:rgba(255,255,255,.6);}
.auth-right-badge strong{color:#fff;font-weight:600;}

/* ── LOGO ── */
.auth-logo{font-family:'Syne',sans-serif;font-weight:800;font-size:1.15rem;color:#fff;text-decoration:none;letter-spacing:.03em;margin-bottom:48px;display:block;}
.auth-logo em{color:#a78bfa;font-style:normal;}

/* ── HEADINGS ── */
.auth-eyebrow{display:flex;align-items:center;gap:10px;font-size:.65rem;letter-spacing:.18em;text-transform:uppercase;color:#a78bfa;margin-bottom:16px;}
.auth-eyebrow::before{content:'';width:20px;height:1px;background:#a78bfa;}
.auth-h1{font-family:'Syne',sans-serif;font-weight:800;font-size:2.1rem;line-height:1.08;letter-spacing:-.02em;margin-bottom:8px;}
.auth-h1 em{color:#a78bfa;font-style:normal;}
.auth-sub{font-size:.86rem;color:rgba(255,255,255,.38);line-height:1.6;margin-bottom:36px;}

/* ── FORM ── */
.auth-form{display:flex;flex-direction:column;gap:18px;}
.auth-field{display:flex;flex-direction:column;gap:7px;}
.auth-label{font-size:.75rem;font-weight:500;letter-spacing:.06em;color:rgba(255,255,255,.45);text-transform:uppercase;}
.auth-input-wrap{position:relative;}
.auth-input{width:100%;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:13px 16px 13px 44px;font-family:'DM Sans',sans-serif;font-size:.9rem;color:#fff;outline:none;transition:border-color .25s,background .25s,box-shadow .25s;}
.auth-input::placeholder{color:rgba(255,255,255,.22);}
.auth-input:focus{border-color:rgba(167,139,250,.55);background:rgba(167,139,250,.04);box-shadow:0 0 0 3px rgba(167,139,250,.1);}
.auth-input.error{border-color:rgba(248,113,113,.5);background:rgba(248,113,113,.04);}
.auth-input.error:focus{box-shadow:0 0 0 3px rgba(248,113,113,.1);}
.auth-input.success{border-color:rgba(134,239,172,.4);}
.auth-input-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:rgba(255,255,255,.25);pointer-events:none;transition:color .25s;display:flex;}
.auth-input:focus~.auth-input-icon,.auth-input-wrap:focus-within .auth-input-icon{color:rgba(167,139,250,.7);}
.auth-eye{position:absolute;right:14px;top:50%;transform:translateY(-50%);background:none;border:none;color:rgba(255,255,255,.3);cursor:pointer;padding:4px;display:flex;transition:color .2s;}
.auth-eye:hover{color:rgba(255,255,255,.7);}
.auth-err{font-size:.76rem;color:#f87171;display:flex;align-items:center;gap:5px;animation:errShake .3s ease;}
@keyframes errShake{0%,100%{transform:translateX(0);}25%{transform:translateX(-4px);}75%{transform:translateX(4px);}}
.auth-err::before{content:'!';width:14px;height:14px;border-radius:50%;background:rgba(248,113,113,.2);display:flex;align-items:center;justify-content:center;font-size:.65rem;font-weight:700;flex-shrink:0;}

/* password strength */
.auth-strength{display:flex;gap:4px;margin-top:4px;}
.auth-strength-bar{flex:1;height:3px;border-radius:100px;background:rgba(255,255,255,.08);transition:background .35s;}
.auth-strength-bar.weak{background:#f87171;}
.auth-strength-bar.fair{background:#fbbf24;}
.auth-strength-bar.good{background:#60d0f0;}
.auth-strength-bar.strong{background:#86efac;}
.auth-strength-label{font-size:.68rem;color:rgba(255,255,255,.3);margin-top:4px;}

/* forgot */
.auth-forgot{font-size:.78rem;color:rgba(167,139,250,.7);text-decoration:none;align-self:flex-end;margin-top:-8px;transition:color .2s;}
.auth-forgot:hover{color:#a78bfa;}

/* divider */
.auth-divider{display:flex;align-items:center;gap:14px;margin:4px 0;}
.auth-divider::before,.auth-divider::after{content:'';flex:1;height:1px;background:rgba(255,255,255,.08);}
.auth-divider span{font-size:.72rem;color:rgba(255,255,255,.25);letter-spacing:.06em;}

/* oauth */
.auth-oauth{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.auth-oauth-btn{display:flex;align-items:center;justify-content:center;gap:9px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:11px;font-size:.82rem;color:rgba(255,255,255,.6);cursor:pointer;transition:all .25s;}
.auth-oauth-btn:hover{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2);color:#fff;}
.auth-oauth-btn svg{width:17px;height:17px;flex-shrink:0;}

/* submit */
.auth-submit{position:relative;width:100%;font-family:'Syne',sans-serif;font-weight:700;font-size:.9rem;letter-spacing:.05em;background:#a78bfa;color:#000;border:none;border-radius:12px;padding:15px;cursor:pointer;overflow:hidden;transition:background .2s,transform .15s;margin-top:4px;}
.auth-submit::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.22),transparent);opacity:0;transition:opacity .3s;}
.auth-submit:hover:not(:disabled){background:#c4b5fd;transform:translateY(-2px);}
.auth-submit:hover::after{opacity:1;}
.auth-submit:active:not(:disabled){transform:translateY(0);}
.auth-submit:disabled{opacity:.6;cursor:not-allowed;transform:none;}
.auth-submit-loader{display:inline-flex;align-items:center;gap:10px;}
.auth-spinner{width:16px;height:16px;border:2px solid rgba(0,0,0,.2);border-top-color:#000;border-radius:50%;animation:spin .7s linear infinite;}
@keyframes spin{to{transform:rotate(360deg);}}

/* server error */
.auth-server-err{display:flex;align-items:flex-start;gap:10px;background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.25);border-radius:10px;padding:13px 14px;font-size:.82rem;color:#f87171;animation:errShake .3s ease;}
.auth-server-err svg{width:16px;height:16px;flex-shrink:0;margin-top:1px;}

/* success state */
.auth-success-box{display:flex;flex-direction:column;align-items:center;gap:16px;padding:32px 0;text-align:center;animation:scaleIn .5s ease both;}
@keyframes scaleIn{from{opacity:0;transform:scale(.88);}to{opacity:1;transform:scale(1);}}
.auth-success-icon{width:56px;height:56px;border-radius:50%;background:rgba(134,239,172,.12);border:1px solid rgba(134,239,172,.3);display:flex;align-items:center;justify-content:center;animation:successPop .4s .1s ease both;}
@keyframes successPop{0%{transform:scale(0);}70%{transform:scale(1.1);}100%{transform:scale(1);}}
.auth-success-icon svg{width:24px;height:24px;color:#86efac;}
.auth-success-title{font-family:'Syne',sans-serif;font-weight:700;font-size:1.2rem;color:#fff;}
.auth-success-sub{font-size:.84rem;color:rgba(255,255,255,.4);}

/* footer link */
.auth-switch{font-size:.82rem;color:rgba(255,255,255,.35);text-align:center;margin-top:24px;}
.auth-switch a{color:#a78bfa;text-decoration:none;font-weight:500;transition:color .2s;}
.auth-switch a:hover{color:#c4b5fd;}

/* terms */
.auth-terms{font-size:.72rem;color:rgba(255,255,255,.2);text-align:center;margin-top:16px;line-height:1.6;}
.auth-terms a{color:rgba(167,139,250,.5);text-decoration:none;}
.auth-terms a:hover{color:#a78bfa;}

/* ── CANVAS PARTICLES (right panel) ── */
.auth-right-dust{position:absolute;inset:0;pointer-events:none;z-index:3;}

/* ── RESPONSIVE ── */
@media(max-width:900px){
  .auth-page{grid-template-columns:1fr;}
  .auth-right{display:none;}
  .auth-left{padding:48px 24px;align-items:stretch;}
  .auth-left-inner{max-width:100%;}
}
@media(max-width:480px){
  .auth-left{padding:32px 20px;}
  .auth-h1{font-size:1.75rem;}
  .auth-oauth{grid-template-columns:1fr;}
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
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* ── DUST CANVAS (right panel) ── */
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

/* ══════════════════════════════════════════
   SIGN IN COMPONENT
══════════════════════════════════════════ */
function SignInForm({ onSuccess, onNavigateSignUp }: SignInProps) {
  const router = useRouter();
  const [fields, setFields] = useState<SignInFields>({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [showPw, setShowPw] = useState(false);
  const [success, setSuccess] = useState(false);
  const dustRef = useRef<HTMLCanvasElement>(null);
  useDustCanvas(dustRef);

  const mutation = useMutation({
    mutationFn: signInApi,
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
      }, 1200);
    },
    onError: (error) => {
      if (error instanceof Error && error.message.toLowerCase().includes("email not verified")) {
        router.push(`/verify-email?email=${encodeURIComponent(fields.email)}`);
      }
    },
  });

  /* live validation on blur/change */
  const validate = (f: SignInFields) => {
    const errs = validateSignIn(f);
    setFieldErrors(errs);
    return errs;
  };

  const handleChange = (key: keyof SignInFields) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const updated = { ...fields, [key]: e.target.value };
    setFields(updated);
    if (touched[key]) validate(updated);
  };

  const handleBlur = (key: keyof SignInFields) => () => {
    setTouched(t => ({ ...t, [key]: true }));
    validate(fields);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = { email: true, password: true };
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

  return (
    <>
      <style>{css}</style>
      <div className="auth-page">
        {/* ── LEFT PANEL ── */}
        <div className="auth-left">
          <div className="auth-left-inner">
            <Link href="/" className="auth-logo">AI<em>Era</em></Link>

            {success ? (
              <div className="auth-success-box">
                <div className="auth-success-icon"><CheckIcon /></div>
                <div className="auth-success-title">Welcome back!</div>
                <div className="auth-success-sub">Redirecting you to home…</div>
              </div>
            ) : (
              <>
                <div className="auth-eyebrow">Sign In</div>
                <h1 className="auth-h1">Welcome <em>back</em></h1>
                <p className="auth-sub">Continue your AI journey where you left off.</p>

                {/* OAuth */}
                <div className="auth-oauth" style={{ marginBottom: 22 }}>
                  <button className="auth-oauth-btn" type="button" onClick={handleGoogleSignIn}>
                    <GoogleIcon />
                    <span>Google</span>
                  </button>
                  <button className="auth-oauth-btn" type="button" disabled title="GitHub sign-in is coming soon">
                    <GithubIcon />
                    <span>GitHub</span>
                  </button>
                </div>
                <div className="auth-divider"><span>or continue with email</span></div>

                {/* Server error */}
                {serverError && (
                  <div className="auth-server-err" style={{ marginTop: 16 }}>
                    <AlertIcon />
                    <span>{serverError}</span>
                  </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit} noValidate style={{ marginTop: 20 }}>
                  {/* Email */}
                  <div className="auth-field">
                    <label className="auth-label">Email address</label>
                    <div className="auth-input-wrap">
                      <input
                        className={`auth-input${fieldErrors.email && touched.email ? " error" : touched.email && !fieldErrors.email ? " success" : ""}`}
                        type="email" placeholder="you@example.com"
                        value={fields.email}
                        onChange={handleChange("email")}
                        onBlur={handleBlur("email")}
                        autoComplete="email"
                      />
                      <span className="auth-input-icon"><EmailIcon /></span>
                    </div>
                    {fieldErrors.email && touched.email && (
                      <span className="auth-err">{fieldErrors.email}</span>
                    )}
                  </div>

                  {/* Password */}
                  <div className="auth-field">
                    <label className="auth-label">Password</label>
                    <div className="auth-input-wrap">
                      <input
                        className={`auth-input${fieldErrors.password && touched.password ? " error" : touched.password && !fieldErrors.password ? " success" : ""}`}
                        type={showPw ? "text" : "password"} placeholder="••••••••"
                        value={fields.password}
                        onChange={handleChange("password")}
                        onBlur={handleBlur("password")}
                        autoComplete="current-password"
                        style={{ paddingRight: 44 }}
                      />
                      <span className="auth-input-icon"><LockIcon /></span>
                      <button className="auth-eye" type="button" onClick={() => setShowPw(s => !s)} tabIndex={-1}>
                        <EyeIcon open={showPw} />
                      </button>
                    </div>
                    {fieldErrors.password && touched.password && (
                      <span className="auth-err">{fieldErrors.password}</span>
                    )}
                  </div>

                  <Link href="/forgot-password" className="auth-forgot">Forgot password?</Link>

                  <button className="auth-submit" type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <span className="auth-submit-loader">
                        <span className="auth-spinner" />
                        Signing in…
                      </span>
                    ) : "Sign in"}
                  </button>
                </form>

                <p className="auth-switch">
                  Don&apos;t have an account?{" "}
                  <a
                    href="/signup"
                    onClick={(e) => {
                      if (!onNavigateSignUp) return;
                      e.preventDefault();
                      onNavigateSignUp();
                    }}
                  >
                    Create one free
                  </a>
                </p>
                <p className="auth-terms">
                  By continuing you agree to our{" "}
                  <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.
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
            <span className="auth-right-badge-text"><strong>3,200+</strong> projects shipped this month</span>
          </div>

          <div className="auth-quote">
            <p className="auth-quote-text">
              &ldquo;AIEra completely changed how I build. I launched my first SaaS in 3 weeks using nothing but the courses here.&rdquo;
            </p>
            <div className="auth-quote-author">
              <div className="auth-quote-av">AC</div>
              <div>
                <div className="auth-quote-name">Aria Chen</div>
                <div className="auth-quote-role">Freelance Developer</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── STANDALONE EXPORT with QueryClientProvider ── */
const _qc = new QueryClient();

export default function SignInPage(props: SignInProps) {
  return (
    <QueryClientProvider client={_qc}>
      <SignInForm {...props} />
    </QueryClientProvider>
  );
}

/* ── Named export for apps that already have QueryClientProvider ── */
export { SignInForm };