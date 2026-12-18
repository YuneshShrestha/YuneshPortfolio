"use client";

import { AnimatePresence } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { appComponents } from "@/components/apps/registry";
import { DesktopIcon } from "@/components/os/DesktopIcon";
import { AppGrid, Dash, TopBar } from "@/components/os/LinuxChrome";
import { Dock, MenuBar } from "@/components/os/MacChrome";
import { Taskbar } from "@/components/os/Taskbar";
import { Window } from "@/components/os/Window";
import { apps, appsById } from "@/data/apps";
import { profile } from "@/data/profile";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useWindowManager } from "@/hooks/useWindowManager";
import { cn } from "@/lib/cn";
import type { AppId, DesktopPlatform } from "@/types/os";

const INITIAL_WINDOWS: readonly AppId[] = ["about"];
// Matches Tailwind's `sm` breakpoint: below it, windows open full screen.
const COMPACT_QUERY = "(max-width: 39.99rem)";

export function Desktop({ platform }: { platform: DesktopPlatform }) {
  const { windows, activeId, open, close, focus, minimize, toggleMaximize } = useWindowManager(INITIAL_WINDOWS);
  const compact = useMediaQuery(COMPACT_QUERY);
  const areaRef = useRef<HTMLElement>(null);
  const transitioningRef = useRef<Set<AppId>>(new Set());
  const [selected, setSelected] = useState<AppId | null>(null);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const closeOverview = useCallback(() => setOverviewOpen(false), []);
  const toggleOverview = useCallback(() => setOverviewOpen((value) => !value), []);

  const handleOpen = useCallback(
    (id: AppId) => {
      if (transitioningRef.current.has(id)) return;
      open(id);
    },
    [open],
  );

  const setWindowTransitioning = useCallback((id: AppId, transitioning: boolean) => {
    if (transitioning) transitioningRef.current.add(id);
    else transitioningRef.current.delete(id);
  }, []);

  function handleTaskClick(id: AppId) {
    if (id === activeId) minimize(id);
    else open(id);
  }

  return (
    <div
      className={cn(
        "flex h-dvh flex-col overflow-hidden font-sans text-ink select-none",
        platform === "windows" ? "desktop-pattern" : "wallpaper",
      )}
    >
      {platform === "mac" && <MenuBar activeId={activeId} onOpenApp={handleOpen} />}
      {platform === "linux" && (
        <TopBar overviewOpen={overviewOpen} onToggleOverview={toggleOverview} onOpenApp={open} />
      )}

      <div className="flex min-h-0 flex-1 flex-col-reverse sm:flex-row">
        {platform === "linux" && (
          <Dash
            windows={windows}
            activeId={activeId}
            overviewOpen={overviewOpen}
            onOpenApp={open}
            onToggleOverview={toggleOverview}
          />
        )}

        <main
          ref={areaRef}
          onPointerDown={(event) => event.target === event.currentTarget && setSelected(null)}
          className="relative min-h-0 flex-1 overflow-hidden"
        >
          <h1 className="sr-only">
            {profile.name} — {profile.headline}
          </h1>

          {platform === "windows" && (
            <ul
              aria-label="Desktop"
              className="grid grid-cols-4 justify-items-center gap-y-3 p-3 sm:absolute sm:inset-y-0 sm:left-0 sm:flex sm:flex-col sm:flex-wrap sm:content-start sm:gap-2"
            >
              {apps.map((app) => (
                <li key={app.id}>
                  <DesktopIcon
                    app={app}
                    selected={selected === app.id}
                    onSelect={() => setSelected(app.id)}
                    onOpen={() => open(app.id)}
                  />
                </li>
              ))}
            </ul>
          )}

          <AnimatePresence>
            {windows.map((win) => {
              const App = appComponents[win.id];
              return (
                <Window
                  key={win.id}
                  variant={platform}
                  app={appsById[win.id]}
                  state={win}
                  active={win.id === activeId}
                  compact={compact}
                  constraintsRef={areaRef}
                  onFocus={() => focus(win.id)}
                  onClose={() => close(win.id)}
                  onMinimize={() => minimize(win.id)}
                  onToggleMaximize={() => toggleMaximize(win.id)}
                  onTransitionChange={setWindowTransitioning}
                >
                  <App openApp={open} />
                </Window>
              );
            })}
          </AnimatePresence>

          {platform === "linux" && <AppGrid open={overviewOpen} onOpenApp={open} onClose={closeOverview} />}
        </main>
      </div>

      {platform === "mac" && <Dock windows={windows} onOpenApp={handleOpen} />}
      {platform === "windows" && (
        <Taskbar windows={windows} activeId={activeId} onOpenApp={open} onTaskClick={handleTaskClick} />
      )}
    </div>
  );
}
