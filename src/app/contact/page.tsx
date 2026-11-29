import type { Metadata } from "next";
import { Suspense } from "react";

import { ExternalArrow, MailIcon, PhoneIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { StudyRequestForm } from "@/components/study-request-form";
import { Fascia, PageIntro } from "@/components/ui";
import { getDelivery } from "@/config/delivery";
import { directionsUrl, officeLines, routes, site, whatsappUrl } from "@/config/site";
import { requestServices } from "@/content/expertises";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { isRequestService } from "@/lib/study-request";

export const metadata: Metadata = pageMetadata({
  title: "Contact et demande d'étude — 4S, Casablanca",
  description:
    "Demandez une étude à 4S pour une station-service ou un lot technique : formulaire par WhatsApp, téléphone, adresse des bureaux à Casablanca et itinéraire.",
  path: routes.contact,
});

/**
 * Le formulaire dépend de la requête : la prestation présélectionnée vient de
 * l'adresse de la page, et l'envoi par e-mail de la configuration lue au
 * moment de la visite. Il est donc rendu à la demande, derrière <Suspense>.
 */
async function RequestForm({ searchParams }: Pick<PageProps<"/contact">, "searchParams">) {
  const params = await searchParams;
  const requested = Array.isArray(params.prestation) ? params.prestation[0] : params.prestation;
  const initialService = requested && isRequestService(requested) ? requested : "";
  const delivery = getDelivery();

  return (
    <StudyRequestForm
      whatsapp={site.whatsapp}
      emailDelivery={delivery.enabled}
      services={requestServices}
      initialService={initialService}
      linkedinUrl={site.links.linkedin}
      email={site.email}
    />
  );
}

function FormPlaceholder() {
  return (
    <div className="flex min-h-[46rem] flex-col gap-6" aria-busy="true">
      <p className="text-slate">Chargement du formulaire…</p>
      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="h-[3.125rem] border-[1.5px] border-rule bg-white/60" />
        ))}
      </div>
      <div className="h-[10.5rem] border-[1.5px] border-rule bg-white/60" />
    </div>
  );
}

const outlineLink =
  "flex min-h-12 items-center justify-center gap-2 rounded-[2px] border-[1.5px] border-ink px-4 text-[0.9375rem] font-bold hover:bg-ink hover:text-paper";

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  const mainPhone = site.phones[0];

  return (
    <>
      <section aria-labelledby="titre-contact" className="container-site pb-8 pt-10 lg:pb-12 lg:pt-12">
        <PageIntro
          id="titre-contact"
          marker="Contact"
          title="Contact et demande d'étude"
          lead="Décrivez votre projet de station-service ou le lot à confier. Quelques informations suffisent pour cadrer une première étude."
        />
      </section>

      {/* Accès rapide sur petit écran : appeler, écrire sur WhatsApp, s'y rendre */}
      <nav aria-label="Contact direct" className="container-site pb-8 lg:hidden">
        <ul className="grid grid-cols-2 gap-2.5">
          {mainPhone ? (
            <li className="col-span-2">
              <a href={mainPhone.href} className={outlineLink}>
                <PhoneIcon size={17} />
                Appeler le {mainPhone.label}
              </a>
            </li>
          ) : null}
          {whatsappUrl ? (
            <li className="col-span-2">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={outlineLink}>
                Écrire sur WhatsApp
                <ExternalArrow size={15} />
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            </li>
          ) : null}
          <li>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={outlineLink}>
              Itinéraire
              <ExternalArrow size={15} />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={outlineLink}>
              LinkedIn
              <ExternalArrow size={15} />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          </li>
        </ul>
      </nav>

      <div className="container-site grid items-start gap-x-14 gap-y-12 pb-16 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:pb-24">
        <section
          id="demande"
          aria-labelledby="titre-formulaire"
          className="-mx-5 scroll-mt-24 border-y border-rule bg-surface px-5 py-8 sm:mx-0 sm:border sm:p-10"
        >
          <h2 id="titre-formulaire" className="mb-6 text-[1.625rem] font-bold leading-tight tracking-[-0.01em]">
            Votre demande d&apos;étude
          </h2>
          <Suspense fallback={<FormPlaceholder />}>
            <RequestForm searchParams={searchParams} />
          </Suspense>
        </section>

        <aside aria-labelledby="titre-coordonnees" className="flex flex-col gap-7">
          <Fascia />
          <h2 id="titre-coordonnees" className="text-[1.625rem] font-bold leading-tight tracking-[-0.01em]">
            Coordonnées
          </h2>

          <div className="flex flex-col gap-2.5">
            <h3 className="marker">Bureaux</h3>
            <address>
              <span className="block font-semibold">
                {site.name} — {site.legalName}
              </span>
              {officeLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm mt-2 self-start">
              Itinéraire
              <ExternalArrow size={16} />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          </div>

          {site.phones.length > 0 || site.email || whatsappUrl ? (
            <div className="flex flex-col gap-1.5 border-t border-rule pt-6">
              <h3 className="marker mb-1">Téléphone, WhatsApp et e-mail</h3>
              {site.phones.map((phone) => (
                <a key={phone.href} href={phone.href} className="link-arrow self-start no-underline hover:underline">
                  <PhoneIcon size={17} />
                  {phone.label}
                </a>
              ))}
              {whatsappUrl && site.whatsapp ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow self-start no-underline hover:underline"
                >
                  <ExternalArrow size={17} />
                  WhatsApp&nbsp;: {site.whatsapp.label}
                  <span className="sr-only">(nouvel onglet)</span>
                </a>
              ) : null}
              {site.email ? (
                <a href={`mailto:${site.email}`} className="link-arrow self-start break-all no-underline hover:underline">
                  <MailIcon size={17} />
                  {site.email}
                </a>
              ) : null}
            </div>
          ) : null}

          <div className="flex flex-col gap-1.5 border-t border-rule pt-6">
            <h3 className="marker mb-1">LinkedIn</h3>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="link-arrow self-start">
              Page LinkedIn de 4S
              <ExternalArrow size={16} />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-rule pt-6">
            <h3 className="marker">Atelier</h3>
            <address className="text-graphite">
              <span className="block">{site.workshop.street}</span>
              <span className="block">{site.workshop.city}</span>
            </address>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-rule pt-6">
            <h3 className="marker">Identité</h3>
            <p className="text-[0.96875rem] text-graphite">
              {site.legalForm} · RC {site.registration.registryCity} n° {site.registration.rc}
              <br />
              ICE {site.ice}
              <br />
              Siège social&nbsp;: {site.address.street}, {site.address.city}
            </p>
          </div>
        </aside>
      </div>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: routes.home },
          { name: "Contact", path: routes.contact },
        ])}
      />
    </>
  );
}
