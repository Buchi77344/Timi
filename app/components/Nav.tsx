"use client";

import { useEffect, useRef, useState } from "react";
import { FIVERR_URL, GITHUB_URL, RESUME_URL, WHATSAPP_URL } from "./config";
import { FiverrIcon, GitHubIcon, WhatsAppIcon } from "./icons";

const links = [
  { href: "#work", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#reviews", label: "Reviews" },
  { href: "#stack", label: "Stack" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  { href: GITHUB_URL, label: "GitHub", Icon: GitHubIcon },
  { href: WHATSAPP_URL, label: "WhatsApp", Icon: WhatsAppIcon },
  { href: FIVERR_URL, label: "Fiverr", Icon: FiverrIcon },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-blueprint-light/20 bg-ink/95 backdrop-blur"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a href="#top" onClick={() => setOpen(false)} className="flex min-h-11 shrink-0 items-center gap-2.5 text-paper">
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
            <circle cx="11" cy="11" r="9" fill="none" stroke="#6fa3cf" strokeWidth="1" />
            <path d="M11 0v22M0 11h22" stroke="#6fa3cf" />
            <circle cx="11" cy="11" r="2.5" fill="#b9812f" />
          </svg>
          <span className="font-display text-[15px] font-semibold tracking-tight">Timi Festus</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 font-mono text-xs uppercase tracking-widest text-paper/70 xl:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="flex min-h-11 items-center transition-colors hover:text-paper">{link.label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 xl:flex">
            {socialLinks.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-sm border border-paper/25 text-paper/70 transition-colors hover:border-paper hover:text-paper">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <a href="#contact" onClick={() => setOpen(false)} className="hidden min-h-11 items-center rounded-sm border border-brass px-4 font-mono text-xs uppercase tracking-widest text-brass transition-colors hover:bg-brass hover:text-ink sm:inline-flex">
            Start a project
          </a>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen(!open)}
            className="flex min-h-11 items-center gap-2 rounded-sm border border-paper/30 px-3 font-mono text-xs uppercase tracking-widest text-paper xl:hidden"
          >
            {open ? "Close" : "Menu"}
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d={open ? "m4 4 10 10M14 4 4 14" : "M2 4h14M2 9h14M2 14h14"} />
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-navigation" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-77px)] overflow-y-auto border-b border-blueprint-light/30 bg-ink shadow-xl xl:hidden">
        <nav aria-label="Mobile navigation" className="mx-auto max-w-6xl px-6 pb-6" onClick={() => setOpen(false)}>
          <div className="grid border-t border-blueprint-light/20 py-3 sm:grid-cols-2">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="flex min-h-12 items-center rounded-sm px-3 font-mono text-sm uppercase tracking-widest text-paper/80 transition-colors hover:bg-paper/5 hover:text-paper">{link.label}</a>
            ))}
          </div>
          <a href="#contact" className="flex min-h-12 items-center justify-center rounded-sm bg-brass px-4 font-mono text-xs uppercase tracking-widest text-ink">Start a project</a>
          <div className="mt-4 flex flex-wrap gap-3">
            {socialLinks.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 px-2 text-sm text-paper/70 hover:text-paper">
                <Icon className="h-4 w-4" />{label}
              </a>
            ))}
            {RESUME_URL && <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center px-2 text-sm text-paper/70 hover:text-paper">Resume</a>}
          </div>
        </nav>
      </div>
    </header>
  );
}
