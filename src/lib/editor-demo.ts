export type AspectRatio = "9:16" | "16:9" | "1:1";
export type ReframeMode = "face-track" | "fit-blur" | "split";
export type CaptionTemplate = "default" | "minimal" | "neon" | "podcast" | "bold";
export type ClipStatus = "ready" | "edited" | "exported";

export type TranscriptWord = { word: string; start: number; end: number };

export type Virality = {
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
  duration: number;
  status: ClipStatus;
  thumbnail: string;
  virality: Virality;
  reframeMode: ReframeMode;
  captionTemplate: CaptionTemplate;
  captionsEnabled: boolean;
  hookEnabled: boolean;
  transcript: TranscriptWord[];
  textLabel: string;
  videoLabel: string;
  audioLabel: string;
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

export const REFRAME_MODES: Record<ReframeMode, string> = {
  "face-track": "Face Track",
  "fit-blur": "Fit + Blur",
  split: "Split Cam",
};

function timed(sentence: string, duration: number): TranscriptWord[] {
  const words = sentence.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const step = duration / words.length;
  return words.map((word, i) => ({
    word,
    start: Number((i * step).toFixed(2)),
    end: Number(((i + 1) * step).toFixed(2)),
  }));
}

export const SAMPLE_CLIPS: DetectedClip[] = [
  {
    id: "moment-1",
    title: "Publishing every Monday grew listeners 10x",
    hookTitle: "Publishing every Monday grew listeners 10x",
    sourceRange: "04:11 – 05:03",
    duration: 14,
    status: "ready",
    thumbnail: "/preview-scene.jpg",
    virality: { total: 94, hook: 24, engagement: 23, value: 24, shareability: 23 },
    reframeMode: "face-track",
    captionTemplate: "default",
    captionsEnabled: true,
    hookEnabled: true,
    transcript: timed(
      "Publishing every single Monday grew our listeners ten times faster than chasing random viral hacks",
      14,
    ),
    textLabel: "10X GROWTH",
    videoLabel: "Podcast_CamA_4K.mp4",
    audioLabel: "Podcast_Bed_Subtle.wav",
  },
  {
    id: "moment-2",
    title: "Why clippers cut 3 seconds too late",
    hookTitle: "Stop leaving dead air in your hooks",
    sourceRange: "22:38 – 23:28",
    duration: 12,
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
    textLabel: "CUT EARLIER",
    videoLabel: "Stream_Facecam_VOD.mp4",
    audioLabel: "Hook_Whoosh_SFX.wav",
  },
  {
    id: "moment-3",
    title: "10M views each, yet nobody remembered",
    hookTitle: "Views without a brand mean zero",
    sourceRange: "41:05 – 41:52",
    duration: 10,
    status: "ready",
    thumbnail: "/hero-login.jpg",
    virality: { total: 86, hook: 21, engagement: 22, value: 22, shareability: 21 },
    reframeMode: "fit-blur",
    captionTemplate: "podcast",
    captionsEnabled: true,
    hookEnabled: true,
    transcript: timed(
      "Ten million views on one clip sounds crazy until you realize nobody remembers who posted it",
      10,
    ),
    textLabel: "BRAND FIRST",
    videoLabel: "Broll_Coast_Drive.mp4",
    audioLabel: "Podcast_Bed_Subtle.wav",
  },
];

export function captionWindow(
  words: TranscriptWord[],
  playhead: number,
  windowSize = 4,
): { words: TranscriptWord[]; activeIndex: number } | null {
  if (words.length === 0) return null;
  const idx = words.findIndex((w) => playhead >= w.start && playhead < w.end);
  if (idx === -1) return null;
  const start = Math.floor(idx / windowSize) * windowSize;
  const slice = words.slice(start, start + windowSize);
  return { words: slice, activeIndex: idx - start };
}
