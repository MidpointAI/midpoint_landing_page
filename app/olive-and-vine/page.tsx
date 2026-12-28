import type { Metadata } from "next";
import { HomePage } from "@/components/site/home-page";

// Linked from the Olive & Vine Socials article. The address tags each request
// with its source (lib/campaign.ts); search engines should only see the homepage.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function OliveAndVinePage() {
  return <HomePage welcome="Welcome, Olive & Vine Socials readers." />;
}
