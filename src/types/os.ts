import type { LucideIcon } from "lucide-react";

export type AppId = "about" | "experience" | "projects" | "skills" | "education" | "contact" | "resume" | "settings";

export type AppTone = "navy" | "teal" | "amber" | "rose" | "green" | "violet" | "red" | "slate";

export type DesktopPlatform = "windows" | "mac" | "linux";
export type MobilePlatform = "android" | "ios";
export type Platform = DesktopPlatform | MobilePlatform;

export type AppDefinition = {
  id: AppId;
  title: string;
  label: string;
  icon: LucideIcon;
  tone: AppTone;
  size: { width: number; height: number };
  status: string;
};

export type WindowState = {
  id: AppId;
  minimized: boolean;
  maximized: boolean;
  z: number;
  order: number;
};

export type AppProps = {
  openApp: (id: AppId) => void;
};
