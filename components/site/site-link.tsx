import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Internal link. Next's router moves to a #section without firing `hashchange`,
 * which the resource guide and customer stories listen for, so links with a
 * hash stay plain anchors.
 */
export function SiteLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  return href.includes("#") ? <a href={href} {...props} /> : <Link href={href} {...props} />;
}
