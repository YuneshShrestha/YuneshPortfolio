import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { BOOT_STORAGE_KEY } from "@/lib/boot";
import { profile } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.headline} | YUNESH OS 95`,
  description: profile.summary,
  authors: [{ name: profile.name, url: profile.links.github.href }],
};

export const viewport: Viewport = {
  themeColor: "#008080",
};

// Runs before first paint so repeat visits in a session skip the boot screen without a flash.
const bootScript = `try{if(sessionStorage.getItem(${JSON.stringify(BOOT_STORAGE_KEY)}))document.documentElement.dataset.booted="1"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
