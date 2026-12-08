"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  createConsent,
  readStoredConsent,
  writeStoredConsent,
  type ConsentPrefs,
} from "@/lib/consent";

type ConsentContextValue = {
  ready: boolean;
  decided: boolean;
  prefs: ConsentPrefs | null;
  preferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (next: { analytics: boolean; marketing: boolean }) => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [prefs, setPrefs] = useState<ConsentPrefs | null>(null);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    setPrefs(readStoredConsent());
    setReady(true);
  }, []);

  const persist = useCallback((analytics: boolean, marketing: boolean) => {
    const next = createConsent(analytics, marketing);
    writeStoredConsent(next);
    setPrefs(next);
    setPreferencesOpen(false);
  }, []);

  const value = useMemo<ConsentContextValue>(() => ({
    ready,
    decided: prefs !== null,
    prefs,
    preferencesOpen,
    openPreferences: () => setPreferencesOpen(true),
    closePreferences: () => setPreferencesOpen(false),
    acceptAll: () => persist(true, true),
    rejectNonEssential: () => persist(false, false),
    savePreferences: (next) => persist(next.analytics, next.marketing),
  }), [ready, prefs, preferencesOpen, persist]);

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used within ConsentProvider");
  return ctx;
}
