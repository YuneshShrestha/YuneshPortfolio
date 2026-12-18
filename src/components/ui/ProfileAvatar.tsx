"use client";

import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";

type ProfileAvatarSize = "sm" | "md" | "lg";

type ProfileAvatarProps = {
  size?: ProfileAvatarSize;
  className?: string;
};

const sizeClasses: Record<ProfileAvatarSize, string> = {
  sm: "size-9 text-xs",
  md: "size-12 text-base",
  lg: "size-16 text-xl",
};

const imageSizes: Record<ProfileAvatarSize, string> = {
  sm: "36px",
  md: "48px",
  lg: "64px",
};

const initials = profile.name
  .split(" ")
  .map((part) => part[0])
  .join("");

/** Data-driven profile photo with OS-themed framing and an initials fallback on error. */
export function ProfileAvatar({ size = "md", className }: ProfileAvatarProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={cn(
        "relative inline-block shrink-0 overflow-hidden rounded-os bg-chrome bevel-raised select-none",
        sizeClasses[size],
        className,
      )}
    >
      {failed ? (
        <span
          aria-label={profile.avatar.alt}
          className="grid size-full place-items-center titlebar-active font-mono font-bold text-surface"
        >
          {initials}
        </span>
      ) : (
        <Image
          src={profile.avatar.src}
          alt={profile.avatar.alt}
          fill
          sizes={imageSizes[size]}
          priority={size === "lg"}
          onError={() => setFailed(true)}
          className="object-cover object-top"
        />
      )}
    </span>
  );
}
