"use client";

import { motion, type MotionStyle, useDragControls, useMotionValue, useReducedMotion } from "framer-motion";
import { Copy, Minus, Square, X } from "lucide-react";
import type { ReactNode, RefObject } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { cn } from "@/lib/cn";
import type { AppDefinition, WindowState } from "@/types/os";

const CASCADE_STEP = 28;
const CASCADE_SLOTS = 6;
const ORIGIN = { top: 16, left: 112 };
const EDGE_GAP = 16;

type WindowProps = {
  app: AppDefinition;
  state: WindowState;
  active: boolean;
  compact: boolean;
  constraintsRef: RefObject<HTMLElement | null>;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  children: ReactNode;
};

function TitleButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onPointerDown={(event) => event.stopPropagation()}
      onClick={onClick}
      className="grid size-6 place-items-center bg-chrome text-ink bevel-raised active:bevel-sunken focus-visible:focus-dotted sm:size-5"
    >
      {children}
    </button>
  );
}

export function Window({
  app,
  state,
  active,
  compact,
  constraintsRef,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  children,
}: WindowProps) {
  const controls = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const maximized = state.maximized || compact;
  const titleId = `window-title-${app.id}`;

  const cascade = (state.order % CASCADE_SLOTS) * CASCADE_STEP;
  const top = ORIGIN.top + cascade;
  const left = ORIGIN.left + cascade;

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
      role="dialog"
      aria-labelledby={titleId}
      drag={!maximized}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={constraintsRef}
      onPointerDownCapture={onFocus}
      onFocusCapture={onFocus}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.14, ease: "easeOut" }}
      style={style}
      className={cn(
        "absolute flex flex-col bg-chrome p-1 bevel-raised",
        maximized && "inset-0",
        state.minimized && "hidden",
        active && "shadow-2xl shadow-chrome-dark/40",
      )}
    >
      <header
        onPointerDown={(event) => !maximized && controls.start(event)}
        onDoubleClick={() => !compact && onToggleMaximize()}
        className={cn(
          "flex h-8 shrink-0 touch-none items-center gap-2 px-1 select-none sm:h-7",
          active ? "titlebar-active" : "titlebar-inactive",
          !maximized && "cursor-grab active:cursor-grabbing",
        )}
      >
        <AppIcon icon={app.icon} tone={app.tone} size="sm" />
        <h2 id={titleId} className="min-w-0 flex-1 truncate text-ui font-bold text-surface">
          {app.title}
        </h2>
        <div className="flex gap-0.5">
          <TitleButton label={`Minimize ${app.title}`} onClick={onMinimize}>
            <Minus aria-hidden className="size-3" strokeWidth={3} />
          </TitleButton>
          {!compact && (
            <TitleButton label={maximized ? `Restore ${app.title}` : `Maximize ${app.title}`} onClick={onToggleMaximize}>
              {maximized ? (
                <Copy aria-hidden className="size-3" strokeWidth={2.5} />
              ) : (
                <Square aria-hidden className="size-3" strokeWidth={2.5} />
              )}
            </TitleButton>
          )}
          <span aria-hidden className="w-0.5" />
          <TitleButton label={`Close ${app.title}`} onClick={onClose}>
            <X aria-hidden className="size-3.5" strokeWidth={3} />
          </TitleButton>
        </div>
      </header>

      <div className="mt-1 min-h-0 flex-1 overflow-auto bg-surface bevel-sunken select-text">{children}</div>

      <footer className="mt-1 flex shrink-0">
        <p className="min-w-0 flex-1 truncate px-2 py-0.5 text-micro text-ink-muted bevel-thin">{app.status}</p>
      </footer>
    </motion.section>
  );
}
