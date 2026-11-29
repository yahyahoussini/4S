import Link from "next/link";

import { ExternalArrow } from "@/components/icons";
import { Logo } from "@/components/logo";
import { directionsUrl, officeLines, primaryAction, routes, site, whatsappUrl } from "@/config/site";
import { expertises } from "@/content/expertises";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <p className="marker mb-2">{children}</p>;
}

const footerLink = "flex min-h-10 items-center gap-2 hover:text-orange-soft hover:underline hover:underline-offset-4";

export function SiteFooter() {
  return (
    <footer className="site-footer on-dark border-t-[3px] border-orange bg-ink text-[0.9375rem] text-paper">
      <div className="container-site flex flex-col gap-12 pb-7 pt-14 lg:pt-16">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
          <div className="flex flex-col items-start gap-4">
            <Logo plate alwaysFull />
            <address className="text-fog">
              {officeLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <ul className="flex flex-col">
              {site.phones.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className={footerLink}>
                    {phone.label}
                  </a>
                </li>
              ))}
              {whatsappUrl && site.whatsapp ? (
                <li>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={footerLink}>
                    WhatsApp&nbsp;: {site.whatsapp.label}
                    <ExternalArrow size={14} />
                    <span className="sr-only">(nouvel onglet)</span>
                  </a>
                </li>
              ) : null}
              {site.email ? (
                <li>
                  <a href={`mailto:${site.email}`} className={footerLink}>
                    {site.email}
                  </a>
                </li>
              ) : null}
              <li>
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={`${footerLink} font-semibold`}>
                  Itinéraire
                  <ExternalArrow size={15} />
                  <span className="sr-only">(nouvel onglet)</span>
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Expertises">
            <FooterHeading>Expertises</FooterHeading>
            <ul>
              {expertises.map((expertise) => (
                <li key={expertise.slug}>
                  <Link href={routes.expertise(expertise.slug)} className={footerLink}>
                    {expertise.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Entreprise">
            <FooterHeading>Entreprise</FooterHeading>
            <ul>
              <li>
                <Link href={routes.company} className={footerLink}>
                  Présentation, moyens et sécurité
                </Link>
              </li>
              <li>
                <Link href={routes.projects} className={footerLink}>
                  Réalisations
                </Link>
              </li>
              <li>
                <Link href={routes.contact} className={footerLink}>
                  Contact
                </Link>
              </li>
              <li>
                <Link href={routes.studyRequest()} className={footerLink}>
                  {primaryAction}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Liens externes">
            <FooterHeading>Ailleurs</FooterHeading>
            <ul>
              <li>
                <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={footerLink}>
                  LinkedIn
                  <ExternalArrow size={14} />
                  <span className="sr-only">(nouvel onglet)</span>
                </a>
              </li>
              <li>
                <a href={site.links.companyListing} target="_blank" rel="noopener noreferrer" className={footerLink}>
                  Fiche entreprise sur Charika
                  <ExternalArrow size={14} />
                  <span className="sr-only">(nouvel onglet)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-rule-light pt-5 font-mono text-[0.71875rem] tracking-[0.04em] text-ash">
          <p>
            {site.legalName} · {site.legalForm} · RC {site.registration.registryCity} n° {site.registration.rc} · ICE {site.ice}
          </p>
          <p>Vue d&apos;auvent en image de synthèse&nbsp;; photos de chantier&nbsp;: 4S.</p>
        </div>
      </div>
    </footer>
  );
}
