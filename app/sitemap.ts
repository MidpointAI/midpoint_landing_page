import type { MetadataRoute } from "next";

const PAGES: [path: string, priority: number][] = [
  ["", 1],
  ["/how-it-works", 0.9],
  ["/pricing", 0.9],
  ["/book", 0.9],
  ["/resources", 0.8],
  ["/team", 0.7],
  ["/one-pager", 0.7],
  ["/resources/proper-risk-transfer", 0.7],
  ["/privacy", 0.3],
  ["/terms", 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, priority]) => ({
    url: `https://midpointverified.com${path}`,
    lastModified: new Date(),
    priority,
  }));
}
