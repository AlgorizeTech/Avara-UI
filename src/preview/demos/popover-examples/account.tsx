"use client";

import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverItem,
  PopoverLabel,
  PopoverList,
  PopoverSeparator,
  PopoverTrigger,
} from "@/components/custom/blocks/PopoverBlock";
import {
  CreditCardIcon,
  KeyboardIcon,
  LogOutIcon,
  SettingsIcon,
  UserRoundIcon,
} from "@/components/custom/ui/animated-icons";

const PHOTO =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg";

export default function AccountPopover() {
  return (
    <div className="mx-auto flex min-h-[560px] w-full max-w-xl items-start justify-center p-4 pt-10 sm:p-6 sm:pt-10">
      <Popover>
        <PopoverTrigger className="rounded-full">
          <img
            src={PHOTO}
            alt="Open account menu"
            className="size-11 rounded-full object-cover ring-2 ring-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
          />
        </PopoverTrigger>

        <PopoverContent side="bottom" avoidCollisions={false} align="end" className="w-[17.5rem]">
          <PopoverHeader
            leading={
              <img
                src={PHOTO}
                alt=""
                className="size-10 rounded-full object-cover"
              />
            }
            title="Maya Chen"
            description="maya@orbit.co"
            trailing={
              <span className="rounded-full bg-[#F7F7F6] px-2 py-0.5 text-[11px] font-medium text-muted-foreground dark:bg-background/50">
                Pro
              </span>
            }
          />
          <PopoverSeparator />
          <PopoverLabel>Account</PopoverLabel>
          <PopoverList>
            <PopoverItem
              leading={<UserRoundIcon className="size-[18px]" />}
              label="Profile"
              trailing="⌘P"
            />
            <PopoverItem
              leading={<CreditCardIcon className="size-[18px]" />}
              label="Billing"
              trailing="7 of 10 seats"
            />
            <PopoverItem
              leading={<SettingsIcon className="size-[18px]" />}
              label="Settings"
              trailing="⌘,"
            />
            <PopoverItem
              leading={<KeyboardIcon className="size-[18px]" />}
              label="Shortcuts"
              trailing="⌘K"
            />
          </PopoverList>
          <PopoverSeparator />
          <PopoverList>
            <PopoverItem
              destructive
              leading={<LogOutIcon className="size-[18px]" />}
              label="Log out"
            />
          </PopoverList>
        </PopoverContent>
      </Popover>
    </div>
  );
}
