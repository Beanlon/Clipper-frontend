import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 14, className, ...rest }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true as const,
    ...rest,
  };
}

export function IconScissors(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
    </svg>
  );
}

export function IconUndo(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3 7v6h6" />
      <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6.36 2.64L3 13" />
    </svg>
  );
}

export function IconRedo(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M21 7v6h-6" />
      <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6.36 2.64L21 13" />
    </svg>
  );
}

export function IconDownload(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5" />
      <path d="M12 15V3" />
    </svg>
  );
}

export function IconFlame(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1.5-3-1 1.5-2.5 2-2.5 4a2.5 2.5 0 0 0 1.5 1.5Z" />
      <path d="M12 2c1.5 3 3.5 4.5 3.5 8.5A5.5 5.5 0 0 1 10 16c0-1.5.5-2.5 1.5-3.5C10 13.5 8.5 14.5 8.5 16.5A5.5 5.5 0 0 0 14 22c4 0 6-3.5 6-7.5C20 8 16 5 12 2Z" />
    </svg>
  );
}

export function IconLink(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

export function IconFilm(p: IconProps) {
  return (
    <svg {...base(p)}>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M7 3v18M17 3v18M3 7.5h4M3 12h18M3 16.5h4M17 7.5h4M17 16.5h4" />
    </svg>
  );
}

export function IconMusic(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  );
}

export function IconCaptions(p: IconProps) {
  return (
    <svg {...base(p)}>
      <rect width="18" height="14" x="3" y="5" rx="2" />
      <path d="M7 15h4M13 15h4M7 11h2M11 11h6" />
    </svg>
  );
}

export function IconShield(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function IconPlay(p: IconProps) {
  return (
    <svg {...base({ ...p, strokeWidth: 0 })} fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export function IconPause(p: IconProps) {
  return (
    <svg {...base({ ...p, strokeWidth: 0 })} fill="currentColor">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

export function IconSkipBack(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M19 20 9 12l10-8z" />
      <path d="M5 19V5" />
    </svg>
  );
}

export function IconStepBack(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M18 18 10 12l8-6" />
      <path d="M6 18V6" />
    </svg>
  );
}

export function IconStepForward(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="m6 18 8-6-8-6" />
      <path d="M18 6v12" />
    </svg>
  );
}

export function IconVolume(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M11 5 6 9H2v6h4l5 4z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    </svg>
  );
}

export function IconVolumeX(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M11 5 6 9H2v6h4l5 4z" />
      <path d="m22 9-6 6M16 9l6 6" />
    </svg>
  );
}

export function IconMaximize(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" />
    </svg>
  );
}

export function IconSparkles(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function IconSliders(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4" />
    </svg>
  );
}

export function IconEye(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function IconEyeOff(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M10.7 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17.4 17.4 0 0 1-1.7 2.5" />
      <path d="M6.6 6.6C3.9 8.5 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 5.4-1.6" />
      <path d="m2 2 20 20" />
    </svg>
  );
}

export function IconCopy(p: IconProps) {
  return (
    <svg {...base(p)}>
      <rect width="14" height="14" x="8" y="8" rx="2" />
      <path d="M4 16V4a2 2 0 0 1 2-2h12" />
    </svg>
  );
}

export function IconTrash(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
    </svg>
  );
}

export function IconMagnet(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="m6 15-2-2 8-8 2 2" />
      <path d="m13 6 2 2" />
      <path d="M8 19a5 5 0 0 0 7.07 0l1.41-1.41a1 1 0 0 0 0-1.41L9.17 8.7a1 1 0 0 0-1.41 0L6.34 10.1A5 5 0 0 0 8 19Z" />
    </svg>
  );
}

export function IconZoomIn(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
    </svg>
  );
}

export function IconZoomOut(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3M8 11h6" />
    </svg>
  );
}

export function IconType(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M4 7V4h16v3M9 20h6M12 4v16" />
    </svg>
  );
}

export function IconCheck(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function IconMarkIn(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M5 4v16M9 8l8 4-8 4V8Z" />
    </svg>
  );
}

export function IconMarkOut(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M19 4v16M5 8l8 4-8 4V8Z" />
    </svg>
  );
}

export function IconFace(p: IconProps) {
  return (
    <svg {...base(p)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 10h.01M15 10h.01M8.5 15a4 4 0 0 0 7 0" />
    </svg>
  );
}
