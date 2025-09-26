"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bars3Icon, BellIcon, MagnifyingGlassIcon, MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useGlobalSearch } from "../hooks/useGlobalSearch";
import { useTheme } from "../app/theme-provider";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/properties", label: "Properties" },
  { href: "/leases", label: "Leases" },
  { href: "/timeline", label: "Timeline" },
  { href: "/parties", label: "Parties" },
  { href: "/templates", label: "Templates" }
];

export const Navbar = () => {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { query, setQuery, results } = useGlobalSearch();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-4 sm:px-10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 shadow-sm transition hover:border-primary hover:text-primary focus:outline-none dark:border-slate-700 dark:text-slate-300"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
          >
            <Bars3Icon className="h-5 w-5" />
          </button>
          <Link href="/" className="text-xl font-semibold text-slate-900 dark:text-white">
            Lease Manager
          </Link>
        </div>

        <div className="relative hidden flex-1 items-center gap-2 md:flex">
          <MagnifyingGlassIcon className="pointer-events-none absolute left-3 h-5 w-5 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search properties, leases, parties"
            className="w-full rounded-full border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm shadow-sm transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          {query && results.length > 0 && (
            <div className="absolute top-12 z-50 w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900">
              <p className="mb-2 text-xs uppercase tracking-wide text-slate-400">Matches</p>
              <ul className="space-y-2">
                {results.map((result) => (
                  <li
                    key={result.id}
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-700/80"
                  >
                    <span className="font-medium text-slate-700 dark:text-slate-100">{result.type}</span>
                    <span className="truncate text-right text-slate-500 dark:text-slate-300">
                      {result.title}
                      {result.subtitle ? ` · ${result.subtitle}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 shadow-sm transition hover:border-primary hover:text-primary focus:outline-none dark:border-slate-700 dark:text-slate-300 md:flex"
            aria-label="Notifications"
          >
            <BellIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 shadow-sm transition hover:border-primary hover:text-primary focus:outline-none dark:border-slate-700 dark:text-slate-300"
            aria-label="Toggle dark mode"
          >
            {theme === "light" ? <MoonIcon className="h-5 w-5" /> : <SunIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="border-t border-slate-200 bg-white px-6 py-3 shadow-lg dark:border-slate-800 dark:bg-slate-950 md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`flex items-center rounded-xl px-3 py-2 text-sm font-medium transition hover:bg-slate-100 dark:hover:bg-slate-900 ${
                    pathname === link.href
                      ? "bg-slate-100 text-primary dark:bg-slate-900"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <nav className="hidden border-t border-slate-200 bg-white/50 dark:border-slate-800 dark:bg-slate-950/50 md:block">
        <ul className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-2 text-sm font-medium text-slate-500 dark:text-slate-300 sm:px-10">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`relative rounded-full px-4 py-2 transition hover:text-primary dark:hover:text-primary ${
                  pathname === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
