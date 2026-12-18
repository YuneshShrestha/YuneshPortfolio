import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import type { AppTone } from "@/types/os";

const toneClass: Record<AppTone, { text: string; bg: string }> = {
  navy: { text: "text-tone-navy", bg: "bg-tone-navy" },
  teal: { text: "text-tone-teal", bg: "bg-tone-teal" },
  amber: { text: "text-tone-amber", bg: "bg-tone-amber" },
  rose: { text: "text-tone-rose", bg: "bg-tone-rose" },
  green: { text: "text-tone-green", bg: "bg-tone-green" },
  violet: { text: "text-tone-violet", bg: "bg-tone-violet" },
  red: { text: "text-tone-red", bg: "bg-tone-red" },
  slate: { text: "text-tone-slate", bg: "bg-tone-slate" },
};

const sizeClass = {
  sm: { tile: "size-5", glyph: "size-3.5", squircle: "rounded-md" },
  md: { tile: "size-8", glyph: "size-4.5", squircle: "rounded-lg" },
  lg: { tile: "size-11", glyph: "size-6", squircle: "rounded-xl" },
  xl: { tile: "size-14", glyph: "size-7", squircle: "rounded-2xl" },
};

export type AppIconShape = "classic" | "squircle" | "circle";

type AppIconProps = {
  icon: LucideIcon;
  tone: AppTone;
  size?: keyof typeof sizeClass;
  /** classic: Win95 bevelled tile. squircle: Apple / GNOME style. circle: Android style. */
  shape?: AppIconShape;
  className?: string;
};

export function AppIcon({ icon: Icon, tone, size = "md", shape = "classic", className }: AppIconProps) {
  const sizes = sizeClass[size];
  const classic = shape === "classic";

  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center",
        sizes.tile,
        classic ? "rounded-os bg-chrome bevel-raised" : cn(toneClass[tone].bg, "text-surface shadow-md shadow-black/20"),
        shape === "squircle" && sizes.squircle,
        shape === "circle" && "rounded-full",
        className,
      )}
    >
      <Icon className={cn(sizes.glyph, classic && toneClass[tone].text)} strokeWidth={classic ? 2.25 : 2} />
    </span>
  );
}
