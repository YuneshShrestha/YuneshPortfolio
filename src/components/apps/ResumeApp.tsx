"use client";

import { Download, ExternalLink, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { RetroLink } from "@/components/ui/RetroButton";
import { profile } from "@/data/profile";

// Some browsers never fire `load` for an embedded PDF, so the message also clears on a timer.
const LOADING_FALLBACK_MS = 3000;

export function ResumeApp() {
  const [loaded, setLoaded] = useState(false);
  const { href, fileName } = profile.resume;

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), LOADING_FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap gap-1 border-b border-chrome-shadow bg-chrome p-1">
        <RetroLink href={href} download={fileName}>
          <Download aria-hidden className="size-3.5" />
          Download
        </RetroLink>
        <RetroLink href={href} external>
          <ExternalLink aria-hidden className="size-3.5" />
          Open in new tab
        </RetroLink>
      </div>

      <div className="relative hidden min-h-0 flex-1 bg-chrome-shadow sm:block">
        {!loaded && (
          <p role="status" className="absolute inset-0 grid place-items-center text-ui text-surface">
            Loading {fileName}…
          </p>
        )}
        <iframe
          src={`${href}#view=FitH`}
          title={`${profile.name} — ${fileName}`}
          onLoad={() => setLoaded(true)}
          className="relative size-full border-0"
        />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center sm:hidden">
        <FileText aria-hidden className="size-12 text-tone-red" strokeWidth={1.5} />
        <p className="font-semibold">{fileName}</p>
        <p className="text-ui text-ink-muted">Download the resume or open it in your browser’s PDF viewer.</p>
      </div>
    </div>
  );
}
