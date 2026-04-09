"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";
import { getCurrentUser, signOut } from "@/lib/auth/auth.service";
import { Role } from "@/lib/auth/types";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap');

.aiera-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 60px;
  transition: padding 0.35s ease, background 0.35s ease, border-color 0.35s ease;
  border-bottom: 1px solid rgba(255,255,255,0);
  font-family: 'DM Sans', sans-serif;
}
.aiera-nav.scrolled {
  padding: 14px 60px;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  background: rgba(0,0,0,0.55);
  border-bottom-color: rgba(255,255,255,0.06);
}

/* Logo */
.aiera-nav__logo {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 1.1rem;
  color: #fff;
  text-decoration: none;
  letter-spacing: 0.03em;
  flex-shrink: 0;
}
.aiera-nav__logo em {
  color: #a78bfa;
  font-style: normal;
}

/* Center links */
.aiera-nav__links {
  display: flex;
  gap: 40px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.aiera-nav__links a {
  font-size: 0.86rem;
  color: rgba(255,255,255,0.5);
  text-decoration: none;
  letter-spacing: 0.04em;
  position: relative;
  padding-bottom: 2px;
  transition: color 0.2s;
}
.aiera-nav__links a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 1px;
  background: #a78bfa;
  transition: width 0.25s ease;
}
.aiera-nav__links a:hover {
  color: #fff;
}
.aiera-nav__links a:hover::after {
  width: 100%;
}

/* Right side */
.aiera-nav__right {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-left: auto;
  flex-shrink: 0;
}
.aiera-nav__signin {
  font-family: 'Syne', sans-serif;
  font-size: 0.84rem;
  font-weight: 600;
  color: #050505;
  background: #ffffff;
  border: 1px solid rgba(255,255,255,0.9);
  border-radius: 100px;
  padding: 9px 22px;
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;
  letter-spacing: 0.03em;
  text-decoration: none;
}
.aiera-nav__signin:hover {
  background: #ece7ff;
  transform: translateY(-1px);
}

/* CTA button */
.aiera-nav__cta {
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 0.82rem;
  color: #000;
  background: #fff;
  border: none;
  border-radius: 100px;
  padding: 9px 22px;
  cursor: pointer;
  letter-spacing: 0.03em;
  transition: background 0.2s, transform 0.2s;
  position: relative;
  overflow: hidden;
}
.aiera-nav__cta::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(167,139,250,0.35), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}
.aiera-nav__cta:hover {
  background: #e8e0ff;
  transform: translateY(-1px);
}
.aiera-nav__cta:hover::before {
  opacity: 1;
}

/* Hamburger */
.aiera-nav__ham {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  padding: 4px;
  background: none;
  border: none;
}
.aiera-nav__ham span {
  width: 22px;
  height: 1.5px;
  background: rgba(255,255,255,0.6);
  display: block;
  transition: transform 0.25s, opacity 0.25s;
}
.aiera-nav__ham.open span:nth-child(1) {
  transform: translateY(6.5px) rotate(45deg);
}
.aiera-nav__ham.open span:nth-child(2) {
  opacity: 0;
  transform: scaleX(0);
}
.aiera-nav__ham.open span:nth-child(3) {
  transform: translateY(-6.5px) rotate(-45deg);
}

/* Mobile drawer */
.aiera-nav__drawer {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 299;
  background: rgba(0,0,0,0.96);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 36px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
  border-bottom: none;
}
.aiera-nav__drawer.open {
  opacity: 1;
  pointer-events: all;
}
.aiera-nav__drawer a {
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 2rem;
  color: rgba(255,255,255,0.5);
  text-decoration: none;
  letter-spacing: -0.01em;
  transition: color 0.2s;
}
.aiera-nav__drawer a:hover {
  color: #fff;
}
.aiera-nav__drawer-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

.aiera-nav__user {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 1px solid rgba(167,139,250,0.4);
  background: rgba(167,139,250,0.12);
  color: #d8c6ff;
  text-decoration: none;
  transition: all 0.2s;
}

