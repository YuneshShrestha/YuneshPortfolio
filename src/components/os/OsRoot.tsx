"use client";

import { MobileShell } from "@/components/mobile/MobileShell";
import { BootScreen } from "@/components/os/BootScreen";
import { Desktop } from "@/components/os/Desktop";
import { SnackbarHost } from "@/components/ui/Snackbar";
import { usePlatform } from "@/hooks/usePlatform";
import { isMobilePlatform } from "@/lib/platform";

/**
 * Picks the shell for the visitor's OS. The OS is only known in the browser, so the server
 * renders just the boot screen backdrop and the shell mounts on hydration.
 */
export function OsRoot() {
  const platform = usePlatform();

  return (
    <div data-os={platform ?? undefined} className="contents">
      {platform &&
        (isMobilePlatform(platform) ? (
          <MobileShell key={platform} platform={platform} />
        ) : (
          <Desktop key={platform} platform={platform} />
        ))}
      <BootScreen />
      <SnackbarHost />
    </div>
  );
}
