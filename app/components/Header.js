"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/welcome", label: "Headmaster's Welcome" },
  { href: "/values", label: "Values & Aims" },
  { href: "/admissions", label: "Admissions" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-cream-dark">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <span className="grid place-items-center w-11 h-11 rounded-full bg-coral text-white text-lg font-heading font-bold blob">
              SM
            </span>
            <span className="font-heading font-bold text-lg sm:text-xl leading-tight text-ink">
              St Mark&rsquo;s Hall
              <span className="block text-xs font-body font-semibold tracking-wide text-sage-dark uppercase">
                Nursery School
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-semibold text-ink-soft hover:text-coral-dark transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="rounded-full bg-coral hover:bg-coral-dark transition-colors text-white text-sm font-bold px-5 py-2.5 shadow-sm"
            >
              Contact Us
            </Link>
          </nav>

          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden grid place-items-center w-10 h-10 rounded-full border border-cream-dark text-ink"
            aria-label="Toggle menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-cream-dark bg-cream">
          <nav className="mx-auto max-w-6xl px-5 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm font-semibold text-ink-soft"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-coral text-white text-sm font-bold px-5 py-2.5 text-center"
            >
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
