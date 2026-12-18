"use client";

import { motion, type MotionStyle, useDragControls, useMotionValue, useReducedMotion } from "framer-motion";
import { type ReactNode, type RefObject, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ClassicTitleBar, LinuxTitleBar, MacTitleBar, type TitleBarProps } from "@/components/os/TitleBars";
import { cn } from "@/lib/cn";
import { getDockIconRect, playGenieAnimation } from "@/lib/genie";
import type { AppDefinition, AppId, DesktopPlatform, WindowState } from "@/types/os";

const CASCADE_STEP = 28;
const CASCADE_SLOTS = 6;
const EDGE_GAP = 16;

const variants: Record<
  DesktopPlatform,
  { origin: { top: number; left: number }; TitleBar: (props: TitleBarProps) => ReactNode; frame: string; body: string }
> = {
  windows: {
    origin: { top: 16, left: 112 },
    TitleBar: ClassicTitleBar,
    frame: "bg-chrome p-1 bevel-raised",
    body: "mt-1 bg-surface bevel-sunken",
  },
  mac: {
    origin: { top: 24, left: 48 },
    TitleBar: MacTitleBar,
    frame: "overflow-hidden rounded-xl bg-surface ring-1 ring-black/15 shadow-xl shadow-black/30",
    body: "bg-surface-muted",
  },
  linux: {
    origin: { top: 24, left: 32 },
    TitleBar: LinuxTitleBar,
    frame: "overflow-hidden rounded-xl bg-surface ring-1 ring-black/20 shadow-xl shadow-black/40",
    body: "bg-surface-muted",
  },
};

type WindowProps = {
  variant: DesktopPlatform;
  app: AppDefinition;
  state: WindowState;
  active: boolean;
  compact: boolean;
  constraintsRef: RefObject<HTMLElement | null>;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onTransitionChange?: (id: AppId, transitioning: boolean) => void;
  children: ReactNode;
};

export function Window({
  variant,
  app,
  state,
  active,
  compact,
  constraintsRef,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onTransitionChange,
  children,
}: WindowProps) {
  const controls = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const cancelGenieRef = useRef<(() => void) | null>(null);
  const [prevMinimized, setPrevMinimized] = useState(state.minimized);
  const [isRestoring, setIsRestoring] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  if (prevMinimized !== state.minimized) {
    setPrevMinimized(state.minimized);
    if (prevMinimized && !state.minimized && variant === "mac" && !reduceMotion) {
      setIsRestoring(true);
    } else if (state.minimized) {
      setIsRestoring(false);
    }
  }

  useEffect(() => {
    return () => {
      cancelGenieRef.current?.();
      cancelGenieRef.current = null;
      onTransitionChange?.(app.id, false);
    };
  }, [app.id, onTransitionChange]);

  useLayoutEffect(() => {
    if (!isRestoring) return;
    const element = sectionRef.current;
    const dockRect = getDockIconRect(app.id);

    if (!element || !dockRect) {
      setIsRestoring(false);
      return;
    }

    const winRect = element.getBoundingClientRect();
    cancelGenieRef.current?.();
    onTransitionChange?.(app.id, true);

    cancelGenieRef.current = playGenieAnimation({
      element,
      winRect,
      dockRect,
      direction: "restore",
      onComplete: () => {
        cancelGenieRef.current = null;
        setIsRestoring(false);
        onTransitionChange?.(app.id, false);
      },
    });
  }, [isRestoring, app.id, onTransitionChange]);

  const handleMinimize = useCallback(() => {
    if (isRestoring || cancelGenieRef.current) return;

    if (variant === "mac" && !reduceMotion && sectionRef.current) {
      const dockRect = getDockIconRect(app.id);
      if (dockRect) {
        const element = sectionRef.current;
        const winRect = element.getBoundingClientRect();
        onTransitionChange?.(app.id, true);
        cancelGenieRef.current = playGenieAnimation({
          element,
          winRect,
          dockRect,
          direction: "minimize",
          onComplete: () => {
            cancelGenieRef.current = null;
            onTransitionChange?.(app.id, false);
          },
        });
      }
    }

    onMinimize();
  }, [app.id, isRestoring, onMinimize, onTransitionChange, reduceMotion, variant]);

  const maximized = state.maximized || compact;
  const titleId = `window-title-${app.id}`;

  const { origin, TitleBar, frame, body } = variants[variant];
  const cascade = (state.order % CASCADE_SLOTS) * CASCADE_STEP;
  const top = origin.top + cascade;
  const left = origin.left + cascade;

  const style: MotionStyle = maximized
    ? { zIndex: state.z, x: 0, y: 0 }
    : {
        zIndex: state.z,
        x,
        y,
        top,
        left,
        width: `min(${app.size.width}px, calc(100% - ${left + EDGE_GAP}px))`,
        height: `min(${app.size.height}px, calc(100% - ${top + EDGE_GAP}px))`,
      };

  return (
    <motion.section
      ref={sectionRef}
      role="dialog"
      aria-labelledby={titleId}
      drag={!maximized}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={constraintsRef}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => setIsDragging(false)}
      onPointerDownCapture={onFocus}
      onFocusCapture={onFocus}
      aria-hidden={state.minimized || isRestoring || undefined}
      inert={state.minimized || isRestoring}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.14, ease: "easeOut" }}
      style={style}
      className={cn(
        "absolute flex flex-col",
        frame,
        maximized && "inset-0 rounded-none",
        (state.minimized || isRestoring) && "invisible pointer-events-none",
        variant === "windows" && active && "shadow-2xl shadow-chrome-dark/40",
      )}
    >
      <TitleBar
        app={app}
        titleId={titleId}
        active={active}
        maximized={maximized}
        compact={compact}
        draggable={!maximized}
        handleProps={{
          onPointerDown: (event) => !maximized && controls.start(event),
          onDoubleClick: () => !compact && onToggleMaximize(),
        }}
        onClose={onClose}
        onMinimize={handleMinimize}
        onToggleMaximize={onToggleMaximize}
      />

      <div className={cn("min-h-0 flex-1 overflow-auto select-text", body, isDragging && "pointer-events-none")}>{children}</div>

      {variant === "windows" && (
        <footer className="mt-1 flex shrink-0">
          <p className="min-w-0 flex-1 truncate px-2 py-0.5 text-micro text-ink-muted bevel-thin">{app.status}</p>
        </footer>
      )}
    </motion.section>
  );
}
