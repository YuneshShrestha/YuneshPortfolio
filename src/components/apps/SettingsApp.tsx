"use client";

import { Check, Monitor, RotateCcw, Smartphone } from "lucide-react";
import { BentoTile } from "@/components/ui/Panel";
import { RetroButton } from "@/components/ui/RetroButton";
import { setPlatformOverride, useDetectedPlatform, usePlatform, usePlatformOverride } from "@/hooks/usePlatform";
import { showSnackbar } from "@/hooks/useSnackbar";
import { cn } from "@/lib/cn";
import { isMobilePlatform, PLATFORMS } from "@/lib/platform";
import type { Platform } from "@/types/os";

export function SettingsApp() {
  const current = usePlatform();
  const detected = useDetectedPlatform();
  const override = usePlatformOverride();
  const detectedLabel = PLATFORMS.find((platform) => platform.id === detected)?.label;

  function handleSelect(target: Platform) {
    if (detected && isMobilePlatform(target) !== isMobilePlatform(detected)) {
      showSnackbar(
        isMobilePlatform(target)
          ? "Open this site on a phone to experience the mobile view."
          : "Open this site on a laptop or desktop to experience the desktop view.",
      );
      return;
    }
    setPlatformOverride(target === detected ? null : target);
  }

  return (
    <div className="flex flex-col gap-3 p-3 sm:p-4">
      <BentoTile label="Appearance">
        <p className="text-ui text-ink-muted">
          The interface matches your device{detectedLabel ? ` (${detectedLabel} detected)` : ""}. Pick another operating
          system to explore its look.
        </p>
        <fieldset className="flex flex-col gap-1.5">
          <legend className="sr-only">Operating system look</legend>
          {PLATFORMS.map((platform) => {
            const checked = platform.id === current;
            const Icon = isMobilePlatform(platform.id) ? Smartphone : Monitor;
            return (
              <label
                key={platform.id}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-os p-2.5 text-ui has-focus-visible:focus-dotted",
                  checked ? "bg-highlight text-surface" : "bg-surface-muted hover:bg-chrome-light",
                )}
              >
                <input
                  type="radio"
                  name="platform"
                  value={platform.id}
                  checked={checked}
                  onChange={() => handleSelect(platform.id)}
                  className="sr-only"
                />
                <Icon aria-hidden className="size-4 shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">
                    {platform.label}
                    {platform.id === detected && <span className="font-normal opacity-75"> · this device</span>}
                  </span>
                  <span className={cn("block text-micro", checked ? "opacity-85" : "text-ink-muted")}>
                    {platform.description}
                  </span>
                </span>
                {checked && <Check aria-hidden className="size-4 shrink-0" />}
              </label>
            );
          })}
        </fieldset>
        {override && override !== detected && (
          <RetroButton className="self-start" onClick={() => setPlatformOverride(null)}>
            <RotateCcw aria-hidden className="size-3.5" />
            Match my device
          </RetroButton>
        )}
      </BentoTile>
    </div>
  );
}
