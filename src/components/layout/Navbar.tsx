"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Search } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { auth, db } from "@/lib/cloudbase";
import LocaleSwitcher from "./LocaleSwitcher";
import BrandMark from "./BrandMark";
import CommandSearch from "./CommandSearch";
import { getHomeContent, localizeHref } from "@/components/landing/content";

interface NavUser {
  id: string;
  displayName: string;
}

function UserDropdown({
  user,
  isHome,
  locale,
}: {
  user: NavUser;
  isHome: boolean;
  locale: string;
}) {
  const [open, setOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClick);
    }
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const baseLinkClass = `block px-4 py-2.5 text-sm text-left transition-colors rounded-lg ${
    isHome
      ? "text-white/80 hover:bg-white/10 hover:text-white"
      : "text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)]"
  }`;

  const items =
    locale === "en"
      ? { account: "Account", signOut: "Sign Out" }
      : { account: "账户设置", signOut: "退出登录" };

  return (
    <div className="relative" ref={dropRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
          isHome
            ? "border-white/15 text-white hover:border-white/30 hover:bg-white/5"
            : "border-[var(--input)] bg-[var(--card)] text-[var(--foreground)] hover:border-black/20 hover:bg-[var(--accent)]"
        }`}
      >
        {user.displayName}
      </button>

      {open && (
        <div
          className={`absolute right-0 mt-2 w-40 rounded-[12px] border py-1 shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_16px_40px_-12px_rgba(0,0,0,0.22)] ${
            isHome
              ? "border-white/10 bg-black/90 backdrop-blur-md"
              : "border-[var(--border)] bg-[var(--popover)]"
          }`}
        >
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className={baseLinkClass}
          >
            {items.account}
          </Link>
          <button
            type="button"
            onClick={async () => {
              setOpen(false);
              await auth.signOut();
              window.location.href = "/";
            }}
            className={`${baseLinkClass} w-full cursor-pointer`}
          >
            {items.signOut}
          </button>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [user, setUser] = useState<NavUser | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const brandRotorRef = useRef<HTMLSpanElement>(null);
  const rotorStateRef = useRef({
    angle: 0,
    velocity: 0,
    throttle: 0,
    hovered: false,
    rafId: 0,
    lastTime: 0,
  });
  const locale = useLocale();
  const pathname = usePathname();
  const content = getHomeContent(locale);
  const isHome = pathname === "/";
  const isAuthPage =
    pathname.startsWith("/auth/login") || pathname.startsWith("/auth/register");

  const SCROLL_RANGE = 80;
  const START_Y = 45;

  useEffect(() => {
    if (!isHome) {
      if (navRef.current) {
        navRef.current.style.transform = "translate3d(0px, 0px, 0px)";
        navRef.current.style.backgroundColor = "var(--color-nav-glass)";
        navRef.current.style.backdropFilter = "blur(18px) saturate(160%)";
        (navRef.current.style as unknown as Record<string, string>).webkitBackdropFilter =
          "blur(18px) saturate(160%)";
        navRef.current.style.opacity = "1";
      }
      return;
    }

    if (navRef.current) {
      navRef.current.style.backdropFilter = "";
      (navRef.current.style as unknown as Record<string, string>).webkitBackdropFilter = "";
    }

    function update() {
      if (!navRef.current) return;
      const t = Math.min(window.scrollY / SCROLL_RANGE, 1);
      const y = START_Y * (1 - t);
      const alpha = t;
      const c = Math.round(10 * alpha);
      navRef.current.style.transform = `translate3d(0px, ${y}px, 0px)`;
      navRef.current.style.backgroundColor = `rgba(${c}, ${c}, ${c}, ${alpha})`;
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [isHome]);

  useEffect(() => {
    if (!isHome || !navRef.current) return;
    const el = navRef.current;
    const start = performance.now();
    const DURATION = 1200;

    function animate(now: number) {
      const t = Math.min((now - start) / DURATION, 1);
      const fastT = Math.min(t * 2, 1);
      const fastEase = 1 - Math.pow(1 - fastT, 3);
      el.style.opacity = String(fastEase);

      if (t < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let mounted = true;

    async function syncUser(currentUser: {
      id?: unknown;
      email?: string | null;
      phone?: string | null;
      user_metadata?: { nickname?: string; nickName?: string };
    } | null) {
      if (!mounted) return;
      if (!currentUser || typeof currentUser.id !== "string") {
        setUser(null);
        return;
      }

      const userId = currentUser.id;
      const { data: profile } = await db
        .from("user_profile")
        .select("name")
        .eq("cloudbase_uid", userId)
        .single();

      if (!mounted) return;

      const profileName = (profile as { name?: string } | null)?.name;
      const metaName =
        currentUser.user_metadata?.nickname || currentUser.user_metadata?.nickName;
      const emailPrefix = currentUser.email?.split("@")[0];

      if (!profileName && !metaName && !emailPrefix && !currentUser.phone) {
        setUser(null);
        return;
      }

      setUser({
        id: userId,
        displayName: profileName || metaName || emailPrefix || "User",
      });
    }

    auth
      ?.getUser?.()
      .then(({ data }: { data?: { user?: Parameters<typeof syncUser>[0] } }) =>
        syncUser(data?.user ?? null),
      )
      .catch(() => syncUser(null));

    const subscription = auth?.onAuthStateChange?.(
      (_event: string, session: { user?: Parameters<typeof syncUser>[0] } | null) => {
        syncUser(session?.user ?? null);
      },
    )?.data?.subscription;

    return () => {
      mounted = false;
      subscription?.unsubscribe?.();
    };
  }, []);

  useEffect(() => {
    const state = rotorStateRef.current;
    return () => {
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
    };
  }, []);

  function setBrandHovered(nextHovered: boolean) {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const state = rotorStateRef.current;
    state.hovered = nextHovered;
    if (!nextHovered) {
      state.throttle = 0;
    }

    if (state.rafId) return;

    const MAX_VEL = 220; // deg/s calm propeller cruise
    const DRAG = 1.4; // viscous damping for weighted startup & coast-down
    const THROTTLE_RATE = 0.72; // ~1.4s spool-up ramp

    state.lastTime = 0;

    const step = (now: number) => {
      const dt =
        state.lastTime > 0
          ? Math.max(0, Math.min((now - state.lastTime) / 1000, 0.05))
          : 1 / 60;
      state.lastTime = now;

      if (state.hovered) {
        state.throttle = Math.max(
          0,
          Math.min(1, state.throttle + THROTTLE_RATE * dt),
        );
        const torque =
          (0.14 + 0.86 * Math.pow(state.throttle, 1.75)) * (MAX_VEL * DRAG);
        state.velocity += (torque - DRAG * state.velocity) * dt;
      } else {
        state.velocity *= Math.exp(-DRAG * dt);
      }

      if (!Number.isFinite(state.velocity)) state.velocity = 0;
      state.angle = (state.angle + state.velocity * dt) % 360;
      if (!Number.isFinite(state.angle)) state.angle = 0;

      if (brandRotorRef.current) {
        brandRotorRef.current.style.transform = `rotate(${state.angle.toFixed(2)}deg)`;
      }

      if (state.hovered || state.velocity > 0.35) {
        state.rafId = requestAnimationFrame(step);
      } else {
        state.velocity = 0;
        state.lastTime = 0;
        state.rafId = 0;
      }
    };

    state.rafId = requestAnimationFrame(step);
  }

  function isActiveNavItem(href: string) {
    if (href.startsWith("#")) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <nav
        ref={navRef}
        style={{
          willChange: "background-color, transform, opacity, filter",
          transform: "translate3d(0px, 15px, 0px)",
          backgroundColor: "rgba(0, 0, 0, 0)",
          transformStyle: "preserve-3d",
          opacity: 0,
        }}
        className={`fixed top-0 z-50 w-full px-6 py-3.5 md:px-10 ${
          isHome ? "" : "border-b border-[var(--border)]"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4">
          <Link
            href="/"
            onMouseEnter={() => setBrandHovered(true)}
            onMouseLeave={() => setBrandHovered(false)}
            onFocus={() => setBrandHovered(true)}
            onBlur={() => setBrandHovered(false)}
            className={`group/brand relative z-20 flex items-center gap-2.5 ${
              isHome ? "text-white" : "text-[var(--brand)]"
            }`}
          >
            <span
              ref={brandRotorRef}
              className={`inline-flex transition-colors duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                isHome
                  ? "text-white group-hover/brand:text-[#f0c987]"
                  : "text-[var(--brand)] group-hover/brand:text-[#b07d3a]"
              }`}
            >
              <BrandMark size={24} />
            </span>
            <span
              className={`py-0.5 -my-0.5 pr-[0.06em] text-[20px] leading-[1.25] tracking-[-0.04em] ${
                isHome ? "brand-wordmark-sheen-dark" : "brand-wordmark-sheen-light"
              }`}
            >
              <span className="font-semibold">Econ</span>
              <span className="font-normal">Agora</span>
            </span>
          </Link>

          <div
            className={`hidden items-center gap-1.5 text-[13.5px] font-medium md:flex ${
              isHome ? "text-[#A1A1AA]" : "text-[var(--muted-foreground)]"
            }`}
          >
            {(
              content.nav.items as Array<{
                label: string;
                href: string;
                external?: boolean;
              }>
            ).map((item) => {
              const href = localizeHref(locale, item.href);
              const isActive = isActiveNavItem(item.href);
              const pillBase =
                "rounded-full px-3.5 py-1.5 transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97]";
              const stateClass = isActive
                ? isHome
                  ? "bg-white/12 text-white font-semibold"
                  : "bg-[#171717]/[0.065] text-[var(--foreground)] font-semibold"
                : isHome
                  ? "hover:bg-white/[0.06] hover:text-white"
                  : "hover:bg-black/[0.04] hover:text-[var(--foreground)]";

              if (item.external) {
                return (
                  <a
                    key={item.label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={`${pillBase} ${stateClass}`}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`${pillBase} ${stateClass}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="relative z-20 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={locale === "en" ? "Quick search" : "快捷搜索"}
              className={`group/search inline-flex h-8.5 items-center gap-2 rounded-full border px-3.5 text-[12.5px] transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] cursor-pointer ${
                isHome
                  ? "border-white/12 bg-white/[0.04] text-white/75 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  : "border-[var(--input)] bg-black/[0.02] text-[var(--muted-foreground)] hover:border-black/[0.18] hover:bg-[#fffefb] hover:text-[var(--foreground)] hover:shadow-[0_3px_10px_-3px_rgba(0,0,0,0.07)]"
              }`}
            >
              <Search className="h-3.5 w-3.5 transition-transform duration-200 group-hover/search:scale-105" />
              <span className="hidden lg:inline">
                {locale === "en" ? "Search..." : "搜索工具…"}
              </span>
              <kbd
                className={`hidden sm:inline-flex rounded-[4px] border px-1 py-0.2 font-mono text-[10px] transition-colors duration-200 ${
                  isHome
                    ? "border-white/15 bg-white/10 text-white/70"
                    : "border-black/[0.1] bg-[var(--card)] text-[var(--muted-foreground)] group-hover/search:border-black/[0.16]"
                }`}
              >
                ⌘K
              </kbd>
            </button>

            <LocaleSwitcher isHome={isHome} />

            {user ? (
              <UserDropdown user={user} isHome={isHome} locale={locale} />
            ) : !isAuthPage ? (
              <Link
                href="/auth/login"
                className={`inline-flex h-8.5 items-center rounded-full px-4 text-[13px] font-medium transition-[background-color,box-shadow,transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] ${
                  isHome
                    ? "bg-white text-black hover:opacity-90"
                    : "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[0_1px_2px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-[#262626] hover:shadow-[0_4px_12px_-2px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.16)]"
                }`}
              >
                {content.nav.login}
              </Link>
            ) : null}
          </div>
        </div>
      </nav>

      <CommandSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
