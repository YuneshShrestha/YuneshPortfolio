"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

const formats = {
  time: new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }),
  datetime: new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }),
};

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000);
  return () => window.clearInterval(timer);
}

type ClockProps = {
  format?: keyof typeof formats;
  className?: string;
};

export function Clock({ format = "time", className = "min-w-14 text-center text-ui" }: ClockProps) {
  // Server snapshot is empty so the time only renders in the visitor's own locale and zone.
  const time = useSyncExternalStore(
    subscribe,
    () => formats[format].format(new Date()),
    () => "",
  );

  return (
    <time className={cn("tabular-nums", className)} suppressHydrationWarning>
      {time}
    </time>
  );
}
