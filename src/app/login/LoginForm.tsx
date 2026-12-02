"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BrandMark } from "@/components/BrandMark";
import { FlowBar } from "@/components/WorkspaceChrome";
import { btnPrimary, btnSecondary, fieldClass } from "@/components/ui-bits";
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
    <div className="flex min-h-dvh flex-col bg-bg-app text-text">
      <div className="grid flex-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <section className="relative flex flex-col justify-center overflow-hidden border-b border-border bg-bg-stage px-6 py-12 sm:px-12 lg:border-r lg:border-b-0 lg:px-16">
          <div className="pointer-events-none absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-login.jpg"
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="hero-scrim absolute inset-0" />
          </div>
          <div className="relative z-10 text-ink-foreground">
            <BrandMark className="size-12 sm:size-14" />
            <h1 className="mt-5 font-brand text-[13vw] font-extrabold leading-none tracking-tighter lg:text-[5.5vw]">
              Clipper
            </h1>
            <p className="mt-6 font-brand text-2xl font-bold tracking-tight text-accent sm:text-3xl">
              Clip faster for Whop gigs.
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-foreground/80">
              Paste the offer brief, mark your scenes, and get vertical clips
              with English or Filipino captions — checked against the brief
              before you post.
            </p>
            <div className="mt-10 hidden h-52 items-end gap-3 sm:flex">
              {[1, 0.86, 0.72].map((scale, i) => (
                <div
                  key={i}
                  className="relative w-28 overflow-hidden rounded-xl border border-border-strong shadow-2xl"
                  style={{ height: `${scale * 100}%` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/thumb-long-way.jpg"
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute right-1.5 top-1.5 rounded bg-black/55 px-1 py-0.5 text-[9px] font-semibold text-white">
                    9:16
                  </span>
                  <div className="absolute inset-x-1 bottom-3 text-center">
                    <span className="inline-block rounded bg-accent px-1 py-0.5 text-[8px] font-extrabold text-accent-ink uppercase">
                      hook
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-6 py-12 sm:px-12">
          <form onSubmit={onSubmit} className="w-full max-w-sm">
            <h2 className="font-brand text-2xl font-bold tracking-tight text-text">
              Sign in
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Welcome back. Your media stays on this device.
            </p>

            <label
              className="mt-8 block text-xs font-medium text-text-muted"
              htmlFor="email"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="alex@studio.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`${fieldClass} mt-1.5`}
            />

            <div className="mt-4 flex items-center justify-between">
              <label
                className="block text-xs font-medium text-text-muted"
                htmlFor="password"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="text-[11px] text-text-faint"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${fieldClass} mt-1.5`}
            />

            <button type="submit" className={`${btnPrimary} mt-6 w-full`}>
              Continue
            </button>

            <div className="my-5 flex items-center gap-3 text-[11px] tracking-wider text-text-muted uppercase">
              <span className="h-px flex-1 bg-border" />
              or
              <span className="h-px flex-1 bg-border" />
            </div>

            <button
              type="button"
              onClick={finish}
              className={`${btnSecondary} w-full`}
            >
              <span
                className="grid size-5 place-items-center rounded-full bg-text text-[11px] font-bold text-bg-app"
                aria-hidden
              >
                G
              </span>
              Continue with Google
            </button>

            <p className="mt-6 text-center text-xs text-text-muted">
              Sample screen — any details work and nothing is sent.
            </p>
          </form>
        </section>
      </div>
      <footer className="border-t border-border bg-bg-sidebar px-4 py-2">
        <FlowBar step="login" />
      </footer>
    </div>
  );
}
