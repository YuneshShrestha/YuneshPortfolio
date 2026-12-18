"use client";

import { Copy, Maximize2, Minus, Square, X } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { cn } from "@/lib/cn";
import type { AppDefinition } from "@/types/os";

export type TitleBarProps = {
  app: AppDefinition;
  titleId: string;
  active: boolean;
  maximized: boolean;
  compact: boolean;
  draggable: boolean;
  /** Pointer and double-click handlers that drive dragging and maximizing. */
  handleProps: HTMLAttributes<HTMLElement>;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
};

type ControlProps = { label: string; onClick: () => void; className: string; children: ReactNode };

function Control({ label, onClick, className, children }: ControlProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onPointerDown={(event) => event.stopPropagation()}
      onClick={onClick}
      className={className}
    >
      {children}
    </button>
  );
}

const headerBase = "flex shrink-0 touch-none items-center select-none";

export function ClassicTitleBar(props: TitleBarProps) {
  const { app, titleId, active, maximized, compact, draggable, handleProps } = props;
  const button =
    "grid size-6 place-items-center bg-chrome text-ink bevel-raised active:bevel-sunken focus-visible:focus-dotted sm:size-5";

  return (
    <header
      {...handleProps}
      className={cn(
        headerBase,
        "h-8 gap-2 px-1 sm:h-7",
        active ? "titlebar-active" : "titlebar-inactive",
        draggable && "cursor-grab active:cursor-grabbing",
      )}
    >
      <AppIcon icon={app.icon} tone={app.tone} size="sm" />
      <h2 id={titleId} className="min-w-0 flex-1 truncate text-ui font-bold text-surface">
        {app.title}
      </h2>
      <div className="flex gap-0.5">
        <Control label={`Minimize ${app.title}`} onClick={props.onMinimize} className={button}>
          <Minus aria-hidden className="size-3" strokeWidth={3} />
        </Control>
        {!compact && (
          <Control
            label={maximized ? `Restore ${app.title}` : `Maximize ${app.title}`}
            onClick={props.onToggleMaximize}
            className={button}
          >
            {maximized ? (
              <Copy aria-hidden className="size-3" strokeWidth={2.5} />
            ) : (
              <Square aria-hidden className="size-3" strokeWidth={2.5} />
            )}
          </Control>
        )}
        <span aria-hidden className="w-0.5" />
        <Control label={`Close ${app.title}`} onClick={props.onClose} className={button}>
          <X aria-hidden className="size-3.5" strokeWidth={3} />
        </Control>
      </div>
    </header>
  );
}

const lightClass = {
  close: { on: "bg-light-close", off: "bg-chrome-shadow/40 group-hover/lights:bg-light-close" },
  minimize: { on: "bg-light-minimize", off: "bg-chrome-shadow/40 group-hover/lights:bg-light-minimize" },
  zoom: { on: "bg-light-zoom", off: "bg-chrome-shadow/40 group-hover/lights:bg-light-zoom" },
};

/** Traffic-light controls on the left, centred title. Glyphs appear on hover like the real thing. */
export function MacTitleBar(props: TitleBarProps) {
  const { app, titleId, active, compact, draggable, handleProps } = props;
  const light = (kind: keyof typeof lightClass) =>
    cn(
      "grid size-3 place-items-center rounded-full text-black/60 ring-1 ring-black/10 focus-visible:focus-dotted",
      active ? lightClass[kind].on : lightClass[kind].off,
    );

  return (
    <header
      {...handleProps}
      className={cn(headerBase, "relative h-10 gap-3 border-b border-black/10 bg-chrome px-3.5", draggable && "cursor-default")}
    >
      <div className="group/lights z-10 flex gap-2">
        <Control label={`Close ${app.title}`} onClick={props.onClose} className={light("close")}>
          <X aria-hidden className="size-2 opacity-0 group-hover/lights:opacity-100" strokeWidth={3} />
        </Control>
        <Control label={`Minimize ${app.title}`} onClick={props.onMinimize} className={light("minimize")}>
          <Minus aria-hidden className="size-2 opacity-0 group-hover/lights:opacity-100" strokeWidth={3} />
        </Control>
        {!compact && (
          <Control label={`Zoom ${app.title}`} onClick={props.onToggleMaximize} className={light("zoom")}>
            <Maximize2 aria-hidden className="size-2 opacity-0 group-hover/lights:opacity-100" strokeWidth={3} />
          </Control>
        )}
      </div>
      <h2
        id={titleId}
        className={cn(
          "pointer-events-none absolute inset-x-24 truncate text-center text-ui font-semibold",
          active ? "text-ink" : "text-ink-subtle",
        )}
      >
        {app.title}
      </h2>
    </header>
  );
}

/** GNOME / libadwaita header bar: centred bold title, round controls on the right. */
export function LinuxTitleBar(props: TitleBarProps) {
  const { app, titleId, active, maximized, compact, draggable, handleProps } = props;
  const button =
    "grid size-6 place-items-center rounded-full bg-black/5 text-ink hover:bg-black/10 active:bg-black/15 focus-visible:focus-dotted";

  return (
    <header
      {...handleProps}
      className={cn(headerBase, "relative h-12 gap-2 bg-chrome px-2.5", !active && "text-ink-subtle", draggable && "cursor-default")}
    >
      <AppIcon icon={app.icon} tone={app.tone} size="sm" shape="squircle" />
      <h2
        id={titleId}
        className="pointer-events-none absolute inset-x-28 truncate text-center text-sm font-bold"
      >
        {app.title}
      </h2>
      <div className="ml-auto flex gap-3">
        <Control label={`Minimize ${app.title}`} onClick={props.onMinimize} className={button}>
          <Minus aria-hidden className="size-3.5" strokeWidth={2.5} />
        </Control>
        {!compact && (
          <Control
            label={maximized ? `Restore ${app.title}` : `Maximize ${app.title}`}
            onClick={props.onToggleMaximize}
            className={button}
          >
            {maximized ? (
              <Copy aria-hidden className="size-3" strokeWidth={2.5} />
            ) : (
              <Square aria-hidden className="size-3" strokeWidth={2.5} />
            )}
          </Control>
        )}
        <Control label={`Close ${app.title}`} onClick={props.onClose} className={button}>
          <X aria-hidden className="size-3.5" strokeWidth={2.5} />
        </Control>
      </div>
    </header>
  );
}
