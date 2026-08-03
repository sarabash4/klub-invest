"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/buildings", label: "Buildings" },
  { href: "/admin/apartments", label: "Apartments" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="mx-auto flex w-full max-w-7xl gap-2 overflow-x-auto px-6 pb-4" aria-label="Admin navigation">
      {NAV_ITEMS.map((item) => {
        const isActive = item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition",
              isActive ? "bg-primary text-primary-foreground" : "bg-muted text-foreground/80 hover:bg-muted/70",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
