"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Lien du menu principal : la page en cours est signalée par un filet orange (`.nav-link`) et `aria-current`. */
export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const current = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className="nav-link relative flex min-h-11 items-center text-[0.9375rem] font-semibold"
    >
      {children}
    </Link>
  );
}
