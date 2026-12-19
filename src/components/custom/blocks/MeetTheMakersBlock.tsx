"use client";

import React, { useCallback, useId, useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export type MakerAvatarPreset = "maya" | "leo" | "noah" | "amina";

export interface MakerProfile {
  id: string;
  number: string;
  name: string;
  role: string;
  studioLabel?: string;
  avatarPreset?: MakerAvatarPreset;
  avatarUrl?: string;
  backdropGradient?: string;
  bio: string;
  specialties: string[];
  projects?: string[];
  email?: string;
  location?: string;
  tiltDeg?: number;
  dropOffsetPx?: number;
}

export interface MeetTheMakersProps {
  eyebrow?: string;
  title?: string;
  titleAccent?: string;
  description?: string;
  teamBadge?: string;
  footerLeft?: string;
  footerRight?: string;
  members?: MakerProfile[];
  themeColor?: string;
  className?: string;
}

export const DEFAULT_MAKERS: MakerProfile[] = [
  {
    id: "clara-brooks",
    number: "#01",
    name: "Clara Brooks",
    role: "Artistic Director",
    studioLabel: "MAKERS · STUDIO",
    avatarPreset: "maya",
    backdropGradient:
      "linear-gradient(155deg, #f6d5e8 0%, #eabfe0 55%, #deb1d8 100%)",
    bio: "Designing visual worlds with tactile typography, warmth, and lasting clarity.",
    specialties: ["Art Direction", "Brand Systems", "Editorial"],
    projects: ["Identity / North", "Campaign / Vera"],
    email: "clara@studio.dev",
    location: "Austin, US",
    tiltDeg: -3.0,
    dropOffsetPx: 0,
  },
  {
    id: "milo-grant",
    number: "#02",
    name: "Milo Grant",
    role: "Visual Designer",
    studioLabel: "MAKERS · STUDIO",
    avatarPreset: "leo",
    backdropGradient:
      "linear-gradient(155deg, #ede9f5 0%, #ded7ec 55%, #d1c8e4 100%)",
    bio: "Shaping everyday interactions to feel much more fluid.",
    specialties: ["Choreography", "3D Motion", "Prototyping"],
    projects: ["Motion / Pulse", "Launch / Wave"],
    email: "milo@studio.dev",
    location: "Zurich, CH",
    tiltDeg: 2.0,
    dropOffsetPx: 22,
  },
  {
    id: "owen-marshall",
    number: "#03",
    name: "Owen Marshall",
    role: "Systems Designer",
    studioLabel: "MAKERS · STUDIO",
    avatarPreset: "noah",
    backdropGradient:
      "linear-gradient(155deg, #f1d299 0%, #e7bd72 55%, #dca956 100%)",
    bio: "Building clean, thoughtful digital products with steady attention to detail.",
    specialties: ["Design Systems", "Product UX", "Interaction"],
    projects: ["Product / Crest", "System / Grid"],
    email: "owen@studio.dev",
    location: "Portland, US",
    tiltDeg: -1.8,
    dropOffsetPx: 8,
  },
  {
    id: "zara-hassan",
    number: "#04",
    name: "Zara Hassan",
    role: "Print Designer",
    studioLabel: "MAKERS · STUDIO",
    avatarPreset: "amina",
    backdropGradient:
      "linear-gradient(155deg, #ede9f3 0%, #dfd9eb 55%, #d2cae2 100%)",
    bio: "Crafting tactile stories with warmth and real precision.",
    specialties: ["Identity", "Illustration", "Packaging"],
    projects: ["Brand / Solstice", "Editorial / Folio"],
    email: "zara@studio.dev",
    location: "Stockholm, SE",
    tiltDeg: 2.4,
    dropOffsetPx: 16,
  },
];

function MakerPortraitIllustration({
  preset,
}: {
  preset: MakerAvatarPreset;
}) {
  const uid = useId().replace(/:/g, "");

  if (preset === "maya") {
    return (
      <svg
        viewBox="0 0 240 240"
        className="h-full w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${uid}-skin`} cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fde0c8" />
            <stop offset="65%" stopColor="#efc09b" />
            <stop offset="100%" stopColor="#d99f77" />
          </radialGradient>
          <linearGradient id={`${uid}-hair`} x1="0%" y1="0%" x2="10%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="48%" stopColor="#7e22ce" />
            <stop offset="80%" stopColor="#db2777" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
          <linearGradient id={`${uid}-hoodie`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d946ef" />
            <stop offset="55%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#7e22ce" />
          </linearGradient>
        </defs>
        {/* Back hair */}
        <path
          d="M68 102 C62 152, 66 196, 84 202 L156 202 C174 196, 178 152, 172 102 C166 56, 74 56, 68 102 Z"
          fill={`url(#${uid}-hair)`}
        />
        {/* Shoulders / hoodie */}
        <path
          d="M44 240 C48 192, 82 178, 120 178 C158 178, 192 192, 196 240 Z"
          fill={`url(#${uid}-hoodie)`}
        />
        {/* Hoodie collar */}
        <path
          d="M84 180 C95 198, 145 198, 156 180 C145 170, 95 170, 84 180 Z"
          fill="#9333ea"
          opacity="0.7"
        />
        {/* Neck */}
        <path
          d="M104 142 L104 182 C104 190, 136 190, 136 182 L136 142 Z"
          fill={`url(#${uid}-skin)`}
        />
        {/* Head */}
        <rect
          x="93"
          y="74"
          width="54"
          height="78"
          rx="27"
          fill={`url(#${uid}-skin)`}
        />
        {/* Front hair sweeps */}
        <path
          d="M120 44 C82 44, 72 88, 86 130 C92 106, 98 84, 120 78 C142 84, 148 106, 154 130 C168 88, 158 44, 120 44 Z"
          fill={`url(#${uid}-hair)`}
        />
        {/* Hairband / tie */}
        <ellipse cx="120" cy="56" rx="14" ry="7" fill="#f3e8ff" opacity="0.9" />
        {/* Eyes & brows */}
        <circle cx="111" cy="106" r="3.2" fill="#1f1b24" />
        <circle cx="129" cy="106" r="3.2" fill="#1f1b24" />
        <path
          d="M106 96 Q111 94 115 96"
          stroke="#4c1d95"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M125 96 Q129 94 134 96"
          stroke="#4c1d95"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        {/* Nose */}
        <path
          d="M120 108 L120 118 Q120 121 123 121"
          stroke="#c8865f"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Hoodie strings */}
        <path
          d="M108 190 L106 226 M132 190 L134 226"
          stroke="#f5d0fe"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
    );
  }

  if (preset === "leo") {
    return (
      <svg
        viewBox="0 0 240 240"
        className="h-full w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${uid}-skin`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#f8c8a8" />
            <stop offset="65%" stopColor="#e69e74" />
            <stop offset="100%" stopColor="#cb7c54" />
          </radialGradient>
          <linearGradient id={`${uid}-shirt`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#86756d" />
            <stop offset="100%" stopColor="#5b4d47" />
          </linearGradient>
        </defs>
        {/* Shoulders */}
        <path
          d="M42 240 C50 198, 84 186, 120 186 C156 186, 190 198, 198 240 Z"
          fill={`url(#${uid}-shirt)`}
        />
        {/* Neck */}
        <path
          d="M99 144 L99 194 C99 204, 141 204, 141 194 L141 144 Z"
          fill={`url(#${uid}-skin)`}
        />
        {/* Ears */}
        <circle cx="88" cy="126" r="7" fill="#df966d" />
        <circle cx="152" cy="126" r="7" fill="#df966d" />
        {/* Head */}
        <rect
          x="89"
          y="80"
          width="62"
          height="84"
          rx="30"
          fill={`url(#${uid}-skin)`}
        />
        {/* Swooping dark hair */}
        <path
          d="M87 104 C85 74, 108 62, 134 66 C156 69, 174 82, 174 96 C174 104, 152 104, 134 100 C116 96, 98 96, 87 104 Z"
          fill="#1e1b20"
        />
        {/* Eyes */}
        <circle cx="110" cy="118" r="3" fill="#18181b" />
        <circle cx="131" cy="118" r="3" fill="#18181b" />
        {/* Nose */}
        <path
          d="M120 119 L120 131 Q120 134 123 134"
          stroke="#b86b46"
          strokeWidth="2.3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  if (preset === "noah") {
    return (
      <svg
        viewBox="0 0 240 240"
        className="h-full w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${uid}-skin`} cx="40%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#b88463" />
            <stop offset="65%" stopColor="#8d5d41" />
            <stop offset="100%" stopColor="#6c432c" />
          </radialGradient>
          <linearGradient id={`${uid}-shirt`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>
        {/* Shoulders */}
        <path
          d="M42 240 C50 198, 84 186, 120 186 C156 186, 190 198, 198 240 Z"
          fill={`url(#${uid}-shirt)`}
        />
        {/* Collar */}
        <path
          d="M96 188 Q120 202 144 188"
          stroke="#334155"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        {/* Neck */}
        <path
          d="M101 144 L101 190 C101 198, 139 198, 139 190 L139 144 Z"
          fill={`url(#${uid}-skin)`}
        />
        {/* Ears */}
        <circle cx="91" cy="116" r="6.5" fill="#7d5036" />
        <circle cx="149" cy="116" r="6.5" fill="#7d5036" />
        {/* Head */}
        <rect
          x="93"
          y="78"
          width="54"
          height="82"
          rx="27"
          fill={`url(#${uid}-skin)`}
        />
        {/* Curly hair */}
        <g fill="#232127">
          <circle cx="102" cy="74" r="14" />
          <circle cx="120" cy="68" r="16" />
          <circle cx="138" cy="74" r="14" />
          <circle cx="94" cy="86" r="10" />
          <circle cx="146" cy="86" r="10" />
        </g>
        {/* Eyes */}
        <circle cx="111" cy="110" r="3" fill="#18181b" />
        <circle cx="129" cy="110" r="3" fill="#18181b" />
        {/* Nose */}
        <path
          d="M120 112 L120 123 Q120 126 123 126"
          stroke="#593522"
          strokeWidth="2.3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 240"
      className="h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${uid}-skin`} cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f5be9b" />
          <stop offset="65%" stopColor="#df966d" />
          <stop offset="100%" stopColor="#c47750" />
        </radialGradient>
        <linearGradient id={`${uid}-top`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b5838d" />
          <stop offset="100%" stopColor="#8f626d" />
        </linearGradient>
      </defs>
      {/* Back hair */}
      <path
        d="M84 104 C76 146, 68 184, 72 198 L168 198 C172 184, 164 146, 156 104 C150 74, 90 74, 84 104 Z"
        fill="#1e1b20"
      />
      {/* Shoulders */}
      <path
        d="M38 240 C48 196, 84 184, 120 184 C156 184, 192 196, 202 240 Z"
        fill={`url(#${uid}-top)`}
      />
      {/* Neck */}
      <path
        d="M100 144 L100 190 C100 198, 140 198, 140 190 L140 144 Z"
        fill={`url(#${uid}-skin)`}
      />
      {/* Hoop earrings */}
      <circle
        cx="87"
        cy="132"
        r="6.5"
        fill="none"
        stroke="#f4d5b6"
        strokeWidth="2.2"
      />
      <circle
        cx="153"
        cy="132"
        r="6.5"
        fill="none"
        stroke="#f4d5b6"
        strokeWidth="2.2"
      />
      {/* Head */}
      <rect
        x="91"
        y="84"
        width="58"
        height="78"
        rx="28"
        fill={`url(#${uid}-skin)`}
      />
      {/* Bangs */}
      <path
        d="M91 104 C92 78, 148 78, 149 104 L128 104 L124 95 L120 104 Z"
        fill="#1e1b20"
      />
      {/* Eyes */}
      <circle cx="110" cy="116" r="3" fill="#18181b" />
      <circle cx="130" cy="116" r="3" fill="#18181b" />
      {/* Nose */}
      <path
        d="M120 118 L120 129 Q120 132 123 132"
        stroke="#b56844"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function MiniQrCode() {
  return (
    <svg
      viewBox="0 0 29 29"
      className="size-7 text-neutral-900 dark:text-neutral-100"
      aria-hidden="true"
    >
      {/* Top-left finder */}
      <rect x="1" y="1" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3" y="3" width="3" height="3" fill="currentColor" />
      {/* Top-right finder */}
      <rect x="21" y="1" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="23" y="3" width="3" height="3" fill="currentColor" />
      {/* Bottom-left finder */}
      <rect x="1" y="21" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3" y="23" width="3" height="3" fill="currentColor" />
      {/* Data modules */}
      <path
        d="M11 2h2v2h-2zm4 0h2v4h-2zm-4 4h2v2h-2zm4 2h4v2h-4zM2 11h4v2H2zm6 0h2v2H8zm4 0h4v2h-4zm6 0h2v4h-2zm4 0h4v2h-4zM4 15h4v2H4zm6 0h2v4h-2zm4 0h2v2h-2zm4 2h2v2h-2zm4 0h4v2h-4zM11 21h2v4h-2zm4-2h2v2h-2zm2 4h2v4h-2zm4-2h4v2h-4zm-8 4h2v2h-2zm6 0h2v2h-2zm4 0h2v2h-2z"
        fill="currentColor"
      />
    </svg>
  );
}

function HolographicShimmer({
  x,
  y,
  active,
  variant = "back",
}: {
  x: number;
  y: number;
  active: boolean;
  variant?: "front" | "back";
}) {
  const angle = 128 + (x - 50) * 0.65;
  const shiftX = (x - 50) * 0.4;
  const shiftY = (y - 50) * 0.4;

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300",
        variant === "back" ? "z-0" : "z-10",
      )}
      style={{ opacity: active ? (variant === "back" ? 1 : 0.45) : 0 }}
      aria-hidden="true"
    >
      {/* Light-mode luminous pastel iridescent mesh */}
      <div
        className="absolute inset-0 transition-transform duration-200 ease-out dark:hidden"
        style={{
          transform: `translate3d(${shiftX * 0.25}%, ${shiftY * 0.25}%, 0) scale(1.12)`,
          backgroundImage: [
            `radial-gradient(circle at ${Math.max(10, x - 20)}% ${Math.max(10, y - 20)}%, rgba(249, 168, 212, 0.72) 0%, transparent 52%)`,
            `radial-gradient(circle at ${Math.min(90, x + 28)}% ${Math.max(12, y - 10)}%, rgba(125, 211, 252, 0.72) 0%, transparent 54%)`,
            `radial-gradient(circle at ${Math.max(15, x - 10)}% ${Math.min(90, y + 30)}%, rgba(167, 243, 208, 0.68) 0%, transparent 52%)`,
            `radial-gradient(circle at ${Math.min(92, x + 24)}% ${Math.min(92, y + 26)}%, rgba(216, 180, 254, 0.72) 0%, transparent 54%)`,
            `linear-gradient(${angle}deg, rgba(251, 207, 232, 0.55) 0%, rgba(221, 214, 254, 0.5) 30%, rgba(186, 230, 253, 0.55) 58%, rgba(254, 240, 138, 0.45) 82%, rgba(233, 213, 255, 0.55) 100%)`,
          ].join(", "),
        }}
      />
      {/* Dark-mode deep jewel iridescent mesh (keeps text crisp and high-contrast) */}
      <div
        className="absolute inset-0 hidden transition-transform duration-200 ease-out dark:block"
        style={{
          transform: `translate3d(${shiftX * 0.25}%, ${shiftY * 0.25}%, 0) scale(1.12)`,
          backgroundImage: [
            `radial-gradient(circle at ${Math.max(10, x - 20)}% ${Math.max(10, y - 20)}%, rgba(236, 72, 153, 0.28) 0%, transparent 55%)`,
            `radial-gradient(circle at ${Math.min(90, x + 28)}% ${Math.max(12, y - 10)}%, rgba(56, 189, 248, 0.28) 0%, transparent 56%)`,
            `radial-gradient(circle at ${Math.max(15, x - 10)}% ${Math.min(90, y + 30)}%, rgba(52, 211, 153, 0.22) 0%, transparent 54%)`,
            `radial-gradient(circle at ${Math.min(92, x + 24)}% ${Math.min(92, y + 26)}%, rgba(168, 85, 247, 0.30) 0%, transparent 56%)`,
            `linear-gradient(${angle}deg, rgba(236, 72, 153, 0.16) 0%, rgba(139, 92, 246, 0.18) 34%, rgba(56, 189, 248, 0.18) 64%, rgba(16, 185, 129, 0.14) 100%)`,
          ].join(", "),
        }}
      />
      {/* Subtle diagonal specular light ribbon */}
      <div
        className="absolute inset-0 dark:opacity-25"
        style={{
          background: `linear-gradient(${angle}deg, transparent 28%, rgba(255, 255, 255, 0.42) ${Math.max(35, Math.min(65, x))}%, transparent 74%)`,
        }}
      />
    </div>
  );
}

function HangingMakerCard({
  member,
  index,
  accentColor,
  breezeOffset,
}: {
  member: MakerProfile;
  index: number;
  accentColor: string;
  breezeOffset: number;
}) {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [shimmerPos, setShimmerPos] = useState({ x: 50, y: 50, active: false });

  const isFlipped = hovered ? !pinned : pinned;
  const restingTilt = member.tiltDeg ?? (index % 2 === 0 ? -2.4 : 2.4);
  const dropOffset = member.dropOffsetPx ?? (index % 2 === 0 ? 0 : 24);

  const tiltX = hovered ? ((shimmerPos.y - 50) / 50) * -8 : 0;
  const tiltY = hovered ? ((shimmerPos.x - 50) / 50) * 10 : 0;
  const cursorSway = hovered ? ((shimmerPos.x - 50) / 50) * 4.5 : 0;
  const pendulumAngle = restingTilt + breezeOffset + cursorSway;

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== "touch") {
        setHovered(true);
      }
    },
    [],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setShimmerPos({ x, y, active: true });
    },
    [],
  );

  const handlePointerLeave = useCallback(() => {
    setHovered(false);
    setShimmerPos((prev) => ({ ...prev, active: false }));
  }, []);

  const toggleFlip = useCallback(() => {
    setPinned((prev) => !prev);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    },
    [toggleFlip],
  );

  const swayDuration = 5.0 + (index % 4) * 0.65;
  const swayDelay = -(index * 1.3);

  return (
    <div
      className="relative flex w-full flex-col items-center"
      style={{
        transformOrigin: "top center",
        animation: `maker-breeze ${swayDuration}s ease-in-out ${swayDelay}s infinite`,
      }}
    >
      {/* Mobile (<sm) individual hanging wire per card */}
      <svg
        viewBox="0 0 220 26"
        preserveAspectRatio="none"
        className="pointer-events-none -mb-2.5 h-5 w-48 sm:hidden"
        aria-hidden="true"
      >
        <path
          d="M 16 6 Q 110 22 204 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-neutral-300 dark:text-neutral-700"
        />
        <circle
          cx="16"
          cy="6"
          r="2.5"
          className="fill-neutral-400 dark:fill-neutral-600"
        />
        <circle
          cx="204"
          cy="6"
          r="2.5"
          className="fill-neutral-400 dark:fill-neutral-600"
        />
      </svg>

      {/* Pendulum assembly (string + card) pivoting from the wire dot */}
      <div
        className="flex w-full flex-col items-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transformOrigin: "top center",
          transform: `rotate(${pendulumAngle}deg)`,
        }}
      >
        {/* Vertical hanging string connecting wire dot to card clip */}
        <div
          className="relative flex flex-col items-center"
          style={{ height: `${24 + dropOffset}px` }}
          aria-hidden="true"
        >
          <span className="size-1.5 -translate-y-0.5 rounded-full bg-neutral-300 dark:bg-neutral-600" />
          <span className="w-px flex-1 bg-neutral-300/90 dark:bg-neutral-700" />
        </div>

        {/* Interactive hanging card wrapper */}
        <div
          role="button"
          tabIndex={0}
          aria-pressed={isFlipped}
          aria-label={`${member.name}, ${member.role}. Hover or tap to ${isFlipped ? "flip back" : "view profile"}`}
          onClick={toggleFlip}
          onKeyDown={handleKeyDown}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            transform: `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          }}
          className={cn(
            "group relative w-full max-w-[205px] cursor-pointer select-none outline-none",
            "transition-transform duration-300 ease-out",
            "focus-visible:ring-2 focus-visible:ring-neutral-900/40 focus-visible:ring-offset-4 dark:focus-visible:ring-neutral-100/40 rounded-[16px]",
          )}
        >
        {/* Top punch-hole clip tab */}
        <div
          className="pointer-events-none absolute -top-2 left-1/2 z-20 flex h-2 w-4 -translate-x-1/2 items-center justify-center rounded-t-sm border border-b-0 border-neutral-200/90 bg-neutral-200/80 dark:border-neutral-700 dark:bg-neutral-800"
          aria-hidden="true"
        >
          <span className="size-1 rounded-full bg-white dark:bg-neutral-950" />
        </div>

        {/* 3D Flip Container */}
        <div
          className="relative w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transformStyle: "preserve-3d",
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* FRONT FACE */}
          <div
            className={cn(
              "relative overflow-hidden rounded-[16px] border border-neutral-200/75 bg-[#fafafa] p-2.5 pt-3 shadow-none",
              "dark:border-neutral-800 dark:bg-neutral-900",
            )}
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Hover Holographic Shimmer */}
            <HolographicShimmer
              x={shimmerPos.x}
              y={shimmerPos.y}
              active={shimmerPos.active}
              variant="front"
            />

            {/* Top card metadata */}
            <div className="mb-1.5 flex items-center justify-between text-[7.5px] font-semibold tracking-[0.15em] uppercase text-neutral-400 dark:text-neutral-500">
              <span>{member.studioLabel ?? "MAKERS · STUDIO"}</span>
              <span className="tabular-nums">{member.number}</span>
            </div>

            {/* Portrait frame */}
            <div
              className="relative aspect-[6/5] w-full overflow-hidden rounded-[10px] dark:ring-1 dark:ring-white/10"
              style={{
                background:
                  member.backdropGradient ??
                  "linear-gradient(155deg, #ede9f5 0%, #dcd4ec 100%)",
              }}
            >
              {member.avatarUrl ? (
                <img
                  src={member.avatarUrl}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  <MakerPortraitIllustration
                    preset={member.avatarPreset ?? "maya"}
                  />
                </div>
              )}
            </div>

            {/* Name & Role */}
            <div className="mt-2">
              <h3 className="text-[14px] font-medium tracking-[-0.02em] text-neutral-900 dark:text-neutral-100">
                {member.name}
              </h3>
              <p className="text-[10px] text-neutral-500 dark:text-neutral-400">
                {member.role}
              </p>
            </div>

            {/* Footer */}
            <div className="mt-2 flex items-center justify-between border-t border-neutral-100 pt-1.5 dark:border-neutral-800/80">
              <span className="text-[7.5px] font-semibold tracking-[0.14em] uppercase text-neutral-500 transition-colors group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-neutral-100">
                OPEN PROFILE
              </span>
              <span
                className="flex size-5 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 group-hover:rotate-12"
                style={{
                  backgroundColor: accentColor,
                  color: accentColor.startsWith("var(")
                    ? "var(--primary-foreground, #ffffff)"
                    : "#ffffff",
                }}
              >
                <ArrowUpRight className="size-2.5" />
              </span>
            </div>
          </div>

          {/* BACK FACE */}
          <div
            className={cn(
              "absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[16px] border border-neutral-200/75 bg-[#fafafa] p-2.5 pt-3 shadow-none",
              "dark:border-neutral-800 dark:bg-neutral-900",
            )}
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            {/* Hover Holographic Shimmer */}
            <HolographicShimmer
              x={shimmerPos.x}
              y={shimmerPos.y}
              active={shimmerPos.active || isFlipped}
              variant="back"
            />

            <div className="relative z-10">
              {/* Top row */}
              <div className="mb-1.5 flex items-center justify-between text-[7.5px] font-semibold tracking-[0.15em] uppercase text-neutral-400 dark:text-neutral-500">
                <span>MEMBER | {member.number.replace("#", "")}</span>
                <RotateCcw className="size-2.5 text-neutral-400 transition-transform duration-300 group-hover:-rotate-45 dark:text-neutral-500" />
              </div>

              {/* Mini Avatar + Name/Role */}
              <div className="flex items-center gap-2">
                <div
                  className="size-7 shrink-0 overflow-hidden rounded-full border border-white/80 dark:border-neutral-700"
                  style={{
                    background:
                      member.backdropGradient ??
                      "linear-gradient(155deg, #ede9f5 0%, #dcd4ec 100%)",
                  }}
                >
                  {member.avatarUrl ? (
                    <img
                      src={member.avatarUrl}
                      alt={member.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <MakerPortraitIllustration
                      preset={member.avatarPreset ?? "maya"}
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-[11.5px] font-semibold tracking-[-0.015em] text-neutral-900 dark:text-neutral-100">
                    {member.name}
                  </h3>
                  <p className="truncate text-[9px] text-neutral-500 dark:text-neutral-400">
                    {member.role}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="mt-1.5 flex items-center gap-1 text-[8.5px] text-neutral-400 dark:text-neutral-500">
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: accentColor }}
                />
                <span>{member.location ?? "Remote · Studio"}</span>
              </div>

              {/* Bio */}
              <p className="mt-1 line-clamp-2 text-[9.5px] leading-[1.3] text-neutral-600 dark:text-neutral-300">
                {member.bio}
              </p>

              {/* Selected Projects */}
              <div className="mt-1.5">
                <div className="text-[7px] font-semibold tracking-[0.15em] uppercase text-neutral-400 dark:text-neutral-500">
                  FEATURED PROJECTS
                </div>
                <div className="mt-0.5 divide-y divide-neutral-200/70 dark:divide-neutral-800">
                  {(member.projects ?? member.specialties.slice(0, 2)).map(
                    (proj) => (
                      <div
                        key={proj}
                        className="py-0.5 text-[9px] font-medium text-neutral-800 dark:text-neutral-200"
                      >
                        {proj}
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Contact & QR */}
            <div className="relative z-10 mt-1.5 flex items-end justify-between border-t border-neutral-200/70 pt-1.5 dark:border-neutral-800">
              <div className="min-w-0 pr-1.5">
                <div className="text-[6.5px] font-semibold tracking-[0.14em] uppercase text-neutral-400 dark:text-neutral-500">
                  LET&apos;S CHAT AT
                </div>
                <div className="mt-0.5 truncate text-[8.5px] font-medium text-neutral-700 dark:text-neutral-300">
                  {member.email ?? `${member.id.split("-")[0]}@studio.dev`}
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-center">
                <MiniQrCode />
                <span className="mt-0.5 text-[5.5px] font-semibold tracking-[0.14em] uppercase text-neutral-400 dark:text-neutral-500">
                  SCAN QR
                </span>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

export function MeetTheMakers({
  eyebrow = "OUR CREW · THE BUILDERS",
  title = "Know the makers",
  titleAccent = "shaping the art.",
  description = "Distinct minds, shared curiosity. A tight crew crafting timeless objects together.",
  teamBadge,
  footerLeft = "THE MAKERS SHAPE THE ART.",
  footerRight = "MOVE TO SHIMMER · TAP OR HOVER TO FLIP",
  members = DEFAULT_MAKERS,
  themeColor,
  className,
}: MeetTheMakersProps) {
  const accentColor = themeColor || "var(--primary, #a29bd8)";
  const resolvedBadge =
    teamBadge ??
    `${String(members.length).padStart(2, "0")} MAKERS, ONE CREW`;
  const [cursorNormX, setCursorNormX] = useState<number | null>(null);

  const handleSectionPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch") return;
      const rect = e.currentTarget.getBoundingClientRect();
      setCursorNormX((e.clientX - rect.left) / rect.width);
    },
    [],
  );

  const handleSectionPointerLeave = useCallback(() => {
    setCursorNormX(null);
  }, []);

  return (
    <section
      onPointerMove={handleSectionPointerMove}
      onPointerLeave={handleSectionPointerLeave}
      className={cn(
        "relative w-full overflow-hidden rounded-[24px] bg-white px-5 py-8 text-neutral-950 sm:px-8 md:px-10 md:py-10 dark:bg-neutral-950 dark:text-neutral-50",
        className,
      )}
    >
      <style>{`
        @keyframes maker-breeze {
          0%, 100% { transform: rotate(-1.6deg); }
          50% { transform: rotate(1.6deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="maker-breeze"] {
            animation: none !important;
          }
        }
      `}</style>
      <div className="mx-auto max-w-5xl">
        {/* Top Editorial Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-[9.5px] font-semibold tracking-[0.2em] uppercase text-neutral-400 dark:text-neutral-500">
              <span
                className="size-1.5 rounded-full"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              />
              <span>{eyebrow}</span>
            </div>

            <h2 className="mt-3 text-[clamp(1.65rem,3.4vw,2.55rem)] leading-[1.05] font-medium tracking-[-0.035em] text-neutral-950 dark:text-neutral-50">
              <span className="block">{title}</span>
              <span
                className="block"
                style={{ color: accentColor }}
              >
                {titleAccent}
              </span>
            </h2>
          </div>

          <div className="max-w-[245px] md:pb-0.5">
            <p className="text-[11.5px] leading-[1.55] text-neutral-500 dark:text-neutral-400">
              {description}
            </p>
            <div className="mt-2.5 flex items-center gap-2 text-[8.5px] font-semibold tracking-[0.18em] uppercase text-neutral-400 dark:text-neutral-500">
              <span
                className="size-1.5 rounded-full"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              />
              <span>{resolvedBadge}</span>
            </div>
          </div>
        </div>

        {/* Hanging Wire & Cards Area */}
        <div className="relative mt-8 md:mt-10">
          {/* Catenary Wire (desktop 4-column layout) */}
          <svg
            viewBox="0 0 1000 44"
            preserveAspectRatio="none"
            className="pointer-events-none hidden h-8 w-full lg:block"
            aria-hidden="true"
          >
            <path
              d="M 80 12 Q 500 26 920 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-neutral-300 dark:text-neutral-700"
            />
            <circle
              cx="80"
              cy="12"
              r="3"
              className="fill-neutral-400 dark:fill-neutral-600"
            />
            <circle
              cx="920"
              cy="12"
              r="3"
              className="fill-neutral-400 dark:fill-neutral-600"
            />
          </svg>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 place-items-center gap-6 sm:grid-cols-2 sm:gap-y-0 lg:-mt-5 lg:grid-cols-4 lg:items-start lg:gap-4">
            {members.map((member, index) => {
              const cardCenter = (index + 0.5) / Math.max(1, members.length);
              const breezeOffset =
                cursorNormX === null
                  ? 0
                  : (cardCenter - cursorNormX) *
                    Math.max(0, 1 - Math.abs(cardCenter - cursorNormX) * 2.2) *
                    10;
              return (
                <React.Fragment key={member.id}>
                  {/* Tablet / md (2-column): one hanging wire per pair of cards */}
                  {index % 2 === 0 && (
                    <svg
                      viewBox="0 0 600 36"
                      preserveAspectRatio="none"
                      className={cn(
                        "pointer-events-none -mb-[17px] hidden h-7 w-full sm:col-span-2 sm:block lg:hidden",
                        index > 0 && "sm:mt-8",
                      )}
                      aria-hidden="true"
                    >
                      <path
                        d="M 55 9 Q 300 24 545 9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="text-neutral-300 dark:text-neutral-700"
                      />
                      <circle
                        cx="55"
                        cy="9"
                        r="3"
                        className="fill-neutral-400 dark:fill-neutral-600"
                      />
                      <circle
                        cx="545"
                        cy="9"
                        r="3"
                        className="fill-neutral-400 dark:fill-neutral-600"
                      />
                    </svg>
                  )}
                  <HangingMakerCard
                    member={member}
                    index={index}
                    accentColor={accentColor}
                    breezeOffset={breezeOffset}
                  />
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Bottom Caption Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 text-[8.5px] font-medium tracking-[0.18em] uppercase text-neutral-400 sm:flex-row sm:items-center dark:text-neutral-500">
          <span>{footerLeft}</span>
          <span>{footerRight}</span>
        </div>
      </div>
    </section>
  );
}
