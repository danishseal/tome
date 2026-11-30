"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "./home-content";

export function Header() {
  const [open, setOpen] = useState(false);

  // Lock scrolling while the mobile menu is open; close on Escape.
  useEffect(() => {
    document.body.classList.toggle("sp-menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="sp-header">

        <div className="sp-nav-wrap" data-intro="header">
          <div className="sp-nav-pill">
            <Link href="/" className="sp-logo" aria-label="Spark Plugin">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/spark/logo.webp" alt="Spark Plugin" width={88} height={24} />
            </Link>
            <nav className="sp-nav" aria-label="Main">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} onClick={(e) => e.preventDefault()}>
                  {l.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              className={`sp-burger${open ? " is-open" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
          <div className="sp-nav-cta" data-intro="header-cta">
            <Link href="/chat">Try chat</Link>
          </div>
        </div>
      </header>

      {/* Mobile menu: tapping the blurred backdrop closes it. */}
      <div
        className={`sp-menu${open ? " is-open" : ""}`}
        aria-hidden={!open}
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <nav className="sp-menu__nav" aria-label="Mobile">
          <div className="sp-menu__box">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} tabIndex={open ? 0 : -1} onClick={(e) => e.preventDefault()}>
                {l.label}
              </a>
            ))}
          </div>
          <Link className="sp-menu__cta" href="/chat" tabIndex={open ? 0 : -1}>
            Try chat
          </Link>
        </nav>
      </div>
    </>
  );
}
