/**
 * Whop brief parse + compliance stubs — UI parity with Lovable Clip Studio.
 * Sample-only; nothing touches real media or Whop APIs.
 */

export type Framing = "9:16" | "16:9" | "1:1";
export type CaptionLanguage = "en" | "fil";
export type CheckStatus = "pass" | "warn" | "fail";

export type BriefRules = {
  minSec: number;
  maxSec: number;
  aspect: Framing;
  cta: string | null;
  bannedWords: string[];
  hashtags: string[];
  language: CaptionLanguage | null;
};

export type ComplianceCheck = {
  id: string;
  label: string;
  status: CheckStatus;
  detail: string;
};

export const SAMPLE_BRIEF = `TradeFlow Academy — Clipping campaign
Payout: $1.50 per 1,000 views

Clip length: 15–60s
Format: 9:16 vertical only
Language: English or Filipino captions
CTA: "Join TradeFlow on Whop — link in bio"
Banned words: guaranteed, get rich quick, financial advice
Required hashtags: #TradeFlow #WhopClips #trading`;

export function languageLabel(language: CaptionLanguage): string {
  return language === "fil" ? "Filipino" : "English";
}

/** Pull structured posting rules from a pasted Whop offer brief. */
export function parseBrief(text: string): BriefRules {
  const duration = /(\d+)\s*(?:–|—|-|to)\s*(\d+)\s*(?:s\b|sec)/i.exec(text);
  const a = Number(duration?.[1] ?? 15);
  const b = Number(duration?.[2] ?? 60);

  const aspectMatch = /(9:16|16:9|1:1)/.exec(text)?.[1];
  const aspect: Framing =
    aspectMatch === "16:9" || aspectMatch === "1:1" ? aspectMatch : "9:16";

  const ctaRaw = /\bCTA\b[^:\n]*:\s*(.+)/i.exec(text)?.[1];
  const cta = ctaRaw
    ? ctaRaw.trim().replace(/^["“']+|["”']+$/g, "")
    : null;

  const bannedRaw =
    /(?:banned|forbidden|do not say|don't say|avoid)[^:\n]*:\s*(.+)/i.exec(
      text,
    )?.[1];
  const bannedWords = bannedRaw
    ? bannedRaw
        .split(/[,;]/)
        .map((word) => word.trim().toLowerCase())
        .filter(Boolean)
    : [];

  const hashtags = Array.from(new Set(text.match(/#[\p{L}\p{N}_]+/gu) ?? []));

  const languageLine = /language[^:\n]*:\s*(.+)/i.exec(text)?.[1] ?? text;
  const fil = languageLine.search(/filipino|tagalog/i);
  const en = languageLine.search(/english/i);
  let language: CaptionLanguage | null = null;
  if (fil >= 0 && en >= 0) language = null;
  else if (fil >= 0) language = "fil";
  else if (en >= 0) language = "en";

  return {
    minSec: Math.min(a, b),
    maxSec: Math.max(a, b),
    aspect,
    cta,
    bannedWords,
    hashtags,
    language,
  };
}

/** Demo compliance checklist for the Result screen. */
export function sampleCompliance(rules: BriefRules): ComplianceCheck[] {
  return [
    {
      id: "duration",
      label: "Clip length",
      status: "pass",
      detail: `32s is inside the ${rules.minSec}–${rules.maxSec}s window`,
    },
    {
      id: "aspect",
      label: "Aspect ratio",
      status: "pass",
      detail: `9:16 matches the brief`,
    },
    {
      id: "cta",
      label: "Call to action",
      status: rules.cta ? "warn" : "pass",
      detail: rules.cta
        ? `End card should show “${rules.cta}” — confirm before export`
        : "No CTA required by the brief",
    },
    {
      id: "banned",
      label: "Banned words",
      status: "pass",
      detail:
        rules.bannedWords.length > 0
          ? "None found in captions"
          : "No banned words listed",
    },
    {
      id: "hashtags",
      label: "Required hashtags",
      status: rules.hashtags.length > 0 ? "pass" : "pass",
      detail:
        rules.hashtags.length > 0
          ? `All ${rules.hashtags.length} included in the post text`
          : "No hashtags required by the brief",
    },
    {
      id: "language",
      label: "Caption language",
      status: "pass",
      detail: "English captions allowed",
    },
  ];
}

export function worstStatus(checks: ComplianceCheck[]): CheckStatus {
  if (checks.some((c) => c.status === "fail")) return "fail";
  if (checks.some((c) => c.status === "warn")) return "warn";
  return "pass";
}
