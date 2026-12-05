"use client";

import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerItem,
  DrawerSection,
  DrawerTabs,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/custom/blocks/Drawer";
import { BellIcon, CheckCheckIcon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

type Note = { id: number; who: string; photo?: string; text: string; where: string; time: string; mention?: boolean; read: boolean };

const PHOTO = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/";

const NOTES: Note[] = [
  { id: 1, who: "Ana Watson", photo: `${PHOTO}v1790145139/pexels-photo-1036623-1790145143487.jpg`, text: "mentioned you in Q3 roadmap", where: "“@you can we lock the scope today?”", time: "2m", mention: true, read: false },
  { id: 2, who: "Tom Hardy", photo: `${PHOTO}v1790145142/pexels-photo-2043590-1790145143488.jpg`, text: "approved your pull request", where: "feat: billing portal · #2841", time: "18m", read: false },
  { id: 3, who: "Finance", text: "sent invoice INV-0412", where: "$2,480.00 · due 28 June", time: "1h", read: false },
  { id: 4, who: "Leo Silva", photo: `${PHOTO}v1790145139/pexels-photo-3775534-1790145143488.jpg`, text: "replied to your comment", where: "“Shipping the beta on Friday.”", time: "3h", mention: true, read: true },
  { id: 5, who: "June Carter", photo: `${PHOTO}v1790082180/pexels-photo-1520760-1790082180553.jpg`, text: "invited you to Design Team", where: "12 members", time: "Yesterday", read: true },
];

/** A stable colour per name, so a sender without a photo keeps theirs everywhere. */
const hue = (name: string) => [...name].reduce((sum, ch) => sum * 31 + ch.charCodeAt(0), 7) % 360;

const Face = ({ note }: { note: Note }) =>
  note.photo ? (
    <img src={note.photo} alt="" className="size-10 rounded-full object-cover" />
  ) : (
    <span
      style={{ background: `oklch(0.62 0.15 ${hue(note.who)})` }}
      className="grid size-10 place-items-center rounded-full text-xs font-medium text-white"
    >
      {note.who.slice(0, 2).toUpperCase()}
    </span>
  );

export default function InboxDrawer() {
  const [notes, setNotes] = useState(NOTES);
  const [filter, setFilter] = useState("all");

  const unread = notes.filter((n) => !n.read);
  const shown = notes.filter((n) => (filter === "unread" ? !n.read : filter === "mentions" ? n.mention : true));
  const read = (id: number) => setNotes((all) => all.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const tabs = [
    { value: "all", label: "All" },
    { value: "mentions", label: "Mentions", count: notes.filter((n) => n.mention).length },
    { value: "unread", label: "Unread", count: unread.length },
  ];

  const row = (n: Note) => (
    <DrawerItem
      key={n.id}
      media={<Face note={n} />}
      title={`${n.who} ${n.text}`}
      description={n.where}
      trailing={n.read ? n.time : <span className="size-2 rounded-full bg-primary" aria-label="Unread" />}
      onClick={() => read(n.id)}
    />
  );

  return (
    <div className="flex min-h-[560px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <Drawer side="left">
        <DrawerTrigger>
          <BellIcon className="size-4" />
          Notifications
        </DrawerTrigger>

        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Notifications</DrawerTitle>
            <DrawerDescription>{unread.length ? `${unread.length} new since you last looked.` : "You are all caught up."}</DrawerDescription>
          </DrawerHeader>

          <DrawerTabs tabs={tabs} value={filter} onValueChange={setFilter} />

          <DrawerBody swapKey={filter}>
            {shown.some((n) => !n.read) && <DrawerSection title="New" count={shown.filter((n) => !n.read).length}>{shown.filter((n) => !n.read).map(row)}</DrawerSection>}
            {shown.some((n) => n.read) && <DrawerSection title="Earlier" count={shown.filter((n) => n.read).length}>{shown.filter((n) => n.read).map(row)}</DrawerSection>}
            {shown.length === 0 && <p className="px-2 py-10 text-center text-sm text-muted-foreground">Nothing here. Enjoy the quiet.</p>}
          </DrawerBody>

          <DrawerFooter>
            <DrawerClose
              onClick={(e) => {
                e.preventDefault();
                setNotes((all) => all.map((n) => ({ ...n, read: true })));
              }}
            >
              <CheckCheckIcon className="size-4" />
              Mark all as read
            </DrawerClose>
            <DrawerClose variant="primary">Done</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
