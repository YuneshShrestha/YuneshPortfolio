"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { ArrowLeft, BatteryFull, ChevronLeft, Circle, Signal, Square, Triangle, Wifi, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { appComponents } from "@/components/apps/registry";
import { MobileHome } from "@/components/mobile/MobileHome";
import { Clock } from "@/components/os/Clock";
import { AppIcon } from "@/components/ui/AppIcon";
import { appsById } from "@/data/apps";
import { useWindowManager } from "@/hooks/useWindowManager";
import { cn } from "@/lib/cn";
import type { AppId, MobilePlatform } from "@/types/os";

const NO_INITIAL_APPS: readonly AppId[] = [];

function StatusBar({ platform, onSurface }: { platform: MobilePlatform; onSurface: boolean }) {
  const ios = platform === "ios";
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-between transition-colors",
        ios ? "h-11 px-7 text-sm font-semibold" : "h-7 px-4 text-micro font-medium",
        onSurface ? (ios ? "bg-surface text-ink" : "bg-chrome text-ink") : "text-white",
      )}
    >
      <Clock format="time" className="tabular-nums" />
      <span aria-hidden className="flex items-center gap-1.5">
        <Signal className={ios ? "size-4" : "size-3.5"} />
        <Wifi className={ios ? "size-4" : "size-3.5"} />
        <BatteryFull className={ios ? "size-5" : "size-4"} />
      </span>
    </div>
  );
}

type AppScreenProps = {
  id: AppId;
  platform: MobilePlatform;
  onBack: () => void;
  onOpenApp: (id: AppId) => void;
};

function AppScreen({ id, platform, onBack, onOpenApp }: AppScreenProps) {
  const app = appsById[id];
  const App = appComponents[id];
  const reduceMotion = useReducedMotion();
  const ios = platform === "ios";
  const titleId = `mobile-title-${id}`;

  return (
    <motion.section
      role="dialog"
      aria-labelledby={titleId}
      initial={reduceMotion ? { opacity: 0 } : ios ? { opacity: 0, scale: 0.85 } : { opacity: 0, y: 48 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : ios ? { opacity: 0, scale: 0.85 } : { opacity: 0, y: 48 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="absolute inset-0 z-10 flex flex-col bg-surface-muted text-ink"
    >
      {ios ? (
        <header className="relative flex h-11 shrink-0 items-center border-b border-line bg-surface/90 px-2 backdrop-blur-md">
          <button
            type="button"
            onClick={onBack}
            className="z-10 flex items-center text-base text-title focus-visible:focus-dotted"
          >
            <ChevronLeft aria-hidden className="size-6" />
            Home
          </button>
          <h2 id={titleId} className="pointer-events-none absolute inset-x-24 truncate text-center text-base font-semibold">
            {app.title}
          </h2>
        </header>
      ) : (
        <header className="flex h-14 shrink-0 items-center gap-2 bg-chrome px-1">
          <button
            type="button"
            aria-label="Back"
            onClick={onBack}
            className="grid size-12 place-items-center rounded-full hover:bg-black/5 focus-visible:focus-dotted"
          >
            <ArrowLeft aria-hidden className="size-5" />
          </button>
          <h2 id={titleId} className="min-w-0 truncate text-lg">
            {app.title}
          </h2>
        </header>
      )}
      <div className="min-h-0 flex-1 overflow-y-auto select-text">
        <App openApp={onOpenApp} />
      </div>
    </motion.section>
  );
}

type RecentsProps = {
  ids: readonly AppId[];
  onOpen: (id: AppId) => void;
  onCloseApp: (id: AppId) => void;
  onDismiss: () => void;
};

type RecentCardProps = {
  id: AppId;
  reduceMotion: boolean | null;
  onOpen: (id: AppId) => void;
  onClose: (id: AppId) => void;
};

function RecentCard({ id, reduceMotion, onOpen, onClose }: RecentCardProps) {
  const app = appsById[id];
  const y = useMotionValue(0);
  const opacity = useTransform(y, [-180, 0], [0.2, 1]);
  const draggedRef = useRef(false);

  return (
    <motion.li
      layout={!reduceMotion}
      style={{ y, opacity }}
      initial={false}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -220 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      drag="y"
      dragConstraints={{ top: -240, bottom: 0 }}
      dragElastic={{ top: 0.5, bottom: 0.15 }}
      dragSnapToOrigin
      onDragStart={() => {
        draggedRef.current = true;
      }}
      onDragEnd={(_, info) => {
        if (info.offset.y < -80 || info.velocity.y < -400) {
          onClose(id);
        }
        requestAnimationFrame(() => {
          draggedRef.current = false;
        });
      }}
      className="flex w-3/5 shrink-0 snap-center flex-col gap-2 touch-pan-x"
    >
      <div className="flex items-center gap-2 text-ui text-white">
        <AppIcon icon={app.icon} tone={app.tone} size="sm" shape="circle" />
        <span className="min-w-0 flex-1 truncate">{app.title}</span>
        <button
          type="button"
          aria-label={`Close ${app.title}`}
          onClick={() => onClose(id)}
          className="grid size-7 place-items-center rounded-full bg-white/15 focus-visible:focus-dotted"
        >
          <X aria-hidden className="size-4" />
        </button>
      </div>
      <button
        type="button"
        aria-label={`Switch to ${app.title}`}
        onClick={() => {
          if (!draggedRef.current) onOpen(id);
        }}
        className="flex aspect-9/16 flex-col items-center justify-center gap-3 rounded-3xl bg-surface-muted text-ink shadow-2xl focus-visible:focus-dotted"
      >
        <AppIcon icon={app.icon} tone={app.tone} size="xl" shape="circle" />
        <span className="text-sm font-medium">{app.title}</span>
      </button>
    </motion.li>
  );
}

/** Android overview: cards for every running app, newest first. */
function Recents({ ids, onOpen, onCloseApp, onDismiss }: RecentsProps) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onDismiss();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onDismiss]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Recent apps"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      onClick={(event) => event.target === event.currentTarget && onDismiss()}
      className="absolute inset-0 z-20 flex flex-col justify-center gap-6 glass-dark"
    >
      {ids.length === 0 ? (
        <p className="text-center text-sm text-white/80">No recent apps</p>
      ) : (
        <>
          <ul
            onClick={(event) => event.target === event.currentTarget && onDismiss()}
            className="-mt-32 -mb-4 flex snap-x gap-4 overflow-x-auto px-10 pt-32 pb-6"
          >
            <AnimatePresence initial={false}>
              {ids.map((id) => (
                <RecentCard
                  key={id}
                  id={id}
                  reduceMotion={reduceMotion}
                  onOpen={onOpen}
                  onClose={onCloseApp}
                />
              ))}
            </AnimatePresence>
          </ul>
          <button
            type="button"
            onClick={() => ids.forEach(onCloseApp)}
            className="self-center rounded-full bg-white/15 px-4 py-2 text-ui text-white focus-visible:focus-dotted"
          >
            Clear all
          </button>
        </>
      )}
    </motion.div>
  );
}

