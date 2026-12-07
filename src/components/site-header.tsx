"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { navItems, site, socialLinks } from "@/data/site";
import { AvailabilityBadge } from "./availability-badge";

const ease = [0.22, 1, 0.36, 1] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Solid header background once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item of the section currently in view.
  useEffect(() => {
    // The hero ("top") is observed too, so the highlight clears when scrolling back above the first section.
    const sections = ["top", ...navItems.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === "top" ? null : entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Mobile menu: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const button = menuButtonRef.current;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = [
        button,
        ...menuRef.current.querySelectorAll<HTMLElement>("a[href]"),
      ].filter((el): el is HTMLElement => el !== null);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  // Close the menu if the viewport grows to desktop size.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = () => query.matches && setOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? "border-b border-rule-strong bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:pl-12 lg:pr-12">
          <a
            href="#top"
            className="group flex items-center gap-3 text-sm"
            onClick={() => setOpen(false)}
          >
            <span
              aria-hidden
              className="grid size-9 -rotate-6 place-items-center border-[1.5px] border-ink bg-card font-mono text-[0.72rem] font-semibold tracking-wider shadow-[3px_3px_0_var(--color-accent)] transition-transform duration-300 group-hover:rotate-0"
            >
              {site.initials}
            </span>
            <span className="sr-only leading-tight sm:not-sr-only">
              <span className="block font-semibold tracking-tight">{site.name}</span>
              <span className="block font-mono text-[0.62rem] uppercase tracking-[0.08em] text-pencil">
                Lab notebook · vol. 01
              </span>
            </span>
            <span className="sr-only">, back to top</span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item, index) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`group relative flex items-baseline gap-1.5 px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                        isActive ? "text-ink" : "text-graphite hover:text-ink"
                      }`}
                    >
                      <span className="font-mono text-[0.66rem] text-accent">§{index + 1}</span>
                      {item.label}
                      <span
                        aria-hidden
                        className={`absolute inset-x-2 bottom-1.5 -z-10 h-[45%] origin-left -skew-x-6 bg-marker transition-transform duration-500 ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden md:block">
            <AvailabilityBadge />
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="relative flex h-10 items-center gap-3 border-[1.5px] border-ink bg-card px-4 text-sm font-medium shadow-[3px_3px_0_var(--color-accent)] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span aria-hidden className="relative block h-2.5 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-500 ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-500 ${
                  open ? "top-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col justify-between overflow-y-auto bg-paper px-5 pb-8 pt-6 sm:px-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 0.4, ease }}
          >
            <nav aria-label="Mobile">
              <ul className="border-t border-rule-strong">
                {navItems.map((item, index) => (
                  <m.li
                    key={item.id}
                    className="border-b border-rule-strong"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.05 + index * 0.06 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5"
                    >
                      <span className="text-[2.6rem] font-extrabold leading-none tracking-[-0.04em]">
                        {item.label}
                      </span>
                      <span className="font-mono text-sm text-accent">§ 0{index + 1}</span>
                    </a>
                  </m.li>
                ))}
              </ul>
            </nav>

            <m.div
              className="mt-10 space-y-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              <AvailabilityBadge />
              <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
                <li>
                  <a href={`mailto:${site.email}`} className="squiggle break-all">
                    {site.email}
                  </a>
                </li>
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1"
                    >
                      {link.label}
                      <ArrowUpRight aria-hidden className="size-3.5" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
