import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/custom/blocks/TooltipBlock";

const comments = [
  {
    name: "Tom Marlowe",
    time: "2h ago",
    verified: true,
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
    text: "Shipped this to production last week. The migration guide was spot on, zero downtime.",
  },
  {
    name: "Mara Kowalski",
    time: "5h ago",
    verified: false,
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
    text: "Does it work with the app router? Trying it out this afternoon.",
  },
] as const;

export default function CommentThread() {
  return (
    <div className="mx-auto w-full max-w-lg rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      {comments.map((c) => (
        <div key={c.name} className="flex gap-3 rounded-2xl px-3 py-3 sm:px-4">
          <img
            src={c.avatar}
            alt={c.name}
            className="size-9 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
              <span className="text-sm font-medium text-foreground">{c.name}</span>
              {c.verified && (
                <Tooltip>
                  <TooltipTrigger className="inline-flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    <VerifyBadge size="sm" />
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    title="Verified account"
                    description="Identity confirmed by our team on March 4."
                  />
                </Tooltip>
              )}
              <span className="text-xs text-muted-foreground">{c.time}</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-foreground/85 sm:text-sm">
              {c.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
