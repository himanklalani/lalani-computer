"use client";

import { useEffect } from "react";
import { captureFirstTouchAttribution } from "@/lib/attribution";

export function LeadAttributionTracker() {
  useEffect(() => {
    captureFirstTouchAttribution();
  }, []);

  return null;
}

