"use client";

import { useEffect, useRef, useState } from "react";
import { Clock } from "@/components/os/Clock";
import { StartLogo } from "@/components/os/StartLogo";
import { StartMenu } from "@/components/os/StartMenu";
import { AppIcon } from "@/components/ui/AppIcon";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { appsById } from "@/data/apps";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import type { AppId, WindowState } from "@/types/os";

type TaskbarProps = {
  windows: readonly WindowState[];
  activeId: AppId | null;
  onOpenApp: (id: AppId) => void;
  onTaskClick: (id: AppId) => void;
};

const START_MENU_ID = "start-menu";

export function Taskbar({ windows, activeId, onOpenApp, onTaskClick }: TaskbarProps) {
  const [startOpen, setStartOpen] = useState(false);
  const startRef = useRef<HTMLDivElement>(null);
  const startButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!startOpen) return;
    function handlePointerDown(event: PointerEvent) {
      if (!startRef.current?.contains(event.target as Node)) setStartOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [startOpen]);

  function closeStart() {
    setStartOpen(false);
    startButtonRef.current?.focus();
  }

  return (
    <nav
      aria-label="Taskbar"
      className="relative z-50 flex h-taskbar shrink-0 items-center gap-1 bg-chrome px-1 edge-top"
    >
      <div ref={startRef} className="relative h-8">
        <button
          ref={startButtonRef}
          type="button"
          aria-haspopup="menu"
          aria-expanded={startOpen}
          aria-controls={startOpen ? START_MENU_ID : undefined}
          onClick={() => setStartOpen((open) => !open)}
          className={cn(
            "flex h-8 items-center gap-1.5 bg-chrome px-2 text-ui font-bold focus-visible:focus-dotted",
            startOpen ? "bevel-sunken" : "bevel-raised",
          )}
        >
          <StartLogo />
          Start
        </button>
        {startOpen && <StartMenu id={START_MENU_ID} onOpenApp={onOpenApp} onClose={closeStart} />}
      </div>

      <span aria-hidden className="mx-0.5 h-7 w-0.5 bevel-thin" />

      <ul className="flex min-w-0 flex-1 gap-1" aria-label="Open windows">
        {windows.map((win) => {
          const app = appsById[win.id];
          const pressed = win.id === activeId;
          return (
            <li key={win.id} className="min-w-0 max-w-44 flex-1">
              <button
                type="button"
                aria-pressed={pressed}
                aria-label={app.title}
                onClick={() => onTaskClick(win.id)}
                className={cn(
                  "flex h-8 w-full items-center justify-center gap-1.5 px-1.5 text-ui focus-visible:focus-dotted sm:justify-start",
                  pressed ? "bg-chrome-light font-bold bevel-sunken" : "bg-chrome bevel-raised",
                )}
              >
                <AppIcon icon={app.icon} tone={app.tone} size="sm" />
                <span className="hidden truncate sm:inline">{app.title}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex h-8 items-center gap-2 px-2 bevel-thin">
        <a
          href={profile.links.github.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="hidden hover:text-title sm:block"
        >
          <BrandIcon brand="github" className="size-3.5" />
        </a>
        <a
          href={profile.links.linkedin.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="hidden hover:text-title sm:block"
        >
          <BrandIcon brand="linkedin" className="size-3.5" />
        </a>
        <Clock />
      </div>
    </nav>
  );
}
