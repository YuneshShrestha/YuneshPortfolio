"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BatteryFull, Grip, Power, Volume2, Wifi } from "lucide-react";
import { useEffect } from "react";
import { Clock } from "@/components/os/Clock";
import { SystemMenuButton } from "@/components/os/SystemMenu";
import { AppIcon } from "@/components/ui/AppIcon";
import { apps } from "@/data/apps";
import { cn } from "@/lib/cn";
import type { AppId, WindowState } from "@/types/os";

const barItem = "flex h-full items-center gap-2 rounded-full px-3 hover:bg-white/15 focus-visible:focus-dotted";

type TopBarProps = {
  overviewOpen: boolean;
  onToggleOverview: () => void;
  onOpenApp: (id: AppId) => void;
};

export function TopBar({ overviewOpen, onToggleOverview, onOpenApp }: TopBarProps) {
  return (
    <nav
      aria-label="Top bar"
      className="relative z-50 flex h-8 shrink-0 items-center bg-black px-1.5 py-1 text-ui font-semibold text-white"
    >
      <div className="flex h-full flex-1">
        <button
          type="button"
          aria-pressed={overviewOpen}
          onClick={onToggleOverview}
          className={cn(barItem, overviewOpen && "bg-white/20")}
        >
          Activities
        </button>
      </div>
      <Clock format="datetime" className="px-3" />
      <div className="flex h-full flex-1 justify-end">
        <SystemMenuButton
          id="system-menu"
          label="System"
          align="right"
          onOpenApp={onOpenApp}
          className={barItem}
          openClassName="bg-white/20"
        >
          <span aria-hidden className="flex items-center gap-2.5">
            <Wifi className="size-3.5" />
            <Volume2 className="size-3.5 max-sm:hidden" />
            <BatteryFull className="size-4" />
            <Power className="size-3.5" />
          </span>
          <span className="sr-only">System menu</span>
        </SystemMenuButton>
      </div>
    </nav>
  );
}

type DashProps = {
  windows: readonly WindowState[];
  activeId: AppId | null;
  overviewOpen: boolean;
  onOpenApp: (id: AppId) => void;
  onToggleOverview: () => void;
};

const dashButton = "group relative grid place-items-center rounded-xl p-1.5 hover:bg-white/15 focus-visible:focus-dotted";

/** Ubuntu-style dock: vertical on the left from `sm`, along the bottom on small screens. */
export function Dash({ windows, activeId, overviewOpen, onOpenApp, onToggleOverview }: DashProps) {
  const running = new Set(windows.map((win) => win.id));

  return (
    <nav
      aria-label="Dash"
      className="relative z-40 flex shrink-0 items-center justify-between gap-1 overflow-auto bg-black/70 p-1.5 backdrop-blur-md sm:flex-col"
    >
      <ul className="flex gap-1 sm:flex-col">
        {apps.map((app) => (
          <li key={app.id}>
            <button
              type="button"
              aria-label={`Open ${app.title}`}
              title={app.title}
              onClick={() => onOpenApp(app.id)}
              className={cn(dashButton, app.id === activeId && "bg-white/10")}
            >
              <AppIcon icon={app.icon} tone={app.tone} size="md" shape="squircle" className="sm:size-10" />
              {running.has(app.id) && (
                <span
                  aria-hidden
                  className="absolute bottom-0 size-1 rounded-full bg-white sm:top-1/2 sm:bottom-auto sm:left-0 sm:-translate-y-1/2"
                />
              )}
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-label="Show applications"
        aria-pressed={overviewOpen}
        title="Show applications"
        onClick={onToggleOverview}
        className={cn(dashButton, "text-white")}
      >
        <Grip aria-hidden className="size-8 p-1 sm:size-10 sm:p-2" />
      </button>
    </nav>
  );
}

type AppGridProps = {
  open: boolean;
  onOpenApp: (id: AppId) => void;
  onClose: () => void;
};

/** Full-screen application grid shown by Activities / "Show applications". */
export function AppGrid({ open, onOpenApp, onClose }: AppGridProps) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Applications"
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.04 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          onClick={(event) => event.target === event.currentTarget && onClose()}
          className="absolute inset-0 z-30 flex items-center justify-center overflow-auto p-6 glass-dark"
        >
          <ul className="grid grid-cols-3 gap-4 sm:grid-cols-4 sm:gap-8">
            {apps.map((app) => (
              <li key={app.id}>
                <button
                  type="button"
                  onClick={() => {
                    onOpenApp(app.id);
                    onClose();
                  }}
                  className="flex w-24 flex-col items-center gap-2 rounded-2xl p-3 text-ui text-white hover:bg-white/10 focus-visible:focus-dotted"
                >
                  <AppIcon icon={app.icon} tone={app.tone} size="xl" shape="squircle" />
                  <span className="w-full truncate text-center">{app.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
