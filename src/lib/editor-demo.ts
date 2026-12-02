export type AspectRatio = "9:16" | "16:9" | "1:1";
export type ReframeMode = "face-track" | "fit-blur" | "split";
export type CaptionTemplate = "default" | "minimal" | "neon" | "podcast" | "bold";
export type ClipStatus = "ready" | "edited" | "exported";
export type AssetTab = "clips" | "intake" | "media" | "audio";
export type InspectorView = "clipper" | "layer";

export type TranscriptWord = { word: string; start: number; end: number };

export type ViralityBreakdown = {
  total: number;
  hook: number;
  engagement: number;
  value: number;
  shareability: number;
};

export type DetectedClip = {
  id: string;
  title: string;
  hookTitle: string;
  sourceRange: string;
  durationSec: number;
  status: ClipStatus;
  thumbnail: string;
  virality: ViralityBreakdown;
  reframeMode: ReframeMode;
  captionTemplate: CaptionTemplate;
  captionsEnabled: boolean;
  hookEnabled: boolean;
  transcript: TranscriptWord[];
};

export type TimelineClipDemo = {
  id: string;
  track: "text" | "video" | "audio";
  name: string;
  start: number;
  duration: number;
  thumbnail?: string;
};

export const REFRAME_MODES: Record<
  ReframeMode,
  { label: string; hint: string }
> = {
  "face-track": { label: "Face Track", hint: "Follows active speaker in 9:16" },
  "fit-blur": { label: "Fit + Blur", hint: "Full wide shot over blurred bars" },
  split: { label: "Split Cam", hint: "Speaker top · B-roll / gameplay bottom" },
};

export const CAPTION_TEMPLATES: Record<
  CaptionTemplate,
  { label: string; sample: string }
> = {
  default: { label: "Default", sample: "WORD SYNC" },
  minimal: { label: "Minimal", sample: "Clean sub" },
  neon: { label: "Neon", sample: "GLOW POP" },
  podcast: { label: "Podcast", sample: "Studio bar" },
  bold: { label: "Punch", sample: "BIG HOOK" },
};

export const RATIOS: AspectRatio[] = ["9:16", "16:9", "1:1"];

function timed(sentence: string, duration: number): TranscriptWord[] {
  const words = sentence.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const step = duration / words.length;
  return words.map((word, index) => ({
    word,
    start: Number((index * step).toFixed(2)),
    end: Number(((index + 1) * step).toFixed(2)),
  }));
}

export const DETECTED_CLIPS: DetectedClip[] = [
  {
    id: "moment-1",
    title: "Publishing every Monday grew listeners 10x",
    hookTitle: "Publishing every Monday grew listeners 10x",
    sourceRange: "04:11 – 05:03",
    durationSec: 14,
    status: "ready",
    thumbnail: "/preview-scene.jpg",
    virality: { total: 94, hook: 24, engagement: 23, value: 24, shareability: 23 },
    reframeMode: "face-track",
    captionTemplate: "default",
    captionsEnabled: true,
    hookEnabled: true,
    transcript: timed(
      "Publishing every single Monday grew our listeners ten times faster than chasing random viral hacks on social media",
      14,
    ),
  },
  {
    id: "moment-2",
    title: "Why clippers cut 3 seconds too late",
    hookTitle: "Stop leaving dead air in your hooks",
    sourceRange: "22:38 – 23:28",
    durationSec: 12,
    status: "edited",
    thumbnail: "/thumb-long-way.jpg",
    virality: { total: 91, hook: 24, engagement: 23, value: 22, shareability: 22 },
    reframeMode: "split",
    captionTemplate: "neon",
    captionsEnabled: true,
    hookEnabled: true,
    transcript: timed(
      "If the viewer waits three seconds for the point they already swiped cut straight into the reaction",
      12,
    ),
  },
  {
    id: "moment-3",
    title: "10M views each, yet nobody remembered",
    hookTitle: "Views without a brand mean zero",
    sourceRange: "41:05 – 41:52",
    durationSec: 10,
    status: "ready",
    thumbnail: "/hero-login.jpg",
    virality: { total: 86, hook: 21, engagement: 22, value: 22, shareability: 21 },
    reframeMode: "fit-blur",
    captionTemplate: "podcast",
    captionsEnabled: true,
    hookEnabled: true,
    transcript: timed(
      "Ten million views on one clip sounds crazy until you realize nobody remembers who actually posted it",
      10,
    ),
  },
];

export const TIMELINE_CLIPS: TimelineClipDemo[] = [
  {
    id: "t1",
    track: "text",
    name: "10X GROWTH",
    start: 0.5,
    duration: 3.5,
  },
  {
    id: "v1",
    track: "video",
    name: "Podcast_CamA_4K.mp4",
    start: 0,
    duration: 9,
    thumbnail: "/preview-scene.jpg",
  },
  {
    id: "v2",
    track: "video",
    name: "Broll_Espresso_Cut.mp4",
    start: 9,
    duration: 5,
    thumbnail: "/thumb-long-way.jpg",
  },
  {
    id: "a1",
    track: "audio",
    name: "Podcast_Bed_Subtle.wav",
    start: 0,
    duration: 14,
  },
];

export const BROLL_ASSETS = [
  { id: "b1", name: "Podcast_CamA_4K.mp4", duration: 10, thumb: "/preview-scene.jpg" },
  { id: "b2", name: "Broll_Coast_Drive.mp4", duration: 4, thumb: "/hero-login.jpg" },
  { id: "b3", name: "Broll_Espresso_Cut.mp4", duration: 4, thumb: "/thumb-long-way.jpg" },
] as const;

export const AUDIO_ASSETS = [
  { id: "au1", name: "Podcast_Bed_Subtle.wav", duration: 14 },
  { id: "au2", name: "Hook_Whoosh_SFX.wav", duration: 1.5 },
  { id: "au3", name: "Caption_Pop_Hit.wav", duration: 1.2 },
] as const;

export function getCaptionWindow(
  words: TranscriptWord[],
  playhead: number,
  windowSize = 4,
): { words: TranscriptWord[]; activeIndex: number } | null {
  if (words.length === 0) return null;
  const idx = words.findIndex((w) => playhead >= w.start && playhead < w.end);
  if (idx === -1) return null;
  const chunkStart = Math.floor(idx / windowSize) * windowSize;
  const slice = words.slice(chunkStart, chunkStart + windowSize);
  return { words: slice, activeIndex: idx - chunkStart };
}
