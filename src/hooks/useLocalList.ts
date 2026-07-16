"use client";

import { useEffect, useState } from "react";

export function useLocalList(key: string, defaultValue: string[]) {
  const [items, setItems] = useState<string[]>(defaultValue);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored) {
        const parsed = JSON.parse(stored);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrating from localStorage, an external system, on mount
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore malformed storage, fall back to default
    }
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!loaded) return;
    window.localStorage.setItem(key, JSON.stringify(items));
  }, [key, items, loaded]);

  return [items, setItems] as const;
}
