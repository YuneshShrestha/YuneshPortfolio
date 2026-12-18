"use client";

import { useCallback, useMemo, useReducer } from "react";
import type { AppId, WindowState } from "@/types/os";

type ManagerState = {
  windows: WindowState[];
  topZ: number;
  opened: number;
};

type Action =
  | { type: "open"; id: AppId }
  | { type: "close"; id: AppId }
  | { type: "focus"; id: AppId }
  | { type: "minimize"; id: AppId }
  | { type: "toggleMaximize"; id: AppId };

function update(state: ManagerState, id: AppId, patch: Partial<WindowState>): ManagerState {
  return {
    ...state,
    windows: state.windows.map((window) => (window.id === id ? { ...window, ...patch } : window)),
  };
}

function reducer(state: ManagerState, action: Action): ManagerState {
  const existing = state.windows.find((window) => window.id === action.id);

  switch (action.type) {
    case "open": {
      const topZ = state.topZ + 1;
      if (existing) return { ...update(state, action.id, { minimized: false, z: topZ }), topZ };
      return {
        windows: [
          ...state.windows,
          { id: action.id, minimized: false, maximized: false, z: topZ, order: state.opened },
        ],
        topZ,
        opened: state.opened + 1,
      };
    }
    case "close":
      return { ...state, windows: state.windows.filter((window) => window.id !== action.id) };
    case "focus": {
      if (!existing || existing.z === state.topZ) return state;
      const topZ = state.topZ + 1;
      return { ...update(state, action.id, { z: topZ }), topZ };
    }
    case "minimize":
      return update(state, action.id, { minimized: true });
    case "toggleMaximize":
      return existing ? update(state, action.id, { maximized: !existing.maximized }) : state;
  }
}

function init(initialIds: readonly AppId[]): ManagerState {
  return initialIds.reduce<ManagerState>((state, id) => reducer(state, { type: "open", id }), {
    windows: [],
    topZ: 0,
    opened: 0,
  });
}

export function useWindowManager(initialIds: readonly AppId[]) {
  const [state, dispatch] = useReducer(reducer, initialIds, init);

  const activeId = useMemo(() => {
    const visible = state.windows.filter((window) => !window.minimized);
    if (visible.length === 0) return null;
    return visible.reduce((top, window) => (window.z > top.z ? window : top)).id;
  }, [state.windows]);

  const open = useCallback((id: AppId) => dispatch({ type: "open", id }), []);
  const close = useCallback((id: AppId) => dispatch({ type: "close", id }), []);
  const focus = useCallback((id: AppId) => dispatch({ type: "focus", id }), []);
  const minimize = useCallback((id: AppId) => dispatch({ type: "minimize", id }), []);
  const toggleMaximize = useCallback((id: AppId) => dispatch({ type: "toggleMaximize", id }), []);

  return { windows: state.windows, activeId, open, close, focus, minimize, toggleMaximize };
}
