"use client";

import {
  NetworkGraph,
  type NetworkNode,
  type NetworkLink,
} from "@/components/custom/blocks/NetworkGraphBlock";

const img = (path: string) => `https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/${path}`;

const hub: NetworkNode = { id: "you", label: "You", role: "Founder", image: img("v1790150481/photo-1517841905240-472988babdf9-1790150482277.jpg") };

const members: NetworkNode[] = [
  { id: "sarah", label: "Sarah Johnson", role: "Design lead", image: img("v1790148865/80-1790148865113.jpg") },
  { id: "david", label: "David Brooks", role: "Brand designer", image: img("v1790148864/80-1-1790148865111.jpg") },
  { id: "lisa", label: "Lisa Moreno", role: "Illustrator", image: img("v1790148865/80-3-1790148865112.jpg") },
  { id: "james", label: "James Wu", role: "Staff engineer" },
  { id: "emma", label: "Emma Reyes", role: "Frontend", image: img("v1790148865/80-4-1790148865113.jpg") },
  { id: "noah", label: "Noah Patel", role: "Platform", image: img("v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg") },
  { id: "ava", label: "Ava Turner", role: "Support", image: img("v1790148864/80-2-1790148865112.jpg") },
  { id: "ethan", label: "Ethan Cole", role: "Backend", image: img("v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg") },
  { id: "olivia", label: "Olivia Stone", role: "Product manager", image: img("v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg") },
  { id: "liam", label: "Liam Hart", role: "Researcher", image: img("v1790158814/photo-1500648767791-00dcc994a43e-1790158812212.jpg") },
  { id: "priya", label: "Priya Lal", role: "Analyst" },
  { id: "chloe", label: "Chloe Dunn", role: "Motion designer", image: img("v1790158814/photo-1438761681033-6461ffad8d80-1790158812210.jpg") },
  { id: "marcus", label: "Marcus Vega", role: "Growth", image: img("v1790158813/photo-1472099645785-5658abf4ff4e-1790158812210.jpg") },
  { id: "zoe", label: "Zoe Nakamura", role: "Community", image: img("v1790159965/photo-1519085360753-af0119f7cbe7-1790159970113.jpg") },
  { id: "aaron", label: "Aaron Jones", role: "QA" },
  { id: "nina", label: "Nina Fox", role: "Content", image: img("v1790150480/photo-1506794778202-cad84cf45f1d-1790150482275.jpg") },
  { id: "owen", label: "Owen Gray", role: "Sales", image: img("v1790150482/photo-1524504388940-b1c1722653e1-1790150482279.jpg") },
  { id: "tara", label: "Tara Ross", role: "Finance" },
  { id: "felix", label: "Felix Quinn", role: "Security", image: img("v1790158814/photo-1522075469751-3a6694fb2f61-1790158812213.jpg") },
  { id: "mia", label: "Mia Clarke", role: "People", image: img("v1790082180/pexels-photo-1520760-1790082180553.jpg") },
  { id: "kai", label: "Kai Sato", role: "Data", image: img("v1790145139/pexels-photo-1036623-1790145143487.jpg") },
  { id: "rhea", label: "Rhea Dutta", role: "Legal", image: img("v1790145139/pexels-photo-1587009-1790145143488.jpg") },
  { id: "leo", label: "Leo Marsh", role: "Partnerships", image: img("v1790145139/pexels-photo-3775534-1790145143488.jpg") },
  { id: "isla", label: "Isla Burke", role: "Design ops", image: img("v1790145141/pexels-photo-6311475-1790145143489.jpg") },
  { id: "jude", label: "Jude Okafor", role: "Infra", image: img("v1790145142/pexels-photo-2043590-1790145143488.jpg") },
];

const nodes: NetworkNode[] = [hub, ...members];

// The founder reaches every fourth person; everyone else knows the next one along and a few across.
const links: NetworkLink[] = members.flatMap((m, i) => [
  ...(i % 4 === 0 ? [{ source: "you", target: m.id }] : []),
  { source: m.id, target: members[(i + 1) % members.length].id },
  ...(i % 2 === 0 ? [{ source: m.id, target: members[(i + 3) % members.length].id }] : []),
  ...(i % 3 === 0 ? [{ source: m.id, target: members[(i + 9) % members.length].id }] : []),
  ...(i % 4 === 1 ? [{ source: m.id, target: members[(i + 13) % members.length].id }] : []),
]);

export default function NetworkGraphDemo(props: Partial<React.ComponentProps<typeof NetworkGraph>>) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl lg:p-4">
        <NetworkGraph nodes={nodes} links={links} hubId="you" {...props} />
      </div>
    </div>
  );
}
