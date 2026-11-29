import Link from "next/link";

import { ArrowRight } from "@/components/icons";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLink } from "@/components/nav-link";
import { mainNavigation, officeLines, primaryAction, routes, site } from "@/config/site";
import { expertises } from "@/content/expertises";

/**
 * En-tête commun, collé en haut de page. Sur ordinateur, il n'a pas de fond tant que la page n'a pas
 * défilé : sur l'accueil, l'image d'ouverture passe dessous. Dès que l'on défile, il prend un fond de
 * verre dépoli (voir `globals.css`). Sans JavaScript, il reste simplement en haut de la page.
 */
export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-rule bg-paper lg:relative lg:border-0 lg:bg-transparent">
      <div className="container-site flex h-[var(--header-h)] items-center justify-between gap-3">
        <Link href={routes.home} className="flex min-h-11 items-center" aria-label={`${site.name}, retour à l'accueil`}>
          <Logo />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
          {mainNavigation.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
          <Link href={routes.studyRequest()} className="btn btn-primary btn-sm">
            {primaryAction}
            <ArrowRight size={17} />
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href={routes.studyRequest()} className="btn btn-primary btn-sm px-3.5 text-sm">
            {primaryAction}
          </Link>
          <MobileMenu
            items={mainNavigation.map((item) => ({ label: item.label, href: item.href }))}
            expertises={expertises.map((expertise) => ({
              number: expertise.number,
              label: expertise.title,
              href: routes.expertise(expertise.slug),
            }))}
            action={{ label: primaryAction, href: routes.studyRequest() }}
            footer={[officeLines.join(", "), `${site.legalForm} · RC ${site.registration.registryCity} n° ${site.registration.rc}`]}
          />
        </div>
      </div>
    </header>
  );
}
