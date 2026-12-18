"use client";

import { Download } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { apps } from "@/data/apps";
import { profile } from "@/data/profile";
import type { AppId } from "@/types/os";

type StartMenuProps = {
  id: string;
  onOpenApp: (id: AppId) => void;
  onClose: () => void;
};

const itemClass =
  "flex w-full items-center gap-3 px-3 py-1.5 text-left text-ui hover:bg-highlight hover:text-surface focus-visible:bg-highlight focus-visible:text-surface focus-visible:outline-none";

function ItemIcon({ children }: { children: ReactNode }) {
  return <span className="grid size-5 shrink-0 place-items-center">{children}</span>;
}

export function StartMenu({ id, onOpenApp, onClose }: StartMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    const index = items.indexOf(document.activeElement as HTMLElement);
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];

    if (step) {
      event.preventDefault();
      items[(index + step + items.length) % items.length]?.focus();
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      items[event.key === "Home" ? 0 : items.length - 1]?.focus();
    } else if (event.key === "Escape" || event.key === "Tab") {
      onClose();
    }
  }

  return (
    <div
      ref={menuRef}
      id={id}
      role="menu"
      aria-label="Start"
      onKeyDown={handleKeyDown}
      className="absolute bottom-full left-1 z-10 flex bg-chrome p-0.5 bevel-raised"
    >
      <div aria-hidden className="flex w-7 items-end justify-center titlebar-vertical pb-2">
        <span className="rotate-180 font-mono text-ui font-bold tracking-widest text-surface text-vertical">
          YUNESH OS <span className="text-chrome-light">95</span>
        </span>
      </div>
      <div className="flex min-w-56 flex-col py-1">
        {apps.map((app) => (
          <button
            key={app.id}
            type="button"
            role="menuitem"
            tabIndex={-1}
            className={itemClass}
            onClick={() => {
              onOpenApp(app.id);
              onClose();
            }}
          >
            <AppIcon icon={app.icon} tone={app.tone} size="sm" />
            {app.title}
          </button>
        ))}
        <hr className="mx-1 my-1 border-t border-chrome-shadow border-b-surface" />
        <a role="menuitem" tabIndex={-1} className={itemClass} href={profile.resume.href} download={profile.resume.fileName} onClick={onClose}>
          <ItemIcon>
            <Download aria-hidden className="size-4" />
          </ItemIcon>
          Download {profile.resume.fileName}
        </a>
        <a role="menuitem" tabIndex={-1} className={itemClass} href={profile.links.github.href} target="_blank" rel="noopener noreferrer" onClick={onClose}>
          <ItemIcon>
            <BrandIcon brand="github" />
          </ItemIcon>
          GitHub
        </a>
        <a role="menuitem" tabIndex={-1} className={itemClass} href={profile.links.linkedin.href} target="_blank" rel="noopener noreferrer" onClick={onClose}>
          <ItemIcon>
            <BrandIcon brand="linkedin" />
          </ItemIcon>
          LinkedIn
        </a>
      </div>
    </div>
  );
}
