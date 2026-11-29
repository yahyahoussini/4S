"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { ArrowRight, CloseIcon, MenuIcon } from "@/components/icons";

type MenuItem = { label: string; href: string };

/**
 * Menu des petits écrans. Il s'appuie sur l'élément <dialog> : le navigateur
 * gère lui-même le piège de focus, la touche Échap et le retour du focus sur
 * le bouton d'ouverture.
 */
export function MobileMenu({
  items,
  expertises,
  action,
  footer,
}: {
  items: MenuItem[];
  expertises: (MenuItem & { number: string })[];
  action: MenuItem;
  footer: string[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Une navigation referme le menu.
  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="menu-mobile"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="flex h-11 items-center gap-2 rounded-[2px] border-[1.5px] border-ink px-3 text-sm font-bold"
      >
        <MenuIcon size={20} />
        Menu
      </button>

      <dialog ref={dialog} id="menu-mobile" aria-label="Menu" className="mobile-menu on-dark" onClose={() => setOpen(false)}>
        <div className="flex min-h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between border-b-[3px] border-orange px-5">
            <span className="marker">Menu</span>
            <button
              type="button"
              onClick={close}
              className="flex h-11 items-center gap-2 rounded-[2px] border-[1.5px] border-paper px-3 text-sm font-bold"
            >
              Fermer
              <CloseIcon size={18} />
            </button>
          </div>

          <nav aria-label="Navigation principale" className="flex grow flex-col px-5 pt-3">
            {items.map((item, index) => {
              const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const isExpertises = item.href === "/expertises";
              return (
                <div key={item.href} className="menu-item border-b border-rule-light" style={{ "--i": index } as React.CSSProperties}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current ? "page" : undefined}
                    className="flex min-h-15 items-center justify-between text-[1.625rem] font-extrabold tracking-[-0.02em]"
                  >
                    <span className="flex items-center gap-3">
                      {item.label}
                      {current ? <span aria-hidden="true" className="h-2.5 w-2.5 bg-orange" /> : null}
                    </span>
                    <ArrowRight size={20} />
                  </Link>
                  {isExpertises ? (
                    <ul className="pb-3">
                      {expertises.map((expertise) => (
                        <li key={expertise.href}>
                          <Link href={expertise.href} onClick={close} className="flex min-h-11 items-center gap-4 text-[1.0625rem]">
                            <span className="font-mono text-[0.78125rem] text-orange-soft">{expertise.number}</span>
                            {expertise.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="menu-item flex shrink-0 flex-col gap-4 px-5 pb-7 pt-5" style={{ "--i": items.length } as React.CSSProperties}>
            <Link href={action.href} onClick={close} className="btn btn-primary btn-lg">
              {action.label}
              <ArrowRight />
            </Link>
            <p className="font-mono text-[0.71875rem] leading-relaxed tracking-[0.03em] text-fog">
              {footer.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
