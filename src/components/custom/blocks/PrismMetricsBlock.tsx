"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type PrismMetricCardKind =
  | "conversion"
  | "success-rate"
  | "b2-score"
  | "measure"
  | "growth-insights"
  | "operation-performance";

export interface PrismMetricCardData {
  id: string;
  kind: PrismMetricCardKind;
  title: string;
  period: string;
  value: string;
  subValue?: string;
  eyebrow?: string;
  badge?: string;
  caption: string;
  hasArrow?: boolean;
}

export interface PrismMetricsProps {
  cards?: PrismMetricCardData[];
  autoPlay?: boolean;
  speed?: number;
  themeColor?: string;
  className?: string;
}

export const DEFAULT_PRISM_METRICS: PrismMetricCardData[] = [
  {
    id: "conversion",
    kind: "conversion",
    title: "Conversion",
    period: "Weekly",
    eyebrow: "Conversion Rate",
    value: "250%",
    hasArrow: true,
    caption: "Conversions set to rise this month.",
  },
  {
    id: "success-rate",
    kind: "success-rate",
    title: "Success Rate",
    period: "Daily",
    value: "82%",
    subValue: "Average weekly",
    caption: "Weekly growth report updated remarks: Stable and healthy.",
  },
  {
    id: "b2-score",
    kind: "b2-score",
    title: "B2.Score",
    period: "Weekly",
    value: "853",
    subValue: "Score: Great 225+3",
    caption: "Expect your revenue to rise and shine before this month closes.",
  },
  {
    id: "measure",
    kind: "measure",
    title: "Measure",
    period: "Weekly",
    value: "93",
    subValue: "out of 100",
    badge: "Withings +",
    caption:
      "Amazing! Your system growth rate improvement score has increased by 5 points",
  },
  {
    id: "growth-insights",
    kind: "growth-insights",
    title: "Growth Insights",
    period: "Weekly",
    eyebrow: "Revenue Growth",
    value: "75%",
    hasArrow: true,
    caption: "Expect your revenue to rise and shine before this month closes.",
  },
  {
    id: "operation-performance",
    kind: "operation-performance",
    title: "Operation Performance",
    period: "Create +",
    value: "25",
    hasArrow: true,
    caption: "Protect the next 25 minutes of your highest value task.",
  },
];

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  align: CanvasTextAlign = "center",
) {
  ctx.textAlign = align;
  const words = text.split(" ");
  let line = "";
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, curY);
}

