"use client";

import { type SocialLink, SocialLinkList, SocialLinks } from "@/components/custom/blocks/SocialLinksBlock";
import { SocialCopyField, SocialShareFan, SocialSharePopover } from "@/components/custom/blocks/SocialShareBlock";
import { BookmarkIcon, CheckIcon, MapPinIcon, PlayIcon, SendIcon, Share2Icon, Trash2Icon, UsersIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Dialog, DialogBody, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/custom/blocks/DialogBlock";

const url = "https://avara.design/reports/q4-planning";
const q = encodeURIComponent(url);

const links: SocialLink[] = [
  { network: "linkedin", href: "https://www.linkedin.com/sharing/share-offsite/?url=" + q },
  { network: "gmail", href: "mailto:?subject=Q4%20planning&body=" + q },
  { network: "whatsapp", href: "https://wa.me/?text=" + q },
  { network: "facebook", href: "https://www.facebook.com/sharer/sharer.php?u=" + q },
  { network: "telegram", href: "https://t.me/share/url?url=" + q },
];

const tool =
  "inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#F7F7F6] hover:text-foreground dark:hover:bg-background/50 active:scale-[0.98]";

function DocumentToolbar() {
  return (
    <div className="mx-auto flex w-full max-w-md justify-center p-4 sm:p-6 md:p-8">
      <div className="pt-72">
        <div className="flex items-center gap-1 rounded-full bg-card p-1.5 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
          <button type="button" aria-label="Send" className={tool}>
            <SendIcon className="size-4" />
          </button>
          <button type="button" aria-label="Delete" className={tool}>
            <Trash2Icon className="size-4" />
          </button>
          <SocialSharePopover defaultOpen links={links} url={url} note="Anyone with this link">
            {({ open, triggerProps }) => (
              <button
                type="button"
                {...triggerProps}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full bg-[#F7F7F6] px-4 text-sm font-medium text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70 active:scale-[0.98]",
                  open && "bg-[#EFEFED] dark:bg-background/70",
                )}
              >
                Share
                <Share2Icon className="size-4" />
              </button>
            )}
          </SocialSharePopover>
          <button type="button" aria-label="People" className={tool}>
            <UsersIcon className="size-4" />
          </button>
          <button type="button" aria-label="Save" className={tool}>
            <BookmarkIcon className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function BrandColours() {
  return (
    <div className="mx-auto flex w-full max-w-xl justify-center p-4 sm:p-6 md:p-8">
      <SocialLinks
        className="justify-center"
        links={[
          { network: "x", href: "#" },
          { network: "github", href: "#" },
          { network: "linkedin", href: "#" },
          { network: "youtube", href: "#" },
          { network: "instagram", href: "#" },
          { network: "facebook", href: "#" },
          { network: "discord", href: "#" },
          { network: "dribbble", href: "#" },
          { network: "whatsapp", href: "#" },
          { network: "telegram", href: "#" },
          { network: "email", href: "#" },
        ]}
      />
    </div>
  );
}

function MonoIcons() {
  return (
    <div className="mx-auto flex w-full max-w-xl justify-center p-4 sm:p-6 md:p-8">
      <SocialLinks
        tone="mono"
        className="justify-center"
        links={[
          { network: "x", href: "#" },
          { network: "github", href: "#" },
          { network: "linkedin", href: "#" },
          { network: "youtube", href: "#" },
          { network: "instagram", href: "#" },
          { network: "facebook", href: "#" },
          { network: "discord", href: "#" },
          { network: "dribbble", href: "#" },
          { network: "whatsapp", href: "#" },
          { network: "telegram", href: "#" },
          { network: "email", href: "#" },
        ]}
      />
    </div>
  );
}

function PostCard() {
  return (
    <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
      <article className="rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] p-5 sm:p-6">
        <p className="text-xs text-muted-foreground">Engineering · 6 min read</p>
        <h3 className="mt-2 text-base font-semibold leading-snug sm:text-lg">
          How we made every hover feel soft
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Slow starts, long settles and a little blur: the motion rules behind our components.
        </p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg"
              alt="Ayesha Karim"
              className="size-8 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-xs font-medium">Ayesha Karim</p>
              <p className="truncate text-xs text-muted-foreground">Dec 10, 2026</p>
            </div>
          </div>
          <SocialSharePopover
            layout="row"
            align="end"
            url="https://avara.design/blog/soft-hover"
            links={[
              { network: "x", href: "#" },
              { network: "linkedin", href: "#" },
              { network: "facebook", href: "#" },
              { network: "whatsapp", href: "#" },
            ]}
          />
        </div>
      </article>
    </div>
  );
}

function TrailCard() {
  return (
    <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
      <article className="rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] p-2">
        <figure className="relative aspect-[5/4] overflow-hidden rounded-[1.25rem]">
          <img
            src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1000,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg"
            alt="A dirt trail winding through tall pine trees in warm light"
            className="size-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/10" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-neutral-900 backdrop-blur-sm">
            Featured trail
          </span>
          <figcaption className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold leading-tight">Whispering Pines Loop</p>
              <p className="mt-1 truncate text-xs text-white/80">12 km · 3 h 20 min · Easy</p>
            </div>
            <SocialShareFan
              radius={84}
              fanDirection="up-left"
              links={[
                { network: "x", href: "#" },
                { network: "facebook", href: "#" },
                { network: "instagram", href: "#" },
              ]}
            />
          </figcaption>
        </figure>
        <div className="flex items-center gap-2.5 px-3 pb-2 pt-3">
          <img
            src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg"
            alt="Ayesha Karim"
            className="size-7 shrink-0 rounded-full object-cover"
          />
          <p className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Ayesha Karim</span> · 2.4k saves
          </p>
        </div>
      </article>
    </div>
  );
}

function ShareVideo() {
  const [startAt, setStartAt] = useState(false);
  const url = "https://avara.video/watch/xaZ8m5zSYRg" + (startAt ? "?t=66" : "");
  const q = encodeURIComponent(url);

  return (
    <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
      <Dialog>
        <article className="rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] p-3">
          <div className="relative grid aspect-video place-items-center overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-stone-800 via-stone-600 to-stone-400">
            <img
              src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1000,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg"
              alt="Sunlight breaking over green hills and a winding road"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0" />
            <span className="relative grid size-14 place-items-center rounded-full bg-white/25 text-white ring-1 ring-white/30 backdrop-blur-md">
              <PlayIcon className="size-6" />
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium text-white">12:04</span>
          </div>
          <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-4">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold">Designing calm interfaces</h3>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">Avara · 12 min</p>
            </div>
            <DialogTrigger
              variant="plain"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-[#F7F7F6] px-4 text-sm font-medium text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70 active:scale-[0.98]"
            >
              <Share2Icon className="size-4" />
              Share
            </DialogTrigger>
          </div>
        </article>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Share</DialogTitle>
          </DialogHeader>
          <DialogBody className="pb-6">
            <SocialLinks
              variant="solid"
              size="lg"
              labels
              className="justify-between"
              links={[
                { network: "facebook", href: "https://www.facebook.com/sharer/sharer.php?u=" + q },
                { network: "x", href: "https://x.com/intent/post?url=" + q },
                { network: "linkedin", href: "https://www.linkedin.com/sharing/share-offsite/?url=" + q },
                { network: "whatsapp", href: "https://wa.me/?text=" + q },
                { network: "telegram", href: "https://t.me/share/url?url=" + q },
                { network: "email", href: "mailto:?subject=Designing%20calm%20interfaces&body=" + q },
              ]}
            />
            <SocialCopyField className="mt-6" url={url} />
            <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={startAt}
                onChange={(e) => setStartAt(e.target.checked)}
                className="size-4 accent-primary"
              />
              Start at <span className="text-muted-foreground">1:06</span>
            </label>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function DesignerProfile() {
  return (
    <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
      <div className="grid items-start gap-5 sm:grid-cols-[1fr_17rem]">
        <article className="rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] p-2">
          <div className="relative h-28 overflow-hidden rounded-[1.25rem]">
            <img src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1000,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg" alt="" className="size-full object-cover" />
            <span className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-neutral-900 backdrop-blur-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Booking Jan 2027
            </span>
          </div>
          <div className="px-4 pb-4">
            <img
              src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg"
              alt="Ayesha Karim"
              className="relative -mt-9 size-[4.5rem] rounded-full object-cover ring-4 ring-card"
            />
            <div className="mt-3 flex items-center gap-2">
              <h3 className="text-lg font-semibold tracking-tight">Ayesha Karim</h3>
              <span className="grid size-4 place-items-center rounded-full bg-primary text-primary-foreground" title="Verified">
                <CheckIcon className="size-2.5" />
              </span>
            </div>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
              Product designer
              <span aria-hidden>·</span>
              <MapPinIcon className="size-3.5" />
              Dhaka
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              I design and ship interfaces for fintech and health teams. Previously at Bkash and Pathao.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["Design systems", "Prototyping", "Next.js"].map((skill) => (
                <span key={skill} className="rounded-full bg-[#F7F7F6] px-3 py-1 text-xs text-foreground dark:bg-background/50">
                  {skill}
                </span>
              ))}
            </div>
            <dl className="mt-5 grid grid-cols-3 gap-2 rounded-[1.25rem] bg-[#F7F7F6] p-3 text-center dark:bg-background/50">
              {[
                ["8 yrs", "Experience"],
                ["64", "Projects"],
                ["4.9", "Client rating"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-base font-semibold leading-none">{value}</dt>
                  <dd className="mt-1.5 text-xs text-muted-foreground">{label}</dd>
                </div>
              ))}
            </dl>
            <a
              href="#"
              className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity duration-500 hover:opacity-90 active:scale-[0.98]"
            >
              Book a call
            </a>
          </div>
        </article>
        <SocialLinkList
          title="Find me online"
          links={[
            { network: "dribbble", href: "#", handle: "dribbble.com/ayesha" },
            { network: "linkedin", href: "#", handle: "in/ayeshakarim" },
            { network: "github", href: "#", handle: "@ayesha" },
            { network: "x", href: "#", handle: "@ayesha_design" },
            { network: "instagram", href: "#", handle: "@ayesha.designs" },
            { network: "email", href: "#", label: "Email me", handle: "hello@ayesha.design" },
          ]}
        />
      </div>
    </div>
  );
}

const EXAMPLES = {
  menu: DocumentToolbar,
  brand: BrandColours,
  icons: MonoIcons,
  bubble: PostCard,
  fan: TrailCard,
  dialog: ShareVideo,
  bio: DesignerProfile,
};

export default function SocialLinksDemo({
  example = "menu",
}: {
  /** `menu` a document toolbar whose share button opens a list of apps as it loads (the default); `brand` every network in its brand colours; `icons` the same row in one colour; `bubble` a post whose share button opens a capsule of icons; `fan` a photo whose button fans icons out; `dialog` a video with a share dialog; `post` a post with a capsule share button; `bio` a link-in-bio profile; `footer` a site footer. */
  example?: keyof typeof EXAMPLES;
}) {
  const Example = EXAMPLES[example] ?? EXAMPLES.brand;
  return <Example />;
}
