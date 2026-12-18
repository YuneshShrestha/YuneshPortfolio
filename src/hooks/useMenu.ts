"use client";

import { type KeyboardEvent, type RefObject, useCallback, useEffect } from "react";

const ITEM_SELECTOR = '[role="menuitem"]';

/** Focuses the first item on open and handles arrow / Home / End / Escape / Tab navigation. */
export function useMenuKeyboard(menuRef: RefObject<HTMLElement | null>, onClose: () => void) {
  useEffect(() => {
    menuRef.current?.querySelector<HTMLElement>(ITEM_SELECTOR)?.focus();
  }, [menuRef]);

  return useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>(ITEM_SELECTOR) ?? []);
      const index = items.indexOf(document.activeElement as HTMLElement);
      const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];

      if (step) {
        event.preventDefault();
        items[(index + step + items.length) % items.length]?.focus();
      } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        items[event.key === "Home" ? 0 : items.length - 1]?.focus();
      } else if (event.key === "Escape" || event.key === "Tab") {
        onClose();
      }
    },
    [menuRef, onClose],
  );
}

/** Calls `onDismiss` on a pointer press outside `ref` while `active`. */
export function useOutsidePress(ref: RefObject<HTMLElement | null>, active: boolean, onDismiss: () => void) {
  useEffect(() => {
    if (!active) return;
    function handlePointerDown(event: PointerEvent) {
      if (!ref.current?.contains(event.target as Node)) onDismiss();
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [ref, active, onDismiss]);
}
