"use client";

import { useRef } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { cn } from "@/lib/cn";
import type { AppDefinition } from "@/types/os";

type DesktopIconProps = {
  app: AppDefinition;
  selected: boolean;
  onSelect: () => void;
  onOpen: () => void;
};

/** Mouse: click selects, double-click opens. Touch, pen and keyboard: activation opens. */
export function DesktopIcon({ app, selected, onSelect, onOpen }: DesktopIconProps) {
  const pointerType = useRef<string>("");

  return (
    <button
      type="button"
      aria-label={`Open ${app.title}`}
      onPointerDown={(event) => {
        pointerType.current = event.pointerType;
      }}
      onClick={() => {
        onSelect();
        if (pointerType.current !== "mouse") onOpen();
        pointerType.current = "";
      }}
      onDoubleClick={onOpen}
      className="group flex w-20 flex-col items-center gap-1 p-1 text-center outline-none"
    >
      <AppIcon
        icon={app.icon}
        tone={app.tone}
        size="lg"
        className={cn("transition-transform group-hover:-translate-y-0.5", selected && "brightness-75")}
      />
      <span
        className={cn(
          "px-1 text-ui leading-tight text-surface",
          selected ? "bg-highlight" : "drop-shadow",
          "group-focus-visible:outline-1 group-focus-visible:outline-dotted group-focus-visible:outline-surface",
        )}
      >
        {app.label}
      </span>
    </button>
  );
}