.aiera-nav__user-button {
  font: inherit;
  padding: 0;
  cursor: pointer;
}

.aiera-nav__user:hover {
  border-color: rgba(167,139,250,0.75);
  background: rgba(167,139,250,0.2);
  color: #fff;
}

.aiera-nav__notify {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.2);
  background: rgba(255,255,255,0.06);
  color: rgba(255,255,255,0.9);
  cursor: pointer;
  transition: all 0.2s;
}

.aiera-nav__notify-area {
  position: relative;
}

.aiera-nav__notify:hover {
  border-color: rgba(167,139,250,0.6);
  background: rgba(167,139,250,0.18);
  color: #fff;
}

.aiera-nav__notify-dot {
  position: absolute;
  top: 6px;
  right: 7px;
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #a78bfa;
  box-shadow: 0 0 10px rgba(167,139,250,0.8);
}

.aiera-nav__notify-panel {
  position: absolute;
  top: calc(100% + 14px);
  right: 0;
  width: 390px;
  max-height: min(70vh, 560px);
  overflow-y: auto;
  border-radius: 20px;
  border: 1px solid rgba(167,139,250,0.34);
  background:
    radial-gradient(ellipse 130% 70% at 0% 100%, rgba(139,92,246,0.12) 0%, transparent 60%),
    linear-gradient(180deg, rgba(20,11,49,0.98) 0%, rgba(11,7,31,0.98) 100%);
  box-shadow: 0 24px 56px rgba(0,0,0,0.62);
  padding: 14px 14px 10px;
}

.aiera-nav__notify-panel::-webkit-scrollbar {
  width: 8px;
}

.aiera-nav__notify-panel::-webkit-scrollbar-thumb {
  background: rgba(167,139,250,0.35);
  border-radius: 999px;
}

.aiera-nav__notify-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.aiera-nav__notify-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 10px;
  border-bottom: 1px solid rgba(255,255,255,0.09);
}

.aiera-nav__notify-item:last-child {
  border-bottom: none;
}

.aiera-nav__notify-icon {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.2);
  background: linear-gradient(135deg, rgba(255,131,96,0.95), rgba(255,90,126,0.9));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
}

.aiera-nav__notify-title {
  margin: 0;
  color: rgba(255,255,255,0.95);
  font-size: 0.92rem;
  line-height: 1.35;
  font-weight: 600;
}

.aiera-nav__notify-time {
  display: block;
  margin-top: 6px;
  color: rgba(255,255,255,0.6);
  font-size: 0.78rem;
}

.aiera-nav__logout {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.82rem;
  color: rgba(255,255,255,0.78);
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.16);
  border-radius: 100px;
  padding: 9px 18px;
  cursor: pointer;
  transition: all 0.2s;
  letter-spacing: 0.02em;
}

.aiera-nav__logout:hover {
  color: #fff;
  border-color: rgba(255,255,255,0.35);
  background: rgba(255,255,255,0.1);
}

.aiera-nav__profile-area {
  position: relative;
}

.aiera-nav__profile-menu {
  position: absolute;
  top: calc(100% + 14px);
  right: 0;
  width: 320px;
  border-radius: 20px;
  border: 1px solid rgba(167,139,250,0.38);
  background:
    radial-gradient(ellipse 140% 80% at 0% 100%, rgba(139,92,246,0.17) 0%, transparent 60%),
    radial-gradient(ellipse 120% 70% at 100% 0%, rgba(96,208,240,0.08) 0%, transparent 58%),
    linear-gradient(180deg, rgba(18,10,42,0.98) 0%, rgba(10,6,28,0.98) 100%);
  box-shadow: 0 24px 50px rgba(0,0,0,0.6);
  padding: 18px 18px 14px;
}

.aiera-nav__profile-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.aiera-nav__profile-avatar {
  width: 48px;
  height: 48px;
  border-radius: 999px;
  border: 1px solid rgba(167,139,250,0.45);
  background: rgba(167,139,250,0.12);
  color: #cfc0ff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: 'Syne', sans-serif;
  font-weight: 700;
}

