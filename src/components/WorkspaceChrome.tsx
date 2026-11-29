"use client";

export function WorkspaceTopBar({ crumb }: { crumb: string }) {
  return (
    <div className="flex h-12 shrink-0 items-center justify-between border-b border-border px-6">
      <p className="text-[12px] text-text-faint">
        Workspace <span className="text-text-muted">/</span>{" "}
        <span className="text-text-muted">{crumb}</span>
      </p>
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-panel px-2.5 py-1 text-[11px] text-text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Local workspace
        </span>
        <button
          type="button"
          aria-label="Help"
          className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-[12px] text-text-muted"
        >
          ?
        </button>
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
    <div className="flex gap-1.5 rounded-xl border border-border bg-bg-app p-1">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={
            value === opt
              ? "flex-1 rounded-lg bg-accent px-3 py-2 text-center text-[12px] font-semibold text-accent-ink"
              : "flex-1 rounded-lg px-3 py-2 text-center text-[12px] text-text-muted transition hover:text-text"
          }
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
