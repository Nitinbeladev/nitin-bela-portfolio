"use client";

import { useState } from "react";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3">
        <a
          href="#top"
          aria-label="Nitin Bela, back to top"
          className="pill pill-press h-11 px-5 font-display text-[15px] font-extrabold tracking-tight"
        >
          NB
        </a>

        <nav
          aria-label="Main"
          className="pill hidden h-11 gap-1 px-2 text-[14px] font-medium lg:inline-flex"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 transition-colors hover:bg-ink hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="pill h-11 gap-0 py-0 pl-1 pr-1 text-[14px] sm:pl-4">
          <span className="hidden font-medium text-ink-soft sm:inline">{site.email}</span>
          <button
            type="button"
            onClick={copy}
            className={cn(
              "rounded-full sm:ml-3 px-4 py-1.5 text-[13px] font-semibold text-white transition-colors",
              copied ? "bg-google" : "bg-blue hover:bg-ink",
            )}
            aria-live="polite"
          >
            {copied ? "Copied" : <>Copy<span className="sm:hidden"> email</span></>}
          </button>
        </div>
      </div>
    </header>
  );
}