.aiera-nav__profile-name {
  color: rgba(255,255,255,0.92);
  font-size: 0.96rem;
  font-weight: 700;
  line-height: 1.2;
}

.aiera-nav__profile-email {
  color: rgba(255,255,255,0.5);
  font-size: 0.78rem;
  line-height: 1.2;
}

.aiera-nav__profile-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
  border-radius: 12px;
  padding: 10px 14px;
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  color: #f4f2ff;
  text-decoration: none;
  background: linear-gradient(135deg, #a78bfa, #6366f1);
}

.aiera-nav__profile-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.aiera-nav__profile-item {
  border-top: 1px solid rgba(167,139,250,0.18);
}

.aiera-nav__profile-item-link,
.aiera-nav__profile-item-button {
  width: 100%;
  min-height: 42px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: rgba(255,255,255,0.84);
  text-decoration: none;
  background: none;
  border: none;
  padding: 0;
  font-size: 0.93rem;
  text-align: left;
  cursor: pointer;
}

.aiera-nav__profile-item-link:hover,
.aiera-nav__profile-item-button:hover {
  color: #c4b5fd;
}

.aiera-nav__profile-badge {
  color: #a78bfa;
  font-size: 0.82rem;
}

.aiera-nav__profile-item-button.logout {
  color: #e879f9;
}

/* Purple glow line under logo on scroll */
.aiera-nav__logo-dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #a78bfa;
  margin-left: 3px;
  vertical-align: middle;
  opacity: 0;
  transform: scale(0);
  transition: opacity 0.4s, transform 0.4s;
}
.aiera-nav.scrolled .aiera-nav__logo-dot {
  opacity: 1;
  transform: scale(1);
}

