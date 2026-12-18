import { cn } from "@/lib/cn";

const sizes = {
  sm: "size-5 text-micro",
  lg: "size-14 text-2xl",
};

/** Original "Y" monogram used as the Start button and boot logo mark. */
export function StartLogo({ size = "sm" }: { size?: keyof typeof sizes }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid place-items-center rounded-os titlebar-active font-mono font-bold text-surface bevel-raised",
        sizes[size],
      )}
    >
      Y
    </span>
  );
}