const navButton = "grid h-full w-20 place-items-center rounded-full focus-visible:focus-dotted active:bg-white/10";

export function MobileShell({ platform }: { platform: MobilePlatform }) {
  const { windows, activeId, open, close, minimize } = useWindowManager(NO_INITIAL_APPS);
  const [recentsOpen, setRecentsOpen] = useState(false);
  const ios = platform === "ios";
  const recentIds = [...windows].sort((a, b) => b.z - a.z).map((win) => win.id);

  function openApp(id: AppId) {
    setRecentsOpen(false);
    open(id);
  }

  function goHome() {
    setRecentsOpen(false);
    if (activeId) minimize(activeId);
  }

  function goBack() {
    if (recentsOpen) setRecentsOpen(false);
    else if (activeId) close(activeId);
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden font-sans wallpaper select-none">
      <StatusBar platform={platform} onSurface={activeId !== null && !recentsOpen} />

      <main className="relative min-h-0 flex-1">
        <MobileHome platform={platform} onOpenApp={openApp} />
        <AnimatePresence>
          {activeId && (
            <AppScreen key={activeId} id={activeId} platform={platform} onBack={ios ? goHome : goBack} onOpenApp={openApp} />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {recentsOpen && (
            <Recents ids={recentIds} onOpen={openApp} onCloseApp={close} onDismiss={() => setRecentsOpen(false)} />
          )}
        </AnimatePresence>
      </main>

      {ios ? (
        activeId && (
          <div className="flex h-6 shrink-0 items-center justify-center bg-surface-muted">
            <button
              type="button"
              aria-label="Go to home screen"
              onClick={goHome}
              className="h-5 w-36 rounded-full focus-visible:focus-dotted"
            >
              <span aria-hidden className="mx-auto block h-1.5 w-full rounded-full bg-ink" />
            </button>
          </div>
        )
      ) : (
        <nav
          aria-label="Navigation bar"
          className={cn(
            "flex h-12 shrink-0 items-center justify-around px-6",
            activeId && !recentsOpen ? "bg-chrome text-ink" : "text-white",
          )}
        >
          <button type="button" aria-label="Back" onClick={goBack} className={navButton}>
            <Triangle aria-hidden className="size-3.5 -rotate-90" strokeWidth={2.5} />
          </button>
          <button type="button" aria-label="Home" onClick={goHome} className={navButton}>
            <Circle aria-hidden className="size-4" strokeWidth={2.5} />
          </button>
          <button
            type="button"
            aria-label="Recent apps"
            aria-pressed={recentsOpen}
            onClick={() => setRecentsOpen((value) => !value)}
            className={navButton}
          >
            <Square aria-hidden className="size-3.5" strokeWidth={2.5} />
          </button>
        </nav>
      )}
    </div>
  );
}
