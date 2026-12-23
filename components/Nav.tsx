"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "@/components/Button";
import Wordmark from "@/components/Wordmark";
import { BOOKING_URL, SITE_NAME } from "@/lib/site";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Results" },
  { href: "/studio", label: "Content" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas">
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label={`MSO & Co., ${SITE_NAME}`} className="text-ink">
          <Wordmark className="text-[26px]" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm transition-colors duration-150 ${
                  isActive
                    ? "text-ink underline decoration-detail decoration-2 underline-offset-8"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Button href={BOOKING_URL} size="small" className="hidden md:inline-flex">
          Book a call
        </Button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-btn border border-ink md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="sr-only">Toggle menu</span>
          <div className="space-y-1.5">
            <span className="block h-px w-5 bg-ink" />
            <span className="block h-px w-5 bg-ink" />
            <span className="block h-px w-5 bg-ink" />
          </div>
        </button>
      </div>

      {open && (
        <nav className="border-t border-hairline bg-canvas md:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-2 py-2.5 text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <Button href={BOOKING_URL} size="small" className="mt-2 w-fit">
              Book a call
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
