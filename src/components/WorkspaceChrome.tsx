"use client";

import Link from "next/link";

export type FlowStep =
  | "login"
  | "library"
  | "create"
  | "scenes"
  | "result"
  | "editor"
  | "settings";

const FLOW = [
  { id: "login", label: "Login", to: "/login" },
  { id: "library", label: "Library", to: "/library" },
  { id: "create", label: "Create (source + brief)", to: "/create" },
  { id: "scenes", label: "Scenes", to: "/scenes" },
  { id: "result", label: "Result (compliance)", to: "/result" },
  { id: "editor", label: "Export or Editor", to: "/editor" },
] as const;

/** Prototype flow strip so reviewers always see where a screen sits in the Whop loop. */
export function FlowBar({
  step,
  className = "",
}: {
  step: FlowStep;
  className?: string;
}) {
  return (
    <nav
      aria-label="Prototype flow"
      className={`studio-scroll flex items-center gap-1 overflow-x-auto text-xs ${className}`}
    >
      <span className="mr-1 shrink-0 rounded border border-border-strong px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-text-muted uppercase">
        Flow
      </span>
      {FLOW.map((item, index) => (
        <span key={item.id} className="flex shrink-0 items-center gap-1">
          {index > 0 ? (
            <span className="text-text-faint" aria-hidden>
              ›
            </span>
          ) : null}
          <Link
            href={item.to}
            aria-current={item.id === step ? "step" : undefined}
            className={
              item.id === step
                ? "rounded px-1.5 py-1 bg-accent/15 font-semibold text-accent"
                : "rounded px-1.5 py-1 text-text-muted transition hover:text-text"
            }
          >
            {item.label}
          </Link>
        </span>
      ))}
    </nav>
  );
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="font-brand text-3xl font-extrabold tracking-tight text-text">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-1 text-sm text-text-muted">{subtitle}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function WorkspaceTopBar({ crumb }: { crumb: string }) {
  return (
    <div className="flex h-11 shrink-0 items-center justify-between border-b border-border px-5 md:px-8">
      <p className="text-[12px] text-text-faint">
        Workspace <span className="text-text-muted">/</span>{" "}
        <span className="text-text-muted">{crumb}</span>
      </p>
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-panel px-2.5 py-1 text-[11px] text-text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Local workspace
        </span>
      </div>
    </div>
  );
}

export function FlowStepper({
  active,
}: {
  active: "source" | "scenes" | "export";
}) {
  const steps = [
    { id: "source", label: "01 Source" },
    { id: "scenes", label: "02 Scenes" },
    { id: "export", label: "03 Export" },
  ] as const;

  return (
    <div className="flex items-center gap-2">
      {steps.map((step, i) => {
        const on = step.id === active;
        return (
          <div key={step.id} className="flex items-center gap-2">
            {i > 0 && <span className="text-text-faint">·</span>}
            <span
              className={
                on
                  ? "rounded-full bg-bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent"
                  : "px-1 text-[11px] text-text-faint"
              }
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div className="inline-flex max-w-full rounded-lg border border-border-strong bg-bg-app p-1">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={
            value === opt
              ? "rounded-md bg-ink px-3.5 py-1.5 text-center text-sm font-medium text-ink-foreground"
              : "rounded-md px-3.5 py-1.5 text-center text-sm font-medium text-text-muted transition hover:text-text"
          }
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

export function Chip({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "danger";
}) {
  return (
    <span
      className={
        tone === "danger"
          ? "inline-flex max-w-full items-center gap-1.5 rounded-full border border-status-fail/40 bg-status-fail/10 px-2.5 py-1 text-xs text-text"
          : "inline-flex max-w-full items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs text-text"
      }
    >
      <span
        className={`shrink-0 font-semibold ${tone === "danger" ? "text-status-fail" : "text-accent"}`}
      >
        {label}
      </span>
      <span className="truncate">{value}</span>
    </span>
  );
}

export function CheckBadge({ status }: { status: "pass" | "warn" | "fail" }) {
  const style =
    status === "pass"
      ? "bg-accent/15 text-accent"
      : status === "warn"
        ? "bg-status-warn/15 text-status-warn"
        : "bg-status-fail/15 text-status-fail";
  const label = status === "pass" ? "Pass" : status === "warn" ? "Warn" : "Fail";
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold tracking-wide uppercase ${style}`}
    >
      {label}
    </span>
  );
}
