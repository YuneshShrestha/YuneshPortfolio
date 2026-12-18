import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import type { AppTone } from "@/types/os";

const toneClass: Record<AppTone, string> = {
  navy: "text-tone-navy",
  teal: "text-tone-teal",
  amber: "text-tone-amber",
  rose: "text-tone-rose",
  green: "text-tone-green",
  violet: "text-tone-violet",
  red: "text-tone-red",
};

const sizeClass = {
  sm: { tile: "size-5", glyph: "size-3.5" },
  md: { tile: "size-8", glyph: "size-4.5" },
  lg: { tile: "size-11", glyph: "size-6" },
};

type AppIconProps = {
  icon: LucideIcon;
  tone: AppTone;
  size?: keyof typeof sizeClass;
  className?: string;
};

export function AppIcon({ icon: Icon, tone, size = "md", className }: AppIconProps) {
  return (
    <span
      aria-hidden
      className={cn("grid shrink-0 place-items-center bg-chrome bevel-raised", sizeClass[size].tile, className)}
    >
      <Icon className={cn(sizeClass[size].glyph, toneClass[tone])} strokeWidth={2.25} />
    </span>
  );
}
