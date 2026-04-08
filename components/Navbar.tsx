"use client";

import { useEffect, useMemo, useState } from "react";
import { navItems } from "@/lib/data";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("#home");

  const items = useMemo(() => navItems, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const links = items.map((i) => i.href).filter((href) => href.startsWith("#"));
    const ids = links.map((href) => href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    let ticking = false;
    const headerOffset = 88; // sticky header + breathing room (px)

    const computeActive = () => {
      ticking = false;
      const anchorY = headerOffset;

      let bestId = sections[0].id;
      let bestDist = Number.POSITIVE_INFINITY;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();

        // Prefer the section that currently contains the anchor line
        if (rect.top <= anchorY && rect.bottom > anchorY) {
          bestId = section.id;
          bestDist = 0;
          break;
        }

        // Otherwise choose the nearest section top to the anchor line
        const dist = Math.abs(rect.top - anchorY);
        if (dist < bestDist) {
          bestDist = dist;
          bestId = section.id;
        }
      }

      const hash = `#${bestId}`;
      setActiveHash((prev) => (prev === hash ? prev : hash));
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={[
          "border-b transition",
          scrolled ? "border-border bg-white/70 backdrop-blur" : "border-transparent"
        ].join(" ")}
      >
        <div className="container-page flex h-16 items-center justify-between">
          <a href="#home" className="font-extrabold tracking-tight">
            <span className="text-brand">P</span>ortfolio
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={[
                  "relative rounded-full px-3 py-2 transition",
                  activeHash === item.href ? "text-text" : "text-text/80 hover:text-text"
                ].join(" ")}
                onClick={() => setActiveHash(item.href)}
              >
                <span
                  className={[
                    "absolute inset-0 -z-10 rounded-full transition",
                    activeHash === item.href ? "bg-[rgba(245,124,0,0.14)]" : "bg-transparent"
                  ].join(" ")}
                  aria-hidden
                />
                {item.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary">
              Let’s talk
            </a>
          </nav>

          <button
            type="button"
            className="btn-secondary md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <HiOutlineX className="h-5 w-5" /> : <HiOutlineMenuAlt3 className="h-5 w-5" />}
          </button>
        </div>

        {open ? (
          <div className="border-t border-border bg-white/80 backdrop-blur md:hidden">
            <div className="container-page py-3">
              <div className="flex flex-col gap-1">
                {items.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-text/80 hover:bg-white hover:text-text"
                    onClick={() => {
                      setActiveHash(item.href);
                      setOpen(false);
                    }}
                  >
                    <span
                      className={[
                        "mr-2 inline-block h-2 w-2 rounded-full align-middle transition",
                        activeHash === item.href ? "bg-brand" : "bg-transparent"
                      ].join(" ")}
                      aria-hidden
                    />
                    {item.label}
                  </a>
                ))}
                <a href="#contact" className="btn-primary mt-2" onClick={() => setOpen(false)}>
                  Let’s talk
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}

