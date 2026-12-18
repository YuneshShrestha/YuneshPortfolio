"use client";

import { AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { appComponents } from "@/components/apps/registry";
import { DesktopIcon } from "@/components/os/DesktopIcon";
import { Taskbar } from "@/components/os/Taskbar";
import { Window } from "@/components/os/Window";
import { apps, appsById } from "@/data/apps";
import { profile } from "@/data/profile";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useWindowManager } from "@/hooks/useWindowManager";
import type { AppId } from "@/types/os";

const INITIAL_WINDOWS: readonly AppId[] = ["about"];
// Matches Tailwind's `sm` breakpoint: below it, windows open full screen.
const COMPACT_QUERY = "(max-width: 39.99rem)";

export function Desktop() {
  const { windows, activeId, open, close, focus, minimize, toggleMaximize } = useWindowManager(INITIAL_WINDOWS);
  const compact = useMediaQuery(COMPACT_QUERY);
  const areaRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<AppId | null>(null);

  function handleTaskClick(id: AppId) {
    if (id === activeId) minimize(id);
    else open(id);
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden font-sans text-ink select-none">
      <main
        ref={areaRef}
        onPointerDown={(event) => event.target === event.currentTarget && setSelected(null)}
        className="relative min-h-0 flex-1 overflow-hidden desktop-pattern"
      >
        <h1 className="sr-only">
          {profile.name} — {profile.headline}
        </h1>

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

        <AnimatePresence>
          {windows.map((win) => {
            const App = appComponents[win.id];
            return (
              <Window
                key={win.id}
                app={appsById[win.id]}
                state={win}
                active={win.id === activeId}
                compact={compact}
                constraintsRef={areaRef}
                onFocus={() => focus(win.id)}
                onClose={() => close(win.id)}
                onMinimize={() => minimize(win.id)}
                onToggleMaximize={() => toggleMaximize(win.id)}
              >
                <App openApp={open} />
              </Window>
            );
          })}
        </AnimatePresence>
      </main>

      <Taskbar windows={windows} activeId={activeId} onOpenApp={open} onTaskClick={handleTaskClick} />
    </div>
  );
}
