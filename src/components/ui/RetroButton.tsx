import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const base =
  "inline-flex min-h-8 items-center justify-center gap-1.5 rounded-os bg-chrome px-3 py-1 text-ui text-ink bevel-raised active:bevel-sunken focus-visible:focus-dotted disabled:text-chrome-shadow";

export function RetroButton({ className, type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={cn(base, className)} {...props} />;
}

type RetroLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { external?: boolean };

export function RetroLink({ className, external, ...props }: RetroLinkProps) {
  return (
    <a
      className={cn(base, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}
