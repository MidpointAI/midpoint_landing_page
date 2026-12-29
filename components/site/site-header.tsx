"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { APP_LOGIN_URL } from "@/lib/site";
import { BookButton } from "./book-button";
import { Logo } from "./logo";

const LINKS = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/resources", label: "Resources" },
  { href: "/team", label: "Team" },
  { href: "/pricing", label: "Pricing" },
];

export function Brand({ tagline }: { tagline?: string }) {
  return (
    <Link className="brand" aria-label="Midpoint home" href="/">
      <Logo />
      {tagline ? <span>{tagline}</span> : null}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1001px)");
    const close = () => setOpen(false);
    const onClick = (event: MouseEvent) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header
      ref={header}
      id="top"
      className={`site-head${scrolled ? " scrolled" : ""}${open ? " expanded" : ""}`}
    >
      <div className="wrap navigation">
        <Brand />
        <nav id="menu" aria-label="Main menu" onClick={() => setOpen(false)}>
          {LINKS.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <a className="mobile-login" href={APP_LOGIN_URL}>
            Client Login
          </a>
        </nav>
        <div className="head-actions">
          <a className="login" href={APP_LOGIN_URL}>
            Client Login
          </a>
          <BookButton />
          <button
            ref={toggle}
            type="button"
            className="toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
          </button>
        </div>
      </div>
    </header>
  );
}
