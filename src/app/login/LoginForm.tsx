"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signInMock } from "@/lib/local-store";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/library";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const finish = () => {
    signInMock(email || "alex@studio.com");
    router.push(next.startsWith("/") ? next : "/library");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    finish();
  };

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <section className="relative hidden overflow-hidden md:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-login.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative z-10 flex h-full flex-col px-10 py-10 lg:px-14">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-white/80 uppercase">
            Made for the moments worth sharing
          </p>
          <div className="mt-5">
            <h1 className="font-brand text-[42px] font-bold leading-none text-white">
              Clipper
            </h1>
            <div className="mt-2 h-1 w-10 rounded-full bg-accent" />
          </div>

          <div className="mt-auto max-w-[420px] pb-4">
            <p className="text-[28px] font-bold leading-tight text-white">
              Clip faster. Edit like CapCut.
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-white/80">
              Turn long takes into your next great short. Find the moment. Frame
              it. Make it yours.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <span className="text-[11px] font-semibold text-white/70">
                01 / 03
              </span>
              <div className="h-0.5 w-24 overflow-hidden rounded-full bg-white/25">
                <div className="h-full w-1/3 bg-accent" />
              </div>
            </div>
            <p className="mt-4 text-[10px] tracking-[0.16em] text-white/55 uppercase">
              Less friction, more creation
            </p>
          </div>
        </div>
        <span className="absolute top-1/2 right-8 z-10 -translate-y-1/2 rounded-full bg-black/55 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
          A little further.
        </span>
      </section>

      <section className="flex items-center justify-center bg-bg-sidebar px-6 py-16 md:border-l md:border-border">
        <form onSubmit={onSubmit} className="w-full max-w-[360px]">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-accent uppercase">
            Your next clip starts here
          </p>
          <h2 className="mt-2 text-[32px] font-bold text-text">Welcome back.</h2>
          <p className="mt-2 mb-7 text-[13px] text-text-muted">
            Sign in to your personal editing workspace.
          </p>

          <label
            className="mb-1.5 block text-[12px] font-medium text-text"
            htmlFor="email"
          >
            Email address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="alex@studio.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-4 w-full rounded-xl border border-border-strong bg-bg-app px-3.5 py-3 text-[13px] text-text placeholder:text-text-faint outline-none focus:border-accent"
          />

          <div className="mb-1.5 flex items-center justify-between">
            <label
              className="block text-[12px] font-medium text-text"
              htmlFor="password"
            >
              Password
            </label>
          </div>
          <div className="relative mb-2">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-border-strong bg-bg-app px-3.5 py-3 pr-11 text-[13px] text-text placeholder:text-text-faint outline-none focus:border-accent"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[11px] text-text-faint"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <div className="mb-5 flex justify-end">
            <button
              type="button"
              className="text-[12px] text-text-muted hover:text-text"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-sm font-semibold text-accent-ink transition hover:brightness-110"
          >
            Continue
            <span aria-hidden>→</span>
          </button>

          <div className="mb-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-[11px] text-text-faint">or</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <button
            type="button"
            onClick={finish}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-border-strong py-3.5 text-[13px] font-medium text-text transition hover:bg-bg-panel"
          >
            <span className="text-sm font-bold text-[#EA4335]">G</span>
            Continue with Google
          </button>

          <p className="mt-6 text-center text-[12px] text-text-muted">
            New to Clipper?{" "}
            <button
              type="button"
              onClick={finish}
              className="font-semibold text-accent hover:underline"
            >
              Create account
            </button>
          </p>
          <p className="mt-4 text-center text-[11px] text-text-faint">
            Auth is mocked until Supabase is wired. Metadata syncs; media stays
            local.
          </p>
        </form>
      </section>
    </div>
  );
}
