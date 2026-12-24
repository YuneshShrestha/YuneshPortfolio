"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Info, X } from "lucide-react";
import { dismissSnackbar, useSnackbar } from "@/hooks/useSnackbar";

/** Viewport-level transient notification styled with the active OS chrome tokens. */
export function SnackbarHost() {
  const snackbar = useSnackbar();
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 bottom-16 z-60 flex justify-center px-4 sm:bottom-20"
    >
      <AnimatePresence mode="wait">
        {snackbar && (
          <motion.div
            key={snackbar.id}
            role="status"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="pointer-events-auto flex max-w-md items-center gap-2.5 rounded-os bg-chrome px-3 py-2 text-ui text-ink shadow-lg bevel-raised"
          >
            <Info aria-hidden className="size-4 shrink-0 text-title" />
            <span className="min-w-0 flex-1">{snackbar.message}</span>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={dismissSnackbar}
              className="grid size-6 shrink-0 place-items-center rounded-os text-ink-muted hover:bg-chrome-light hover:text-ink focus-visible:focus-dotted"
            >
              <X aria-hidden className="size-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
