"use client";

import Button, { type ShardsEffectMode } from "@/components/custom/blocks/Button";
import SlideButton from "@/components/custom/blocks/SlideButtonBlock";
import IconButton from "@/components/custom/blocks/IconButtonBlock";
import AnimatedBorderButton from "@/components/custom/blocks/AnimatedBorderButtonBlock";
import { getButtonThemeStyle } from "@/components/custom/blocks/button-theme";
import {
  AppleIcon,
  FacebookIcon,
  GitHubIcon,
  GoogleIcon,
  LinkedInIcon,
  MicrosoftIcon,
  SlackIcon,
  XIcon2,
} from "@/components/custom/blocks/Icons";
import {
  ArrowRightIcon,
  BellIcon,
  CheckIcon,
  DownloadIcon,
  MailIcon,
  MinusIcon,
  PhoneIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  Share2Icon,
  StarIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import { Children, useState, type ReactNode } from "react";

const EFFECT_MODES: Record<string, ShardsEffectMode> = {
  "One time": "once",
  Continuous: "continuous",
};

/**
 * Arrival: each button blurs in from 14px below, 35 ms after the one before it.
 * `backwards` fill, so nothing is left on the element once it has landed (no
 * resting `filter`). Skipped under `prefers-reduced-motion`.
 */
const REVEAL_CSS = `
@keyframes btn-demo-in {
  from { opacity: 0; transform: translateY(14px); filter: blur(10px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}
.btn-demo-in { animation: btn-demo-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
@media (prefers-reduced-motion: reduce) { .btn-demo-in { animation: none; } }
`;

/** The stone stage that lets white, shadowed buttons read in the preview. */
function Stage({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className="w-full">
      <div
        className={cn(
          "mx-auto w-full p-4 sm:p-6 md:p-8",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * A row of buttons that arrive one after another. `order` offsets the delay so
 * several rows read as one top-to-bottom sequence.
 */
function Group({
  label,
  order = 0,
  className,
  itemClassName,
  children,
}: {
  label?: string;
  order?: number;
  className?: string;
  itemClassName?: string;
  children: ReactNode;
}) {
  const items = Children.toArray(children);
  const delay = (i: number) => `${(order + i) * 35}ms`;
  return (
    <section className="w-full">
      {label && (
        <p
          className="btn-demo-in mb-3 text-xs text-muted-foreground"
          style={{ animationDelay: delay(0) }}
        >
          {label}
        </p>
      )}
      <div className={cn("flex flex-wrap items-center justify-center gap-3", className)}>
        {items.map((child, i) => (
          <div
            key={i}
            className={cn("btn-demo-in inline-flex", itemClassName)}
            style={{ animationDelay: delay(i + (label ? 1 : 0)) }}
          >
            {child}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ButtonDemo({
  layout = "basic",
  color = "primary",
}: {
  layout?: "basic" | "slide-icon" | "slide-text" | "icon-only" | "social" | "shards-panel" | "auth-glass" | "slide-button" | "icon-button" | "animated-border";
  color?: string;
}) {
  const themeStyle = getButtonThemeStyle(color);
  const [effectMode, setEffectMode] = useState<ShardsEffectMode>("once");

  return (
    <div className="w-full" style={themeStyle}>
      <style dangerouslySetInnerHTML={{ __html: REVEAL_CSS }} />

      {layout === "shards-panel" && (
        <Stage className="max-w-6xl">
          <div className="grid grid-cols-1 gap-3.5 pb-80 font-sans sm:grid-cols-2 lg:grid-cols-5 xl:gap-4">
            {/* 0. Effect mode picker */}
            <Button
              variant="shards-control"
              controlType="select"
              label="Animation"
              value="One time"
              options={Object.keys(EFFECT_MODES)}
              onValueChange={(label) => setEffectMode(EFFECT_MODES[label])}
              className="sm:col-span-2 lg:col-span-1"
            />

            {/* 1. Color Picker Button */}
            <Button
              variant="shards-control"
              controlType="color"
              label="Shards"
              colorHex="#a855f7"
              effect="shimmer"
              effectMode={effectMode}
            />

            {/* 2. Dropdown Select Button */}
            <Button
              variant="shards-control"
              controlType="select"
              label="Placement"
              value="Full"
              options={["Full", "Center", "Top", "Bottom"]}
              effect="orbit"
              effectMode={effectMode}
            />

            {/* 3. Range Slider Button */}
            <Button
              variant="shards-control"
              controlType="slider"
              label="Scale"
              value={1}
              min={0}
              max={3}
              step={0.1}
              effect="sparkle"
              effectMode={effectMode}
            />

            {/* 4. Toggle Switch Button */}
            <Button
              variant="shards-control"
              controlType="toggle"
              label="Hold to Gather"
              checked={true}
              effect="beacon"
              effectMode={effectMode}
            />
          </div>
        </Stage>
      )}

      {layout === "basic" && (
        <Stage className="max-w-3xl">
          <Group className="gap-8 py-4">
            {/* 1. Single Conic Spinning Border */}
            <Button variant="outline" iconRight={<ArrowRightIcon />}>
              Spinning Border
            </Button>

            {/* 2. Smooth Aura Beacon Pulse */}
            <Button variant="beacon-radar-pulse" iconRight={<DownloadIcon />}>
              Beacon Pulse
            </Button>

            {/* 3. Glossy Shine Sweep */}
            <Button variant="shine-sweep" iconLeft={<BellIcon />}>
              Shine Sweep
            </Button>
          </Group>
        </Stage>
      )}

      {layout === "slide-icon" && (
        <Stage className="max-w-4xl">
          <div className="flex flex-col gap-8">
            {/* Icons that already move with CSS take animated={false}, so the two never stack. */}
            <Group label="Icon motion" order={0}>
              <Button variant="expand-icon" iconLeft={<ArrowRightIcon animated={false} />}>
                Radial Expand
              </Button>
              <Button variant="slide-icon" iconRight={<ArrowRightIcon animated={false} />}>
                Sliding Icon
              </Button>
              <Button variant="slide-icon-loop" iconRight={<ArrowRightIcon animated={false} />}>
                Looping Icon
              </Button>
              <Button variant="icon-rotate" iconLeft={<SettingsIcon animated={false} />}>
                Icon Rotate
              </Button>
              <Button variant="icon-bounce" iconRight={<ArrowRightIcon animated={false} />}>
                Icon Bounce
              </Button>
              <Button variant="icon-spin" iconLeft={<SettingsIcon animated={false} />}>
                Icon Spin
              </Button>
            </Group>

            <Group label="Press and depth" order={7}>
              <Button variant="3d" iconRight={<ArrowRightIcon />}>
                3D Press
              </Button>
              <Button variant="scale-up" iconRight={<StarIcon />}>
                Scale Pop
              </Button>
              <Button variant="border-expand" iconRight={<CheckIcon />}>
                Border Expand
              </Button>
            </Group>

            <Group label="Background fills" order={12}>
              <Button variant="slide-bg" iconRight={<DownloadIcon />}>
                Background Wipe
              </Button>
              <Button variant="slide-bg-top" iconLeft={<MailIcon />}>
                Slide Top
              </Button>
              <Button variant="slide-bg-bottom" iconRight={<ArrowRightIcon />}>
                Slide Bottom
              </Button>
              <Button variant="slide-bg-right" iconLeft={<SettingsIcon />}>
                Slide Right
              </Button>
              <Button variant="skew-slide" iconLeft={<PlusIcon />}>
                Skew Slide
              </Button>
              <Button variant="curtain-reveal" iconRight={<Share2Icon />}>
                Curtain Reveal
              </Button>
              <Button variant="liquid-fill" iconLeft={<MailIcon />}>
                Liquid Fill
              </Button>
            </Group>

            <Group label="Text roll" order={21}>
              <Button variant="slide-text-bounce">Spring Bounce</Button>
              <Button variant="slide-text" iconRight={<ArrowRightIcon animated={false} />}>
                Upward Roll
              </Button>
              <Button variant="slide-text-down" iconLeft={<MailIcon animated={false} />}>
                Downward Roll
              </Button>
            </Group>
          </div>
        </Stage>
      )}

      {layout === "slide-button" && (
        <Stage className="max-w-4xl">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <SlideButton effect="icon" iconRight={<ArrowRightIcon animated={false} />}>
              Sliding Icon
            </SlideButton>
            <SlideButton effect="icon-loop" iconRight={<ArrowRightIcon animated={false} />}>
              Looping Icon
            </SlideButton>
            <SlideButton effect="bg" iconRight={<DownloadIcon />}>
              Background Wipe
            </SlideButton>
            <SlideButton effect="bg-top" iconLeft={<MailIcon />}>
              Slide Top
            </SlideButton>
            <SlideButton effect="bg-bottom" iconRight={<ArrowRightIcon />}>
              Slide Bottom
            </SlideButton>
            <SlideButton effect="bg-right" iconLeft={<SettingsIcon />}>
              Slide Right
            </SlideButton>
            <SlideButton effect="text-bounce">Spring Bounce</SlideButton>
            <SlideButton effect="text" iconRight={<ArrowRightIcon animated={false} />}>
              Upward Roll
            </SlideButton>
            <SlideButton effect="text-down" iconLeft={<MailIcon animated={false} />}>
              Downward Roll
            </SlideButton>
          </div>
        </Stage>
      )}

      {layout === "icon-button" && (
        <Stage className="max-w-3xl">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <IconButton effect="expand" iconLeft={<ArrowRightIcon animated={false} />}>
              Radial Expand
            </IconButton>
            <IconButton effect="rotate" iconLeft={<SettingsIcon animated={false} />}>
              Icon Rotate
            </IconButton>
            <IconButton effect="bounce" iconRight={<ArrowRightIcon animated={false} />}>
              Icon Bounce
            </IconButton>
            <IconButton effect="spin" iconLeft={<SettingsIcon animated={false} />}>
              Icon Spin
            </IconButton>
          </div>
        </Stage>
      )}

      {layout === "animated-border" && (
        <Stage className="max-w-3xl">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <AnimatedBorderButton effect="spin-border" iconRight={<ArrowRightIcon />}>
              Spinning Border
            </AnimatedBorderButton>
            <AnimatedBorderButton effect="border-beam" iconRight={<DownloadIcon />}>
              Border Beam
            </AnimatedBorderButton>
            <AnimatedBorderButton effect="border-chase" iconRight={<ArrowRightIcon />}>
              Border Chase
            </AnimatedBorderButton>
            <AnimatedBorderButton effect="laser-border" iconRight={<ArrowRightIcon />}>
              Laser Border
            </AnimatedBorderButton>
            <AnimatedBorderButton effect="border-expand" iconRight={<CheckIcon />}>
              Border Expand
            </AnimatedBorderButton>
            <AnimatedBorderButton effect="radar-ping" iconRight={<DownloadIcon />}>
              Radar Ping
            </AnimatedBorderButton>
          </div>
        </Stage>
      )}

      {layout === "icon-only" && (
        <Stage className="max-w-xl">
          <Group className="gap-4">
            <Button variant="auth-social" aria-label="Search" iconLeft={<SearchIcon />} />
            <Button variant="auth-social" aria-label="Notifications" iconLeft={<BellIcon />} />
            <Button variant="auth-social" aria-label="Mail" iconLeft={<MailIcon />} />
            <Button variant="auth-social" aria-label="Call" iconLeft={<PhoneIcon />} />
            <Button variant="auth-social" aria-label="Settings" iconLeft={<SettingsIcon />} />
            <Button variant="auth-social" aria-label="Add" iconLeft={<PlusIcon />} />
            <Button variant="auth-social" aria-label="Remove" iconLeft={<MinusIcon />} />
            <Button variant="auth-social" aria-label="Close" iconLeft={<XIcon />} />
          </Group>
        </Stage>
      )}

      {layout === "social" && (
        <Stage className="max-w-3xl">
          <Group itemClassName="w-full sm:w-auto">
            <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<MailIcon />}>
              Login with Email
            </Button>
            <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<GoogleIcon />}>
              Continue with Google
            </Button>
            <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<GitHubIcon />}>
              Continue with GitHub
            </Button>
            <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<FacebookIcon />}>
              Login with Facebook
            </Button>
            <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<XIcon2 />}>
              Login with X
            </Button>
            <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<AppleIcon />}>
              Login with Apple
            </Button>
            <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<MicrosoftIcon />}>
              Login with Microsoft
            </Button>
            <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<SlackIcon />}>
              Login with Slack
            </Button>
            <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<LinkedInIcon />}>
              Login with LinkedIn
            </Button>
          </Group>
        </Stage>
      )}

      {layout === "auth-glass" && (
        <Stage className="max-w-4xl">
          <Group className="gap-4">
            <Button variant="auth-social" iconLeft={<GitHubIcon />}>
              Auth Social
            </Button>
            <Button variant="glass-social" iconLeft={<GoogleIcon />}>
              Glass Social
            </Button>
            <Button variant="liquid-glass-primary" showArrow>
              Liquid Glass Primary
            </Button>
            <Button variant="liquid-glass-social" iconLeft={<GoogleIcon />}>
              Liquid Glass Social
            </Button>
            <Button variant="scenic-primary" showArrow>
              Scenic Primary
            </Button>
            <Button variant="scenic-secondary">Scenic Secondary</Button>
            <Button variant="scenic-option" iconLeft={<AppleIcon />}>
              Scenic Option
            </Button>
            <Button variant="ribbon-primary" showArrow>
              Ribbon Primary
            </Button>
            <Button variant="ribbon-social" iconLeft={<GoogleIcon />}>
              Ribbon Social
            </Button>
          </Group>
        </Stage>
      )}
    </div>
  );
}
