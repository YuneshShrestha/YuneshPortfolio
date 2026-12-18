"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000);
  return () => window.clearInterval(timer);
}

export function Clock() {
  // Server snapshot is empty so the time only renders in the visitor's own locale and zone.
  const time = useSyncExternalStore(
    subscribe,
    () => formatter.format(new Date()),
    () => "",
  );

  return (
    <time className="min-w-14 text-center text-ui tabular-nums" suppressHydrationWarning>
      {time}
    </time>
  );
}