@media (max-width: 768px) {
  .aiera-nav {
    padding: 18px 24px;
  }
  .aiera-nav.scrolled {
    padding: 12px 24px;
  }
  .aiera-nav__links {
    display: none;
  }
  .aiera-nav__signin {
    display: none;
  }
  .aiera-nav__right {
    gap: 10px;
  }
  .aiera-nav__cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 8px 16px;
    font-size: 0.76rem;
  }
  .aiera-nav__ham {
    display: flex;
  }

  .aiera-nav__drawer .aiera-nav__signin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .aiera-nav__notify-area,
  .aiera-nav__notify-panel,
  .aiera-nav__profile-menu {
    display: none;
  }

  .aiera-nav__profile-area {
    display: inline-flex;
  }
}
`;

type NavLink = {
  label: string;
  href: string;
};

const BASE_LINKS: NavLink[] = [
  { label: "Course", href: "/course" },
  { label: "Tutorial", href: "#" },
  { label: "Podcast", href: "#" },
  { label: "About", href: "#" },
];

type ProfileMenuRoute = {
  label: string;
  href: string;
  badge?: string;
};

type NotificationItem = {
  id: string;
  title: string;
  time: string;
};

const CLIENT_AUTH_COOKIE_NAMES = ["accessToken", "refreshToken", "better-auth.session_token"];

const hasClientVisibleAuthCookie = (): boolean => {
  if (typeof document === "undefined") {
    return false;
  }

  const cookies = document.cookie;
  if (!cookies) {
    return false;
  }

  return CLIENT_AUTH_COOKIE_NAMES.some((cookieName) =>
    cookies.includes(`${cookieName}=`)
  );
};

const PROFILE_MENU_LINKS: ProfileMenuRoute[] = [
  { label: "My Classes", href: "/dashboard/my-courses" },

  { label: "Conceptual Sessions", href: "/conceptual-sessions" },
  { label: "Settings", href: "/settings" },
];

const NOTIFICATIONS: NotificationItem[] = [
  { id: "1", title: "Your course 'Intro to AI' has been approved!", time: "2h ago" },
  { id: "2", title: "New comment on your course 'Data Science Basics'.", time: "5h ago" },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userInitial, setUserInitial] = useState("U");
  const [userName, setUserName] = useState("QuickLearner User");
  const [userEmail, setUserEmail] = useState("user@quicklearner.com");
  const [isAuthResolved, setIsAuthResolved] = useState(false);
  const [userRole, setUserRole] = useState<Role | null>(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);
  const notificationMenuRef = useRef<HTMLDivElement | null>(null);
  const shouldRetryAuthBootstrapRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const referrer = document.referrer.toLowerCase();
    shouldRetryAuthBootstrapRef.current =
      referrer.includes("google") ||
      referrer.includes("/auth/login/google") ||
      referrer.includes("/auth/google");
  }, []);

  // lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    if (!isProfileMenuOpen && !isNotificationOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) {
        return;
      }
      if (profileMenuRef.current?.contains(target) || notificationMenuRef.current?.contains(target)) {
        return;
      }
      setIsProfileMenuOpen(false);
      setIsNotificationOpen(false);
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsProfileMenuOpen(false);
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isNotificationOpen, isProfileMenuOpen]);

  const refetchCurrentUser = useCallback(async () => {
    const maxAttempts = shouldRetryAuthBootstrapRef.current ? 3 : 1;

    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      try {
        const user = await getCurrentUser();
        setIsAuthenticated(true);
        setUserRole(user?.role ?? null);
        if (user?.name) {
          setUserName(user.name);
        }
        if (user?.email) {
          setUserEmail(user.email);
        }
        const initial = user?.name?.trim()?.charAt(0)?.toUpperCase();
        if (initial) {
          setUserInitial(initial);
        }
        setIsAuthResolved(true);
        shouldRetryAuthBootstrapRef.current = false;
        return;
      } catch {
        if (attempt < maxAttempts - 1) {
          await new Promise((resolve) => {
            setTimeout(resolve, 350 * (attempt + 1));
          });
          continue;
        }

        const hasAuthCookie = hasClientVisibleAuthCookie();
        setIsAuthenticated(hasAuthCookie);
        setUserRole(null);
        setUserName("QuickLearner User");
        setUserEmail("user@quicklearner.com");
        setUserInitial("U");
      }

      setIsAuthResolved(true);
      shouldRetryAuthBootstrapRef.current = false;
      return;
    }
  }, []);

  useEffect(() => {
    void refetchCurrentUser();
  }, [pathname, refetchCurrentUser]);

  useEffect(() => {
    const onFocus = () => {
      void refetchCurrentUser();
    };

    const onPageShow = () => {
      void refetchCurrentUser();
      router.refresh();
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void refetchCurrentUser();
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
  }, [refetchCurrentUser, router]);

  const handleLogout = async () => {
    try {
      await signOut();
    } catch {
    } finally {
      setIsAuthenticated(false);
      setUserRole(null);
      setIsProfileMenuOpen(false);
      setIsNotificationOpen(false);
      setMenuOpen(false);
      router.push("/");
      router.refresh();
    }
  };

  const navLinks: NavLink[] =
    isAuthenticated && userRole === Role.STUDENT
      ? [...BASE_LINKS, { label: "My Course", href: "/my-courses" }]
      : BASE_LINKS;

  return (
    <>
      <style>{css}</style>

      {/* Mobile drawer */}
      <div className={`aiera-nav__drawer${menuOpen ? " open" : ""}`}>
        {navLinks.map((link) => (
          <Link key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </Link>
        ))}
        {!isAuthResolved ? null : isAuthenticated ? (
          <div className="aiera-nav__drawer-actions">
            <Link href="/my-profile" className="aiera-nav__user" onClick={() => setMenuOpen(false)}>
              {userInitial}
            </Link>
            <button className="aiera-nav__logout" type="button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <div className="aiera-nav__drawer-actions">
            <Link
              href="/signin"
              className="aiera-nav__signin"
              style={{ fontSize: "0.9rem", padding: "11px 28px" }}
              onClick={() => setMenuOpen(false)}
            >
              Sign in
            </Link>
          </div>
        )}
      </div>

      <nav className={`aiera-nav${scrolled ? " scrolled" : ""}`}>
        {/* Logo */}
        <Link href="/" className="aiera-nav__logo">
          AI<em>Era</em>
          <span className="aiera-nav__logo-dot" />
        </Link>

        {/* Right links + actions */}
        <div className="aiera-nav__right">
          <ul className="aiera-nav__links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>

          {!isAuthResolved ? null : isAuthenticated ? (
            <>

              <div className="aiera-nav__notify-area" ref={notificationMenuRef}>
                <button
                  type="button"
                  className="aiera-nav__notify"
                  aria-label="Notifications"
                  aria-expanded={isNotificationOpen}
                  onClick={() => {
                    setIsNotificationOpen((value) => !value);
                    setIsProfileMenuOpen(false);
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M15.5 17H8.5C7.12 17 6 15.88 6 14.5V11C6 8.24 8.24 6 11 6H13C15.76 6 18 8.24 18 11V14.5C18 15.88 16.88 17 15.5 17Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path d="M12 3.8V6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    <path d="M10 19.2C10.35 20.05 11.1 20.6 12 20.6C12.9 20.6 13.65 20.05 14 19.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                  <span className="aiera-nav__notify-dot" />
                </button>

                {isNotificationOpen && (
                  <div className="aiera-nav__notify-panel">
                    <ul className="aiera-nav__notify-list">
                      {NOTIFICATIONS.map((item) => (
                        <li key={item.id} className="aiera-nav__notify-item">
                          <span className="aiera-nav__notify-icon" aria-hidden="true">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                              <path
                                d="M15.5 17H8.5C7.12 17 6 15.88 6 14.5V11C6 8.24 8.24 6 11 6H13C15.76 6 18 8.24 18 11V14.5C18 15.88 16.88 17 15.5 17Z"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path d="M12 3.8V6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                            </svg>
                          </span>
                          <div>
                            <p className="aiera-nav__notify-title">{item.title}</p>
                            <span className="aiera-nav__notify-time">{item.time}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <div className="aiera-nav__profile-area" ref={profileMenuRef}>
                <button
                  type="button"
                  className="aiera-nav__user aiera-nav__user-button"
                  aria-label="Open profile menu"
                  aria-expanded={isProfileMenuOpen}
                  onClick={() => {
                    setIsProfileMenuOpen((value) => !value);
                    setIsNotificationOpen(false);
                  }}
                >
                  {userInitial}
                </button>

                {isProfileMenuOpen && (
                  <div className="aiera-nav__profile-menu">
                    <div className="aiera-nav__profile-head">
                      <div className="aiera-nav__profile-avatar">{userInitial}</div>
                      <div>
                        <p className="aiera-nav__profile-name">{userName}</p>
                        <p className="aiera-nav__profile-email">{userEmail}</p>
                      </div>
                    </div>

                    <Link href="/my-profile" className="aiera-nav__profile-cta" onClick={() => setIsProfileMenuOpen(false)}>
                      View Profile
                    </Link>

                    <ul className="aiera-nav__profile-list">
                      {PROFILE_MENU_LINKS.map((item) => (
                        <li key={item.label} className="aiera-nav__profile-item">
                          <Link
                            href={item.href}
                            className="aiera-nav__profile-item-link"
                            onClick={() => setIsProfileMenuOpen(false)}
                          >
                            <span>{item.label}</span>
                            {item.badge ? <span className="aiera-nav__profile-badge">{item.badge}</span> : null}
                          </Link>
                        </li>
                      ))}

                      <li className="aiera-nav__profile-item">
                        <button
                          type="button"
                          className="aiera-nav__profile-item-button logout"
                          onClick={handleLogout}
                        >
                          <span>Logout</span>
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link href="/signin" className="aiera-nav__signin">Sign in</Link>
            </>
          )}


          {/* Hamburger (mobile only) */}
          <button
            className={`aiera-nav__ham${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </>
  );
}