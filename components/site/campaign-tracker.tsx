"use client";

import { useEffect } from "react";
import { rememberCampaign } from "@/lib/campaign";

/** Notes which partner link brought a visitor in, so a request can carry it. */
export function CampaignTracker() {
  useEffect(() => {
    rememberCampaign(window.location);
  }, []);
  return null;
}
