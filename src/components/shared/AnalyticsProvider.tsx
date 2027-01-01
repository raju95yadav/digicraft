"use client";

import { useEffect } from "react";
import { getFirebaseAnalytics } from "@/lib/firebase";

export function AnalyticsProvider() {
  useEffect(() => {
    void getFirebaseAnalytics().catch(() => null);
  }, []);

  return null;
}
