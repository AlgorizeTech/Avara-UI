"use client";

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/custom/blocks/MenubarBlock";
import {
  ArchiveIcon,
  CopyIcon,
  DownloadIcon,
  FileIcon,
  FolderOpenIcon,
  InfoIcon,
  LogOutIcon,
  Link2Icon,
  MailIcon,
  PrinterIcon,
  RotateCcwIcon,
  RotateCwIcon,
  SettingsIcon,
  ScissorsIcon,
  SearchIcon,
  Share2Icon,
  Trash2Icon,
  UserIcon,
  UsersIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "@/components/custom/ui/animated-icons";

function EditorMenu() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <Menubar defaultValue="file">
        <MenubarMenu value="file">
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem icon={FileIcon} shortcut="⌘N">New document</MenubarItem>
            <MenubarItem icon={FolderOpenIcon} shortcut="⌘O">Open…</MenubarItem>
            <MenubarSub>
              <MenubarSubTrigger icon={Share2Icon}>Share</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem icon={MailIcon}>Email link</MenubarItem>
                <MenubarItem icon={Link2Icon}>Copy link</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem icon={DownloadIcon} shortcut="⇧⌘E">Export as PDF</MenubarItem>
            <MenubarItem icon={PrinterIcon} shortcut="⌘P">Print</MenubarItem>
            <MenubarSeparator />
            <MenubarItem icon={Trash2Icon} destructive>Move to trash</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="edit">
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem icon={RotateCcwIcon} shortcut="⌘Z">Undo</MenubarItem>
            <MenubarItem icon={RotateCwIcon} shortcut="⇧⌘Z">Redo</MenubarItem>
            <MenubarSeparator />
            <MenubarItem icon={ScissorsIcon} shortcut="⌘X">Cut</MenubarItem>
            <MenubarItem icon={CopyIcon} shortcut="⌘C">Copy</MenubarItem>
            <MenubarItem icon={SearchIcon} shortcut="⌘F">Find…</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="view">
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem defaultChecked>Show toolbar</MenubarCheckboxItem>
            <MenubarCheckboxItem>Show ruler</MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarLabel>Zoom</MenubarLabel>
            <MenubarRadioGroup defaultValue="100">
              <MenubarRadioItem value="75">75%</MenubarRadioItem>
              <MenubarRadioItem value="100">100%</MenubarRadioItem>
              <MenubarRadioItem value="150">150%</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="help">
          <MenubarTrigger>Help</MenubarTrigger>
          <MenubarContent align="end">
            <MenubarItem icon={ArchiveIcon}>What&apos;s new</MenubarItem>
            <MenubarItem icon={SearchIcon} shortcut="⌘/">Search help</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  );
}

function WindowMenu() {
  return (
    <div className="mx-auto w-full max-w-2xl rounded-[1.75rem] bg-card p-1.5 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <Menubar variant="window" defaultValue="profiles">
        <MenubarMenu value="app">
          <MenubarTrigger>Nexus</MenubarTrigger>
          <MenubarContent>
            <MenubarItem icon={InfoIcon}>About Nexus</MenubarItem>
            <MenubarItem icon={SettingsIcon} shortcut="⌘,">Settings</MenubarItem>
            <MenubarSeparator />
            <MenubarItem icon={LogOutIcon} shortcut="⌘Q">Quit</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="edit">
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem icon={RotateCcwIcon} shortcut="⌘Z">Undo</MenubarItem>
            <MenubarItem icon={RotateCwIcon} shortcut="⇧⌘Z">Redo</MenubarItem>
            <MenubarSeparator />
            <MenubarItem icon={CopyIcon} shortcut="⌘C">Copy</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="view">
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarItem icon={ZoomInIcon} shortcut="⌘+">Zoom in</MenubarItem>
            <MenubarItem icon={ZoomOutIcon} shortcut="⌘−">Zoom out</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="profiles">
          <MenubarTrigger>Profiles</MenubarTrigger>
          <MenubarContent>
            <MenubarLabel>Switch profile</MenubarLabel>
            <MenubarRadioGroup defaultValue="work">
              <MenubarRadioItem value="personal">Personal</MenubarRadioItem>
              <MenubarRadioItem value="work">Work</MenubarRadioItem>
              <MenubarRadioItem value="guest">Guest</MenubarRadioItem>
            </MenubarRadioGroup>
            <MenubarSeparator />
            <MenubarItem icon={UsersIcon}>Manage profiles…</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
        <span className="grid size-12 place-items-center rounded-2xl bg-[#F7F7F6] text-muted-foreground dark:bg-background/50">
          <UserIcon className="size-5" />
        </span>
        <p className="text-sm font-medium text-foreground">Workspace</p>
        <p className="max-w-xs text-xs text-muted-foreground">Open a menu, then slide across the bar to switch between them.</p>
      </div>
    </div>
  );
}

export default function MenubarDemo({ variant = "floating" }: { variant?: "floating" | "window" }) {
  return (
    <div className="w-full p-4 sm:p-6 md:p-8">
      {variant === "window" ? <WindowMenu /> : <EditorMenu />}
    </div>
  );
}