function renderCardToCanvas(
  card: PrismMetricCardData,
  darkMode: boolean,
): HTMLCanvasElement {
  const W = 520;
  const H = 660;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const fontSans =
    '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif';

  // Clip to borderless shadowless rounded rectangle
  ctx.clearRect(0, 0, W, H);
  drawRoundedRectPath(ctx, 0, 0, W, H, 44);
  ctx.clip();

  // Base white (or dark) card surface
  ctx.fillStyle = darkMode ? "#171923" : "#ffffff";
  ctx.fillRect(0, 0, W, H);

  const hasColoredHeader =
    card.kind === "conversion" ||
    card.kind === "growth-insights" ||
    card.kind === "operation-performance";

  const hasColoredFooter =
    card.kind === "growth-insights" ||
    card.kind === "operation-performance" ||
    card.kind === "success-rate";

  // Full-bleed card gradients matching the reference screenshots
  if (card.kind === "conversion") {
    const lin = ctx.createLinearGradient(0, 0, 0, H * 0.68);
    lin.addColorStop(0, "#a855f7");
    lin.addColorStop(0.45, "#e879f9");
    lin.addColorStop(0.76, "#fbcfe8");
    lin.addColorStop(1, darkMode ? "#171923" : "#ffffff");
    ctx.fillStyle = lin;
    ctx.fillRect(0, 0, W, H);
  } else if (card.kind === "success-rate") {
    ctx.fillStyle = "#fce2d2";
    ctx.fillRect(0, 0, W, H);
    const grad = ctx.createRadialGradient(
      W * 0.52,
      H * 0.5,
      16,
      W * 0.52,
      H * 0.5,
      W * 0.62,
    );
    grad.addColorStop(0, "#1487a6");
    grad.addColorStop(0.38, "#4ec4ab");
    grad.addColorStop(0.72, "#a9e5b6");
    grad.addColorStop(1, "rgba(252,226,210,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  } else if (card.kind === "growth-insights") {
    const bgLin = ctx.createLinearGradient(0, 0, W, H);
    bgLin.addColorStop(0, "#f3d4fc");
    bgLin.addColorStop(0.5, "#c4b5fd");
    bgLin.addColorStop(1, "#e9d5ff");
    ctx.fillStyle = bgLin;
    ctx.fillRect(0, 0, W, H);
    const grad = ctx.createRadialGradient(
      W * 0.48,
      H * 0.52,
      20,
      W * 0.48,
      H * 0.52,
      W * 0.62,
    );
    grad.addColorStop(0, "#1d4ed8");
    grad.addColorStop(0.45, "#3b82f6");
    grad.addColorStop(0.78, "rgba(139,92,246,0.72)");
    grad.addColorStop(1, "rgba(233,213,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  } else if (card.kind === "operation-performance") {
    const lin = ctx.createLinearGradient(0, 0, 0, H);
    lin.addColorStop(0, "#3b82f6");
    lin.addColorStop(0.35, "#2563eb");
    lin.addColorStop(0.68, "#93a5fd");
    lin.addColorStop(1, "#e0e7ff");
    ctx.fillStyle = lin;
    ctx.fillRect(0, 0, W, H);
  }

  // Header: title + pill
  ctx.fillStyle = hasColoredHeader
    ? "#ffffff"
    : darkMode
      ? "#f4f4f5"
      : "#18181b";
  ctx.font = `500 22px ${fontSans}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(card.title, 34, 46);

  const pillText = card.period.includes("+")
    ? card.period
    : `${card.period} ⌄`;
  ctx.font = `500 18px ${fontSans}`;
  const pillW = ctx.measureText(pillText).width + 34;
  drawRoundedRectPath(ctx, W - 34 - pillW, 27, pillW, 38, 19);
  ctx.fillStyle = hasColoredHeader
    ? "rgba(255,255,255,0.22)"
    : darkMode
      ? "rgba(39,39,42,0.9)"
      : "rgba(255,255,255,0.92)";
  ctx.fill();
  ctx.fillStyle = hasColoredHeader
    ? "#ffffff"
    : darkMode
      ? "#e4e4e7"
      : "#3f3f46";
  ctx.textAlign = "center";
  ctx.fillText(pillText, W - 34 - pillW / 2, 46);

  // Center visual per card
  if (card.kind === "conversion") {
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.font = `500 16px ${fontSans}`;
    ctx.textAlign = "center";
    ctx.fillText(card.eyebrow ?? "Conversion Rate", W / 2, 165);

    ctx.fillStyle = "#ffffff";
    ctx.font = `500 66px ${fontSans}`;
    ctx.fillText(`${card.value}↗`, W / 2, 224);

    // Smooth wave curve + peak orb
    ctx.beginPath();
    ctx.moveTo(42, 370);
    ctx.bezierCurveTo(130, 370, 175, 355, 222, 304);
    ctx.bezierCurveTo(255, 268, 282, 268, 316, 306);
    ctx.bezierCurveTo(360, 356, 405, 370, 478, 370);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.stroke();

    const orbG = ctx.createRadialGradient(264, 274, 2, 268, 278, 14);
    orbG.addColorStop(0, "#ffffff");
    orbG.addColorStop(0.65, "#f3e8ff");
    orbG.addColorStop(1, "#c084fc");
    ctx.beginPath();
    ctx.arc(268, 278, 13, 0, Math.PI * 2);
    ctx.fillStyle = orbG;
    ctx.fill();
  } else if (card.kind === "success-rate") {
    ctx.fillStyle = "#ffffff";
    ctx.font = `500 64px ${fontSans}`;
    ctx.textAlign = "center";
    ctx.fillText(card.value, W / 2 + 40, 215);

    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.font = `500 16px ${fontSans}`;
    ctx.fillText(card.subValue ?? "Average weekly", W / 2 + 40, 256);

    // Area fill
    ctx.beginPath();
    ctx.moveTo(36, 405);
    ctx.lineTo(106, 412);
    ctx.lineTo(150, 428);
    ctx.lineTo(205, 414);
    ctx.lineTo(238, 344);
    ctx.lineTo(276, 336);
    ctx.lineTo(312, 310);
    ctx.lineTo(332, 310);
    ctx.lineTo(332, 460);
    ctx.lineTo(36, 460);
    ctx.closePath();
    const fillG = ctx.createLinearGradient(0, 310, 0, 460);
    fillG.addColorStop(0, "rgba(255,255,255,0.34)");
    fillG.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = fillG;
    ctx.fill();

    // Solid jagged line
    ctx.beginPath();
    ctx.moveTo(36, 405);
    ctx.lineTo(106, 412);
    ctx.lineTo(150, 428);
    ctx.lineTo(205, 414);
    ctx.lineTo(238, 344);
    ctx.lineTo(276, 336);
    ctx.lineTo(312, 310);
    ctx.lineTo(332, 310);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3.5;
    ctx.lineJoin = "round";
    ctx.stroke();

    // Dashed continuation
    ctx.save();
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.moveTo(332, 310);
    ctx.quadraticCurveTo(408, 320, 484, 410);
    ctx.strokeStyle = "rgba(255,255,255,0.6)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();

    // Peak dot
    ctx.beginPath();
    ctx.arc(332, 310, 7, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  } else if (card.kind === "b2-score") {
    const orbG = ctx.createRadialGradient(W / 2, 290, 12, W / 2, 290, 128);
    orbG.addColorStop(0, "#3b82f6");
    orbG.addColorStop(0.38, "#60a5fa");
    orbG.addColorStop(0.72, "#f472b6");
    orbG.addColorStop(0.92, "rgba(251,207,232,0.45)");
    orbG.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = orbG;
    ctx.beginPath();
    ctx.arc(W / 2, 290, 130, 0, Math.PI * 2);
    ctx.fill();

    // Tilted white orbital ring
    ctx.save();
    ctx.translate(W / 2, 290);
    ctx.rotate(-0.34);
    ctx.scale(1, 0.54);
    ctx.beginPath();
    ctx.arc(0, 0, 132, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.88)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#ffffff";
    ctx.font = `500 58px ${fontSans}`;
    ctx.textAlign = "center";
    ctx.fillText(card.value, W / 2, 282);
    ctx.font = `500 15px ${fontSans}`;
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillText(card.subValue ?? "", W / 2, 322);
  } else if (card.kind === "measure") {
    const orbG = ctx.createRadialGradient(W / 2, 275, 14, W / 2, 275, 138);
    orbG.addColorStop(0, "#9333ea");
    orbG.addColorStop(0.45, "#d946ef");
    orbG.addColorStop(0.75, "rgba(249,168,212,0.45)");
    orbG.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = orbG;
    ctx.beginPath();
    ctx.arc(W / 2, 275, 140, 0, Math.PI * 2);
    ctx.fill();

    const rings = [
      { r: 78, count: 18, dot: 3.6, a: 0.85 },
      { r: 94, count: 24, dot: 4.2, a: 0.72 },
      { r: 110, count: 30, dot: 3.8, a: 0.52 },
      { r: 126, count: 34, dot: 3.2, a: 0.34 },
    ];
    rings.forEach((ring, ri) => {
      for (let i = 0; i < ring.count; i++) {
        const ang = (i / ring.count) * Math.PI * 2 + ri * 0.25;
        ctx.beginPath();
        ctx.arc(
          W / 2 + Math.cos(ang) * ring.r,
          275 + Math.sin(ang) * ring.r,
          ring.dot,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = `rgba(255,255,255,${ring.a})`;
        ctx.fill();
      }
    });

    ctx.fillStyle = "#ffffff";
    ctx.font = `500 56px ${fontSans}`;
    ctx.textAlign = "center";
    ctx.fillText(card.value, W / 2, 268);
    ctx.font = `500 15px ${fontSans}`;
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillText(card.subValue ?? "", W / 2, 306);

    if (card.badge) {
      ctx.font = `500 17px ${fontSans}`;
      const bw = ctx.measureText(card.badge).width + 36;
      drawRoundedRectPath(ctx, W / 2 - bw / 2, 434, bw, 34, 17);
      ctx.fillStyle = darkMode ? "#27272a" : "#f4f4f5";
      ctx.fill();
      ctx.fillStyle = darkMode ? "#e4e4e7" : "#3f3f46";
      ctx.fillText(card.badge, W / 2, 451);
    }
  } else if (card.kind === "growth-insights") {
    ctx.fillStyle = "rgba(255,255,255,0.86)";
    ctx.font = `500 16px ${fontSans}`;
    ctx.textAlign = "center";
    ctx.fillText(card.eyebrow ?? "Revenue Growth", W / 2, 165);

    ctx.fillStyle = "#ffffff";
    ctx.font = `500 64px ${fontSans}`;
    ctx.fillText(`${card.value}↗`, W / 2, 224);

    // Peak dot & vertical drop
    ctx.beginPath();
    ctx.arc(W / 2, 268, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(W / 2, 274);
    ctx.lineTo(W / 2, 440);
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Stepped ridge
    ctx.beginPath();
    ctx.moveTo(140, 440);
    ctx.lineTo(140, 342);
    ctx.lineTo(W / 2, 304);
    ctx.lineTo(380, 304);
    ctx.lineTo(380, 440);
    ctx.closePath();
    const gFill = ctx.createLinearGradient(0, 304, 0, 440);
    gFill.addColorStop(0, "rgba(255,255,255,0.28)");
    gFill.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gFill;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(140, 342);
    ctx.lineTo(W / 2, 304);
    ctx.lineTo(380, 304);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.lineJoin = "round";
    ctx.stroke();
  } else if (card.kind === "operation-performance") {
    ctx.fillStyle = "#ffffff";
    ctx.font = `500 72px ${fontSans}`;
    ctx.textAlign = "left";
    ctx.fillText(`${card.value}↗`, 42, 232);

    const ticks = 33;
    const startX = 42;
    const endX = W - 42;
    const midY = 338;
    for (let i = 0; i < ticks; i++) {
      const tx = startX + (i / (ticks - 1)) * (endX - startX);
      const isNeedle = i === 22;
      const isMajor = i % 8 === 0;
      const th = isNeedle ? 82 : isMajor ? 36 : 18;
      ctx.save();
      if (isNeedle) {
        ctx.shadowColor = "rgba(255,255,255,0.95)";
        ctx.shadowBlur = 18;
      }
      ctx.fillStyle = isNeedle
        ? "#ffffff"
        : isMajor
          ? "rgba(255,255,255,0.72)"
          : "rgba(255,255,255,0.38)";
      ctx.fillRect(tx - (isNeedle ? 2.5 : 1), midY - th / 2, isNeedle ? 5 : 2, th);
      ctx.restore();
    }

    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = `500 15px ${fontSans}`;
    ctx.textAlign = "left";
    ctx.fillText("0", startX, 396);
    ctx.textAlign = "center";
    ctx.fillText("50", W / 2, 396);
    ctx.textAlign = "right";
    ctx.fillText("100", endX, 396);
  }

  // Bottom remark / callout card
  if (card.kind === "b2-score" || card.kind === "conversion") {
    drawRoundedRectPath(ctx, 34, 496, W - 68, 86, 22);
    ctx.fillStyle = darkMode ? "rgba(39,39,42,0.85)" : "#f8fafc";
    ctx.fill();

    ctx.fillStyle = darkMode ? "#d4d4d8" : "#52525b";
    ctx.font = `400 18px ${fontSans}`;
    if (card.kind === "conversion") {
      drawWrappedText(ctx, card.caption, 56, 530, W - 180, 24, "left");
      ctx.beginPath();
      ctx.arc(W - 72, 539, 18, 0, Math.PI * 2);
      ctx.fillStyle = darkMode ? "#3f3f46" : "#ffffff";
      ctx.fill();
      ctx.fillStyle = darkMode ? "#f4f4f5" : "#3f3f46";
      ctx.font = `500 22px ${fontSans}`;
      ctx.textAlign = "center";
      ctx.fillText("+", W - 72, 540);
    } else {
      drawWrappedText(ctx, card.caption, W / 2, 530, W - 110, 24, "center");
    }
  } else {
    ctx.fillStyle = hasColoredFooter
      ? "rgba(255,255,255,0.9)"
      : darkMode
        ? "#d4d4d8"
        : "#52525b";
    ctx.font = `400 18px ${fontSans}`;
    drawWrappedText(ctx, card.caption, W / 2, 526, W - 96, 24, "center");
  }

  // 5 horizontal pagination dashes baked at bottom (4th highlighted)
  const dashCount = 5;
  const gap = 10;
  const totalW = 4 * 24 + 40 + 4 * gap;
  let dx = W / 2 - totalW / 2;
  for (let i = 0; i < dashCount; i++) {
    const active = i === 3;
    const dw = active ? 40 : 24;
    drawRoundedRectPath(ctx, dx, 616, dw, 5, 2.5);
    ctx.fillStyle = hasColoredFooter
      ? active
        ? "#ffffff"
        : "rgba(255,255,255,0.38)"
      : active
        ? darkMode
          ? "#f4f4f5"
          : "#27272a"
        : darkMode
          ? "rgba(255,255,255,0.22)"
          : "rgba(24,24,27,0.18)";
    ctx.fill();
    dx += dw + gap;
  }

  return canvas;
}

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
varying vec2 v_uv;

uniform vec2 u_res;
uniform vec3 u_bg;
uniform float u_scroll;
uniform float u_cardCount;
uniform float u_padRatio;
uniform sampler2D u_atlas;

// Interleaved gradient noise for smooth dithered optical smear
float igNoise(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

vec4 sampleAtlasCard(float cardIdx, vec2 localUv) {
  if (localUv.x < 0.0 || localUv.x > 1.0 || localUv.y < 0.0 || localUv.y > 1.0) {
    return vec4(0.0);
  }
  float paddedX = mix(u_padRatio, 1.0 - u_padRatio, localUv.x);
  float u = (cardIdx + paddedX) / u_cardCount;
  float v = 1.0 - localUv.y;
  return texture2D(u_atlas, vec2(u, v));
}

vec4 sampleCarouselAt(vec2 uv, float cardW, float cardH, float spacing) {
  float virtualIdx = floor((uv.x - 0.5) / spacing + u_scroll + 0.5);
  float offset = virtualIdx - u_scroll;
  float cx = 0.5 + offset * spacing;
  vec2 localUv = vec2(
    (uv.x - cx) / cardW + 0.5,
    (uv.y - 0.5) / cardH + 0.5
  );
  if (localUv.x < 0.0 || localUv.x > 1.0 || localUv.y < 0.0 || localUv.y > 1.0) {
    return vec4(0.0);
  }
  float cardIdx = mod(virtualIdx, u_cardCount);
  if (cardIdx < 0.0) cardIdx += u_cardCount;
  return sampleAtlasCard(cardIdx, localUv);
}

void main() {
  vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);
  float aspect = u_res.x / max(1.0, u_res.y);

  // Card dimensions in normalized stage coordinates (4:5 portrait, clamped for narrow screens)
  float cardH = 0.68;
  float cardW = (cardH * 0.788) / aspect;
  if (cardW > 0.62) {
    cardW = 0.62;
    cardH = (cardW * aspect) / 0.788;
  }
  float spacing = cardW * (aspect < 1.1 ? 1.24 : 1.34);

  // Lens wrap zone: always keeps the centered card 100% flat & sharp on every screen size
  float dx = uv.x - 0.5;
  float absDx = abs(dx);
  float edgeStart = max(0.21, cardW * 0.52);
  float t = clamp((absDx - edgeStart) / max(0.08, 0.48 - edgeStart), 0.0, 1.0);
  float edge = t * t * (3.0 - 2.0 * t);

  // Concave hyperbolic vertical flare + subtle horizontal compression
  float yScale = 1.0 / (1.0 + 1.55 * pow(edge, 1.35));
  float sampleY = 0.5 + (uv.y - 0.5) * yScale;
  float sampleX = uv.x - sign(dx) * pow(edge, 1.45) * 0.065;

  vec3 col = u_bg;

  if (edge < 0.001) {
    vec4 c = sampleCarouselAt(vec2(sampleX, sampleY), cardW, cardH, spacing);
    col = mix(col, c.rgb, c.a);
  } else {
    float smear = pow(edge, 1.2) * 0.036;
    float dither = igNoise(gl_FragCoord.xy) - 0.5;

    vec3 sumRGB = vec3(0.0);
    float sumA = 0.0;
    const int TAPS = 8;

    for (int i = 0; i < TAPS; i++) {
      float frac = (float(i) + 0.5 + dither) / float(TAPS) - 0.5;
      float ox = frac * smear;

      vec4 s = sampleCarouselAt(vec2(sampleX + ox, sampleY), cardW, cardH, spacing);
      sumRGB += s.rgb;
      sumA += s.a;
    }

    vec3 avgCard = sumRGB / float(TAPS);
    float avgA = clamp(sumA / float(TAPS), 0.0, 1.0);
    col = col * (1.0 - avgA) + avgCard;
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

export function PrismMetrics({
  cards = DEFAULT_PRISM_METRICS,
  autoPlay = true,
  speed = 0.3,
  themeColor,
  className,
}: PrismMetricsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [paused, setPaused] = useState(false);
  const scrollRef = useRef(0);
  const targetRef = useRef<number | null>(null);
  const velocityRef = useRef(0);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startScroll: number;
    lastX: number;
    lastTime: number;
  }>({
    active: false,
    startX: 0,
    startScroll: 0,
    lastX: 0,
    lastTime: 0,
  });

  const total = cards.length;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: true });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uBg = gl.getUniformLocation(prog, "u_bg");
    const uScroll = gl.getUniformLocation(prog, "u_scroll");
    const uCount = gl.getUniformLocation(prog, "u_cardCount");
    const uPadRatio = gl.getUniformLocation(prog, "u_padRatio");
    const uAtlas = gl.getUniformLocation(prog, "u_atlas");

    // Build horizontal texture atlas with transparent gutters between cards to prevent color bleed
    const atlas = document.createElement("canvas");
    const cardW = 520;
    const cardH = 660;
    const gutter = 24;
    const slotW = cardW + gutter * 2;
    atlas.width = slotW * total;
    atlas.height = cardH;
    const aCtx = atlas.getContext("2d");

    const uploadAtlas = () => {
      if (!aCtx) return;
      const isDark = document.documentElement.classList.contains("dark");
      aCtx.clearRect(0, 0, atlas.width, atlas.height);
      cards.forEach((c, idx) => {
        const cardCanvas = renderCardToCanvas(c, isDark);
        aCtx.drawImage(cardCanvas, idx * slotW + gutter, 0);
      });
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    };

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    uploadAtlas();

    const observer = new MutationObserver(uploadAtlas);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;
    let last = performance.now();

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!dragRef.current.active) {
        if (targetRef.current !== null) {
          const diff = targetRef.current - scrollRef.current;
          if (Math.abs(diff) < 0.002) {
            scrollRef.current = targetRef.current;
            targetRef.current = null;
          } else {
            scrollRef.current += diff * Math.min(1, dt * 8);
          }
        } else if (Math.abs(velocityRef.current) > 0.001) {
          scrollRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.08, dt);
        } else if (autoPlay && !paused && !reducedMotion) {
          scrollRef.current += dt * speed;
        }
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const isDark = document.documentElement.classList.contains("dark");
      gl.viewport(0, 0, cw, ch);
      gl.uniform2f(uRes, cw, ch);
      if (isDark) {
        gl.uniform3f(uBg, 0.055, 0.067, 0.094);
      } else {
        gl.uniform3f(uBg, 0.933, 0.945, 0.969);
      }
      gl.uniform1f(uScroll, scrollRef.current);
      gl.uniform1f(uCount, total);
      gl.uniform1f(uPadRatio, gutter / slotW);
      gl.uniform1i(uAtlas, 0);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, [autoPlay, cards, paused, speed, total]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      targetRef.current = null;
      velocityRef.current = 0;
      dragRef.current = {
        active: true,
        startX: e.clientX,
        startScroll: scrollRef.current,
        lastX: e.clientX,
        lastTime: performance.now(),
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!dragRef.current.active) return;
      const dragScale = Math.max(170, e.currentTarget.clientWidth * 0.3);
      const dx = e.clientX - dragRef.current.startX;
      scrollRef.current = dragRef.current.startScroll - dx / dragScale;

      const now = performance.now();
      const dt = Math.max(8, now - dragRef.current.lastTime) / 1000;
      velocityRef.current =
        -((e.clientX - dragRef.current.lastX) / dragScale) / dt * 0.45;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastTime = now;
    },
    [],
  );

  const handlePointerUp = useCallback(() => {
    dragRef.current.active = false;
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent<HTMLCanvasElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
      e.preventDefault();
      targetRef.current = null;
      const wheelScale = Math.max(170, e.currentTarget.clientWidth * 0.3);
      scrollRef.current += e.deltaX / wheelScale;
    }
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      targetRef.current = Math.round(scrollRef.current) + 1;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      targetRef.current = Math.round(scrollRef.current) - 1;
    }
  }, []);

  return (
    <section
      tabIndex={0}
      aria-label="Lens wrap metric carousel"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        dragRef.current.active = false;
      }}
      className={cn(
        "relative h-[360px] w-full overflow-hidden bg-[#eef1f7] outline-none sm:h-[430px] lg:h-[480px] dark:bg-[#0e1118]",
        className,
      )}
      style={
        themeColor
          ? ({ ["--prism-accent" as string]: themeColor } as React.CSSProperties)
          : undefined
      }
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onWheel={handleWheel}
        className="block h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
      />
    </section>
  );
}
