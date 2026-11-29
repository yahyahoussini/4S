"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Lien du menu principal : la page en cours est signalée par un filet orange et `aria-current`. */
export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const current = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className="relative flex min-h-11 items-center text-[0.9375rem] font-semibold hover:text-orange-deep"
    >
      {children}
      {current ? <span aria-hidden="true" className="absolute inset-x-0 bottom-1.5 h-0.5 bg-orange" /> : null}
    </Link>
  );
}
