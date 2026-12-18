import { cn } from "@/lib/cn";

type ChipProps = {
  children: string;
  variant?: "default" | "strong";
};

export function Chip({ children, variant = "default" }: ChipProps) {
  return (
    <li
      className={cn(
        "rounded-os border px-2 py-0.5 text-micro font-medium",
        variant === "strong"
          ? "border-title bg-title text-surface"
          : "border-line bg-surface-muted text-ink-muted",
      )}
    >
      {children}
    </li>
  );
}

export function ChipList({ items, variant }: { items: readonly string[]; variant?: ChipProps["variant"] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <Chip key={item} variant={variant}>
          {item}
        </Chip>
      ))}
    </ul>
  );
}
