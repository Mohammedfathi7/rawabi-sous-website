"use client";

import { useEffect } from "react";
import { syncTrackingScripts } from "@/lib/tracking";
import { useConsent } from "./ConsentProvider";

export function TrackingGate() {
  const { ready, decided, prefs } = useConsent();

  useEffect(() => {
    if (!ready) return;
    syncTrackingScripts({
      analytics: Boolean(decided && prefs?.analytics),
      marketing: Boolean(decided && prefs?.marketing),
    });
  }, [ready, decided, prefs?.analytics, prefs?.marketing]);

  return null;
}
