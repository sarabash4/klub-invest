"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/apartments", label: "Apartments" },
];

export function PublicHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-[0.2em] text-primary uppercase">
          Klub Invest
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Public navigation">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition",
                  active ? "bg-primary text-primary-foreground" : "text-foreground/80 hover:bg-muted",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/login"
            className="hidden rounded-md border px-3 py-1.5 text-sm font-medium transition hover:bg-muted md:inline-flex"
          >
            Admin
          </Link>
          <ThemeToggle />
        </div>
      </div>

      <nav className="mx-auto flex w-full max-w-7xl gap-2 overflow-x-auto px-6 pb-4 md:hidden">
        {NAV_ITEMS.map((item) => {
          const active = item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition",
                active ? "bg-primary text-primary-foreground" : "bg-muted text-foreground/80",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
