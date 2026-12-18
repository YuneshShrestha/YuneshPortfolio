"use client";

import { BatteryFull, Wifi } from "lucide-react";
import { Clock } from "@/components/os/Clock";
import { StartLogo } from "@/components/os/StartLogo";
import { SystemMenuButton } from "@/components/os/SystemMenu";
import { AppIcon } from "@/components/ui/AppIcon";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { apps, appsById } from "@/data/apps";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import type { AppId, WindowState } from "@/types/os";

type MenuBarProps = {
  activeId: AppId | null;
  onOpenApp: (id: AppId) => void;
};

const barItem = "flex h-full items-center rounded px-2 hover:bg-white/20 focus-visible:focus-dotted";

export function MenuBar({ activeId, onOpenApp }: MenuBarProps) {
  return (
    <nav aria-label="Menu bar" className="relative z-50 flex h-7 shrink-0 items-center gap-1 px-2 text-ui text-white glass-dark">
      <SystemMenuButton
        id="logo-menu"
        label={profile.name}
        align="left"
        onOpenApp={onOpenApp}
        className={barItem}
        openClassName="bg-white/20"
      >
        <StartLogo />
        <span className="sr-only">{profile.name} menu</span>
      </SystemMenuButton>
      <p className="truncate px-1 font-bold">{activeId ? appsById[activeId].title : "Desktop"}</p>

      <div className="ml-auto flex h-full items-center gap-1">
        <a href={profile.links.github.href} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={cn(barItem, "max-sm:hidden")}>
          <BrandIcon brand="github" className="size-3.5" />
        </a>
        <a href={profile.links.linkedin.href} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={cn(barItem, "max-sm:hidden")}>
          <BrandIcon brand="linkedin" className="size-3.5" />
        </a>
        <span aria-hidden className="flex items-center gap-3 px-2 max-sm:hidden">
          <Wifi className="size-3.5" />
          <BatteryFull className="size-4" />
        </span>
        <Clock format="datetime" className="px-2" />
      </div>
    </nav>
  );
}

type DockProps = {
  windows: readonly WindowState[];
  onOpenApp: (id: AppId) => void;
};

export function Dock({ windows, onOpenApp }: DockProps) {
  const running = new Set(windows.map((win) => win.id));

  return (
    <nav aria-label="Dock" className="relative z-40 flex shrink-0 justify-center px-2 pb-2">
      <ul className="flex max-w-full items-end gap-1.5 overflow-x-auto rounded-2xl p-1.5 ring-1 ring-white/30 glass sm:gap-2 sm:p-2">
        {apps.map((app) => (
          <li key={app.id} className="flex flex-col items-center">
            <button
              type="button"
              data-dock-app={app.id}
              aria-label={`Open ${app.title}`}
              title={app.title}
              onClick={() => onOpenApp(app.id)}
              className="group rounded-xl outline-none focus-visible:focus-dotted"
            >
              <AppIcon
                icon={app.icon}
                tone={app.tone}
                size="lg"
                shape="squircle"
                className="origin-bottom transition-transform duration-150 group-hover:-translate-y-1 group-hover:scale-110 group-active:brightness-75"
              />
            </button>
            <span aria-hidden className={cn("mt-1 size-1 rounded-full", running.has(app.id) ? "bg-white/90" : "bg-transparent")} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
