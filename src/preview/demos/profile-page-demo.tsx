"use client";

import { ProfilePage } from "@/components/custom/blocks/ProfilePageBlock";
import {
  CalendarIcon,
  FileTextIcon,
  GitBranchIcon,
  GlobeIcon,
  LayersIcon,
  MailIcon,
  MessageCircleIcon,
  PaletteIcon,
  RocketIcon,
  SmartphoneIcon,
  SparklesIcon,
  StarIcon,
} from "@/components/custom/ui/animated-icons";

// The function below is the docs example: a real designer's profile, ready to
// paste. Swap the strings for your own data (a database row, an API response).

// #region cover
function DesignerProfile() {
  return (
    <ProfilePage
      profile={{
        name: "Amara Okonkwo",
        handle: "amara",
        role: "Staff product designer",
        company: "Northwind",
        bio: "I design calm, fast products and the systems behind them. Currently leading design systems at Northwind.",
        about:
          "Eight years turning messy workflows into interfaces people stop noticing. I lead the design system at Northwind, mentor first-time designers, and write a small newsletter about motion, accessibility and the craft of shipping.",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_256,h_256,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
        verified: true,
        status: "Open to new projects",
        location: "Lisbon, Portugal",
        website: { label: "amara.design", href: "https://amara.design" },
        joined: "Joined March 2021",
        stats: [
          { value: "12.8k", label: "Followers" },
          { value: "340", label: "Following" },
          { value: "48", label: "Projects" },
        ],
        skills: ["Design systems", "Prototyping", "Accessibility", "Motion", "User research", "Figma", "React"],
        links: [
          { label: "Portfolio", href: "https://amara.design", meta: "amara.design", icon: GlobeIcon },
          { label: "Open source tokens", href: "https://github.com", meta: "github.com/amara", icon: GitBranchIcon },
          { label: "Shots and case studies", href: "https://dribbble.com", meta: "dribbble.com/amara", icon: PaletteIcon },
          { label: "Field Notes newsletter", href: "https://amara.design/notes", meta: "4.1k readers", icon: MailIcon },
        ],
        projects: [
          {
            title: "Northwind design system",
            summary: "240 components, one token set and a dark theme shared by six product teams.",
            status: "Released v3",
            hue: 265,
            icon: LayersIcon,
            href: "#",
          },
          {
            title: "Orbit mobile banking",
            summary: "A full redesign of onboarding and transfers. Support tickets fell by a third.",
            status: "Case study, 14 min read",
            hue: 160,
            icon: SmartphoneIcon,
            href: "#",
          },
          {
            title: "Field Notes",
            summary: "A monthly letter on motion, accessibility and the small details of shipping.",
            status: "4.1k subscribers",
            hue: 35,
            icon: MailIcon,
            href: "#",
          },
          {
            title: "Motion principles handbook",
            summary: "How easing, timing and blur make an interface feel calm instead of busy.",
            status: "In progress",
            hue: 330,
            icon: SparklesIcon,
            href: "#",
          },
        ],
        activity: [
          { text: "Published the Orbit case study", when: "2h ago", icon: FileTextIcon },
          { text: "Shipped v3 of the Northwind design tokens", when: "Yesterday", icon: RocketIcon },
          { text: "Replied to a thread on focus states in dialogs", when: "2 days ago", icon: MessageCircleIcon },
          { text: "Speaking at Config on motion in design systems", when: "Next Tuesday", icon: CalendarIcon },
          { text: "Starred the Radix primitives repository", when: "Last week", icon: StarIcon },
        ],
      }}
      onFollowChange={(following) => console.log(following ? "Followed" : "Unfollowed")}
    />
  );
}
// #endregion cover

export default function ProfilePageDemo() {
  return (
    <DesignerProfile />
  );
}
