"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { usePlatform } from "@/hooks/usePlatform";
import { isMobilePlatform } from "@/lib/platform";
import type { Platform } from "@/types/os";
import { StartLogo } from "@/components/os/StartLogo";
import { BOOT_DURATION_MS, BOOT_STORAGE_KEY } from "@/lib/boot";

/**
 * Plays once per browser session. Repeat visits are hidden before first paint by an
 * inline script in the root layout that sets `data-booted` on <html>.
 */
const barTransition = { duration: BOOT_DURATION_MS / 1000, ease: "easeInOut" } as const;

function BootContent({ platform }: { platform: Platform }) {
  if (platform === "windows") {
    return (
      <>
        <div className="flex items-center gap-4">
          <StartLogo size="lg" />
          <p className="text-4xl font-semibold tracking-tight">
            YUNESH OS <span className="text-title-end">95</span>
          </p>
        </div>
        <div className="h-5 w-64 bg-chrome p-0.5 bevel-sunken">
          <motion.div
            className="h-full progress-blocks"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={barTransition}
          />
        </div>
        <p className="text-ui text-chrome-shadow">Starting YUNESH OS 95… click or press any key to skip</p>
      </>
    );
  }

  if (isMobilePlatform(platform)) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center gap-4"
      >
        <StartLogo size="lg" />
        <p className="text-lg font-medium tracking-wide">YUNESH OS</p>
      </motion.div>
    );
  }

  return (
    <>
      <StartLogo size="lg" />
      <div className="h-1 w-48 overflow-hidden rounded-full bg-white/20">
        <motion.div
          className="h-full rounded-full bg-white"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={barTransition}
        />
      </div>
      <p className="sr-only">Starting YUNESH OS</p>
    </>
  );
}

export function BootScreen() {
  const [visible, setVisible] = useState(true);
  const platform = usePlatform();

  const dismiss = useCallback(() => {
    setVisible(false);
    try {
      sessionStorage.setItem(BOOT_STORAGE_KEY, "1");
    } catch {
      // Storage can be unavailable (private mode); the boot screen simply plays again.
    }
  }, []);

  useEffect(() => {
    if (document.documentElement.dataset.booted) return;
    let timer: number | undefined;

    // Dismiss once the page has fully loaded. performance.now() counts from navigation
    // start, so a slow load closes immediately instead of adding the minimum on top.
    function scheduleDismiss() {
      timer = window.setTimeout(dismiss, Math.max(0, BOOT_DURATION_MS - performance.now()));
    }

    if (document.readyState === "complete") scheduleDismiss();
    else window.addEventListener("load", scheduleDismiss, { once: true });
    window.addEventListener("keydown", dismiss, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", scheduleDismiss);
      window.removeEventListener("keydown", dismiss);
    };
  }, [dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-boot-screen
          role="status"
          aria-live="polite"
          onClick={dismiss}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-100 flex cursor-pointer flex-col items-center justify-center gap-8 bg-chrome-dark font-sans text-surface"
        >
          {platform && <BootContent platform={platform} />}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
