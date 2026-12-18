"use client";

import { Download, Info, Settings } from "lucide-react";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { profile } from "@/data/profile";
import { useMenuKeyboard, useOutsidePress } from "@/hooks/useMenu";
import { cn } from "@/lib/cn";
import type { AppId } from "@/types/os";

type SystemMenuProps = {
  id: string;
  label: string;
  align: "left" | "right";
  onOpenApp: (id: AppId) => void;
  onClose: () => void;
};

const itemClass =
  "flex w-full items-center gap-2.5 rounded-md px-2.5 py-1 text-left text-ui hover:bg-highlight hover:text-surface focus-visible:bg-highlight focus-visible:text-surface focus-visible:outline-none";

function Item({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <>
      <span aria-hidden className="grid size-4 shrink-0 place-items-center">
        {icon}
      </span>
      {children}
    </>
  );
}

/** Modern drop-down used by the Mac logo menu and the Linux system menu. */
export function SystemMenu({ id, label, align, onOpenApp, onClose }: SystemMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const handleKeyDown = useMenuKeyboard(menuRef, onClose);

  function openApp(appId: AppId) {
    onOpenApp(appId);
    onClose();
  }

  return (
    <div
      ref={menuRef}
      id={id}
      role="menu"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className={cn(
        "absolute top-full z-10 mt-1 flex min-w-60 flex-col rounded-lg bg-surface/85 p-1 text-ink shadow-xl ring-1 ring-black/10 backdrop-blur-xl",
        align === "left" ? "left-0" : "right-0",
      )}
    >
      <button type="button" role="menuitem" tabIndex={-1} className={itemClass} onClick={() => openApp("about")}>
        <Item icon={<Info className="size-4" />}>About {profile.name}</Item>
      </button>
      <button type="button" role="menuitem" tabIndex={-1} className={itemClass} onClick={() => openApp("settings")}>
        <Item icon={<Settings className="size-4" />}>Settings…</Item>
      </button>
      <hr className="mx-2 my-1 border-line" />
      <a role="menuitem" tabIndex={-1} className={itemClass} href={profile.resume.href} download={profile.resume.fileName} onClick={onClose}>
        <Item icon={<Download className="size-4" />}>Download {profile.resume.fileName}</Item>
      </a>
      <a role="menuitem" tabIndex={-1} className={itemClass} href={profile.links.github.href} target="_blank" rel="noopener noreferrer" onClick={onClose}>
        <Item icon={<BrandIcon brand="github" />}>GitHub</Item>
      </a>
      <a role="menuitem" tabIndex={-1} className={itemClass} href={profile.links.linkedin.href} target="_blank" rel="noopener noreferrer" onClick={onClose}>
        <Item icon={<BrandIcon brand="linkedin" />}>LinkedIn</Item>
      </a>
    </div>
  );
}

type SystemMenuButtonProps = Omit<SystemMenuProps, "onClose"> & {
  className: string;
  openClassName: string;
  children: ReactNode;
};

/** Trigger button plus its drop-down; closes on outside press, Escape or selection. */
export function SystemMenuButton({ className, openClassName, children, ...menu }: SystemMenuButtonProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dismiss = useCallback(() => setOpen(false), []);
  useOutsidePress(rootRef, open, dismiss);

  function close() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <div ref={rootRef} className="relative flex h-full">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menu.id : undefined}
        onClick={() => setOpen((value) => !value)}
        className={cn(className, open && openClassName)}
      >
        {children}
      </button>
      {open && <SystemMenu {...menu} onClose={close} />}
    </div>
  );
}
