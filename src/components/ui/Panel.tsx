import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BentoTileProps = {
  label?: string;
  className?: string;
  children: ReactNode;
};

/** Modern content card set into a sunken Win95 field. */
export function BentoTile({ label, className, children }: BentoTileProps) {
  return (
    <section className={cn("flex flex-col gap-3 rounded-os bg-surface p-4 bevel-sunken", className)}>
      {label && (
        <h3 className="font-mono text-micro uppercase tracking-widest text-ink-subtle">{label}</h3>
      )}
      {children}
    </section>
  );
}

type GroupBoxProps = {
  legend: string;
  className?: string;
  children: ReactNode;
};

/** Win95 etched group box built on a semantic fieldset. */
export function GroupBox({ legend, className, children }: GroupBoxProps) {
  return (
    <fieldset
      className={cn("etched min-w-0 rounded-os px-3 pt-1 pb-3", className)}
    >
      <legend className="px-1 text-ui font-semibold">{legend}</legend>
      {children}
    </fieldset>
  );
}

export function AppPage({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("flex flex-col gap-3 p-3 sm:p-4", className)}>{children}</div>;
}
