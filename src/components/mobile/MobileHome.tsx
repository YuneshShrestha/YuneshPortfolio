"use client";

import { MapPin } from "lucide-react";
import { Clock } from "@/components/os/Clock";
import { AppIcon } from "@/components/ui/AppIcon";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { apps, mobileDockIds } from "@/data/apps";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import type { AppDefinition, AppId, MobilePlatform } from "@/types/os";

const dockApps = apps.filter((app) => mobileDockIds.includes(app.id));
const gridApps = apps.filter((app) => !mobileDockIds.includes(app.id));

type LauncherProps = {
  app: AppDefinition;
  platform: MobilePlatform;
  showLabel: boolean;
  onOpen: (id: AppId) => void;
};

function Launcher({ app, platform, showLabel, onOpen }: LauncherProps) {
  return (
    <button
      type="button"
      aria-label={`Open ${app.title}`}
      onClick={() => onOpen(app.id)}
      className="flex w-full flex-col items-center gap-1.5 rounded-2xl p-1 outline-none focus-visible:focus-dotted active:brightness-75"
    >
      <AppIcon icon={app.icon} tone={app.tone} size="xl" shape={platform === "ios" ? "squircle" : "circle"} />
      {showLabel && <span className="w-full truncate text-center text-micro text-white drop-shadow">{app.label}</span>}
    </button>
  );
}

function ProfileWidget({ platform }: { platform: MobilePlatform }) {
  if (platform === "android") {
    return (
      <section aria-label="At a glance" className="px-2 pt-6 pb-4 text-white drop-shadow">
        <Clock format="time" className="block text-6xl font-light tracking-tight" />
        <div className="mt-2 flex items-center gap-2.5">
          <ProfileAvatar size="sm" className="rounded-full ring-1 ring-white/30" />
          <div className="min-w-0">
            <p className="text-sm font-medium">{profile.name}</p>
            <p className="text-micro opacity-85">{profile.headline}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Profile" className="flex items-center justify-between gap-3 rounded-3xl p-4 text-white ring-1 ring-white/25 glass">
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-micro font-semibold tracking-wide uppercase opacity-80">Portfolio</p>
        <p className="text-xl font-semibold">{profile.name}</p>
        <p className="text-ui opacity-90">{profile.headline}</p>
        <p className="mt-1 flex items-center gap-1 text-micro opacity-80">
          <MapPin aria-hidden className="size-3" />
          {profile.location}
        </p>
      </div>
      <ProfileAvatar size="lg" className="rounded-2xl ring-1 ring-white/25" />
    </section>
  );
}

type MobileHomeProps = {
  platform: MobilePlatform;
  onOpenApp: (id: AppId) => void;
};

export function MobileHome({ platform, onOpenApp }: MobileHomeProps) {
  const ios = platform === "ios";

  return (
    <div className="flex h-full flex-col">
      <h1 className="sr-only">
        {profile.name} — {profile.headline}
      </h1>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-4">
        {!ios && <ProfileWidget platform={platform} />}
        <ul aria-label="Apps" className="grid grid-cols-4 gap-x-3 gap-y-5">
          {ios && (
            <li className="col-span-4">
              <ProfileWidget platform={platform} />
            </li>
          )}
          {gridApps.map((app) => (
            <li key={app.id}>
              <Launcher app={app} platform={platform} showLabel onOpen={onOpenApp} />
            </li>
          ))}
        </ul>
      </div>

      <nav aria-label={ios ? "Dock" : "Favourites"} className={cn("shrink-0 p-3", ios && "pb-5")}>
        <ul className={cn("grid grid-cols-4 gap-3", ios && "rounded-4xl p-3 ring-1 ring-white/25 glass")}>
          {dockApps.map((app) => (
            <li key={app.id}>
              <Launcher app={app} platform={platform} showLabel={false} onOpen={onOpenApp} />
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
