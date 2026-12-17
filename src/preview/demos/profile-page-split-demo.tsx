"use client";

import { ProfilePageSplit } from "@/components/custom/blocks/ProfilePageSplitBlock";
import {
  CodeIcon,
  FileTextIcon,
  GitBranchIcon,
  GlobeIcon,
  MailIcon,
  MessageCircleIcon,
  RocketIcon,
  SparklesIcon,
  StarIcon,
  TerminalIcon,
} from "@/components/custom/ui/animated-icons";

// The function below is the docs example: a maintainer's profile, ready to paste.

// #region split
function MaintainerProfile() {
  return (
    <ProfilePageSplit
      defaultTab="work"
      profile={{
        name: "Daniel Reyes",
        handle: "dreyes",
        role: "Staff engineer",
        company: "Lumen",
        bio: "Building developer tools that stay out of the way. Maintainer of Parcel Kit and a few small libraries.",
        about:
          "I work on the build and deploy tooling at Lumen and maintain Parcel Kit, a bundler that does less on purpose. I write about performance, review a lot of pull requests, and answer most issues within a day.",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_256,h_256,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
        verified: true,
        status: "Reviewing pull requests",
        location: "Mexico City, Mexico",
        website: { label: "dreyes.dev", href: "https://dreyes.dev" },
        joined: "Joined June 2019",
        stats: [
          { value: "9.4k", label: "Followers" },
          { value: "212", label: "Following" },
          { value: "63", label: "Repos" },
        ],
        skills: ["TypeScript", "Rust", "Build tooling", "Performance", "Open source", "Node.js"],
        links: [
          { label: "Website", href: "https://dreyes.dev", meta: "dreyes.dev", icon: GlobeIcon },
          { label: "GitHub", href: "https://github.com", meta: "github.com/dreyes", icon: GitBranchIcon },
          { label: "Blog", href: "https://dreyes.dev/blog", meta: "Performance notes", icon: FileTextIcon },
          { label: "Email", href: "mailto:daniel@dreyes.dev", meta: "daniel@dreyes.dev", icon: MailIcon },
        ],
        projects: [
          {
            title: "Parcel Kit",
            summary: "A zero-config bundler with cold starts under 200 ms. 11k stars and 140 contributors.",
            status: "v4.2 released",
            hue: 250,
            icon: CodeIcon,
            href: "#",
          },
          {
            title: "ship-cli",
            summary: "Deploy any static site from the terminal with one command and a preview URL.",
            status: "2.1k stars",
            hue: 150,
            icon: TerminalIcon,
            href: "#",
          },
          {
            title: "Edge cache recipes",
            summary: "Copy-paste patterns for caching at the edge without serving stale pages.",
            status: "Open source guide",
            hue: 30,
            icon: SparklesIcon,
            href: "#",
          },
        ],
        activity: [
          { text: "Merged the incremental build cache into Parcel Kit", when: "1h ago", icon: GitBranchIcon },
          { text: "Released Parcel Kit v4.2", when: "Yesterday", icon: RocketIcon },
          { text: "Reviewed 6 pull requests", when: "2 days ago", icon: MessageCircleIcon },
          { text: "Posted notes on cutting cold starts in half", when: "Last week", icon: FileTextIcon },
          { text: "Starred the Biome toolchain repository", when: "Last week", icon: StarIcon },
        ],
      }}
      onFollowChange={(following) => console.log(following ? "Followed" : "Unfollowed")}
    />
  );
}
// #endregion split

export default function ProfilePageSplitDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <MaintainerProfile />
      </div>
    </div>
  );
}
