"use client";

import {
  Button,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerItem,
  DrawerOverlay,
  DrawerSection,
  DrawerTitle,
} from "@/components/custom/blocks/Drawer";
import {
  BellIcon,
  CalendarIcon,
  CheckCheckIcon,
  FolderIcon,
  HomeIcon,
  LifeBuoyIcon,
  Link2Icon,
  LogOutIcon,
  MailIcon,
  MessageCircleIcon,
  SettingsIcon,
  UserRoundIcon,
} from "@/components/custom/ui/animated-icons";
import React, { useEffect, useState } from "react";

export type DrawerDemoVariant = "notifications" | "share" | "navigation";

const SIDE = { notifications: "right", share: "bottom", navigation: "left" } as const;

function Notifications({ onClose }: { onClose: () => void }) {
  return (
    <>
      <DrawerHeader>
        <div>
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>3 new since you last looked.</DrawerDescription>
        </div>
        <DrawerClose />
      </DrawerHeader>
      <DrawerBody className="flex flex-col gap-5">
        <DrawerSection title="New">
          <DrawerItem icon={<MessageCircleIcon />} title="Maya replied to your comment" description="“Shipping the new onboarding on Friday.”" trailing="2m" />
          <DrawerItem icon={<UserRoundIcon />} title="Daniel joined Design Team" description="Invited by you" trailing="1h" />
          <DrawerItem icon={<CalendarIcon />} title="Review moved to 3 pm" description="Roadmap sync" trailing="3h" />
        </DrawerSection>
        <DrawerSection title="Earlier">
          <DrawerItem icon={<FolderIcon />} title="Q4 brief was shared with you" description="Marketing" trailing="Mon" />
          <DrawerItem icon={<MailIcon />} title="Weekly digest is ready" description="12 updates across 4 projects" trailing="Sun" />
        </DrawerSection>
      </DrawerBody>
      <DrawerFooter>
        <Button variant="soft" onClick={onClose}>
          <CheckCheckIcon className="size-4" />
          Mark all as read
        </Button>
        <Button onClick={onClose}>Done</Button>
      </DrawerFooter>
    </>
  );
}

function Share({ onClose }: { onClose: () => void }) {
  return (
    <>
      <DrawerHeader>
        <div>
          <DrawerTitle>Share this project</DrawerTitle>
          <DrawerDescription>Anyone with the link can view. Drag the handle down to dismiss.</DrawerDescription>
        </div>
      </DrawerHeader>
      <DrawerBody>
        <DrawerSection>
          <DrawerItem icon={<Link2Icon />} title="Copy link" description="acme.co/p/orbit-redesign" onClick={onClose} />
          <DrawerItem icon={<MailIcon />} title="Send by email" description="Opens your mail app" href="mailto:" />
          <DrawerItem icon={<MessageCircleIcon />} title="Send as a message" description="Share in a team channel" onClick={onClose} />
        </DrawerSection>
      </DrawerBody>
      <DrawerFooter>
        <Button variant="soft" onClick={onClose}>
          Cancel
        </Button>
      </DrawerFooter>
    </>
  );
}

function Navigation({ onClose }: { onClose: () => void }) {
  return (
    <>
      <DrawerHeader>
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">AO</span>
          <div>
            <DrawerTitle className="text-base">Ava Okafor</DrawerTitle>
            <DrawerDescription className="mt-0">ava@acme.co</DrawerDescription>
          </div>
        </div>
        <DrawerClose />
      </DrawerHeader>
      <DrawerBody className="flex flex-col gap-5">
        <DrawerSection title="Workspace">
          <DrawerItem icon={<HomeIcon />} title="Overview" href="#" />
          <DrawerItem icon={<FolderIcon />} title="Projects" trailing="12" />
          <DrawerItem icon={<CalendarIcon />} title="Calendar" trailing="3" />
        </DrawerSection>
        <DrawerSection title="Support">
          <DrawerItem icon={<BellIcon />} title="Notifications" trailing="3" />
          <DrawerItem icon={<SettingsIcon />} title="Settings" href="#" />
          <DrawerItem icon={<LifeBuoyIcon />} title="Help centre" href="#" />
        </DrawerSection>
      </DrawerBody>
      <DrawerFooter>
        <Button variant="soft" className="w-full sm:w-auto" onClick={onClose}>
          <LogOutIcon className="size-4" />
          Sign out
        </Button>
      </DrawerFooter>
    </>
  );
}

export default function DrawerDemo({
  variant = "notifications",
  open = false,
}: {
  variant?: DrawerDemoVariant;
  open?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(open);
  useEffect(() => setIsOpen(open), [open, variant]);
  const close = () => setIsOpen(false);
  const label = { notifications: "Open notifications", share: "Open share sheet", navigation: "Open menu" }[variant];

  return (
    <div className="flex min-h-[560px] w-full items-center justify-center px-4 py-8">
      <Button onClick={() => setIsOpen(true)}>{label}</Button>

      <Drawer open={isOpen} onOpenChange={setIsOpen} side={SIDE[variant]}>
        <DrawerOverlay />
        <DrawerContent>
          {variant === "notifications" && <Notifications onClose={close} />}
          {variant === "share" && <Share onClose={close} />}
          {variant === "navigation" && <Navigation onClose={close} />}
        </DrawerContent>
      </Drawer>
    </div>
  );
}
