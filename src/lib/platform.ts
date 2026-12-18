import type { MobilePlatform, Platform } from "@/types/os";

export const PLATFORMS: readonly { id: Platform; label: string; description: string }[] = [
  { id: "windows", label: "Windows", description: "Classic 95 desktop with Start menu and taskbar" },
  { id: "mac", label: "macOS", description: "Menu bar, dock and traffic-light windows" },
  { id: "linux", label: "Linux", description: "GNOME-style top bar, dash and app grid" },
  { id: "android", label: "Android", description: "Home screen, app drawer and navigation bar" },
  { id: "ios", label: "iOS", description: "Springboard home screen, dock and home indicator" },
];

const PLATFORM_IDS = new Set<string>(PLATFORMS.map((platform) => platform.id));

export function isPlatform(value: unknown): value is Platform {
  return typeof value === "string" && PLATFORM_IDS.has(value);
}

export function isMobilePlatform(platform: Platform): platform is MobilePlatform {
  return platform === "android" || platform === "ios";
}

type NavigatorInfo = {
  userAgent: string;
  platform?: string;
  maxTouchPoints?: number;
  userAgentData?: { platform?: string };
};

/** Best guess of the visitor's OS. Falls back to Windows, the portfolio's original look. */
export function detectPlatform(nav: NavigatorInfo): Platform {
  const ua = nav.userAgent;
  const hint = nav.userAgentData?.platform || nav.platform || "";

  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  // iPadOS reports a desktop Mac user agent; touch support gives it away.
  if (/mac/i.test(ua + hint) && (nav.maxTouchPoints ?? 0) > 1) return "ios";
  if (/mac/i.test(ua + hint)) return "mac";
  if (/win/i.test(ua + hint)) return "windows";
  if (/linux|x11|cros/i.test(ua + hint)) return "linux";
  return "windows";
}
