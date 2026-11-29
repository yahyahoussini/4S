import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { StationSection } from "@/components/station-section";
import { Typo } from "@/components/typo";
import { PageIntro, RequestBand } from "@/components/ui";
import { routes } from "@/config/site";
import { complementaryServices, expertises } from "@/content/expertises";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Expertises : les métiers de la station-service — 4S",
  description:
    "Clés en main, bureau d'études, génie civil, charpente métallique, tuyauterie : les cinq métiers de 4S et le moment où chacun intervient sur votre station.",
  path: routes.expertises,
});

export default function ExpertisesPage() {
  return (
    <>
      <section aria-labelledby="titre-expertises" className="container-site pb-10 pt-10 lg:pt-12">
        <PageIntro
          id="titre-expertises"
          marker="Expertises"
          title="Les métiers de la station-service"
          lead="4S réunit cinq métiers. Confiez-les ensemble dans une offre clés en main, ou séparément, lot par lot."
        />
      </section>

      <section aria-label="Où intervient chaque métier" className="container-site pb-14 lg:pb-[4.5rem]">
        <figure className="enter flex flex-col gap-3 border-t border-rule pt-6" style={{ "--i": 3 } as React.CSSProperties}>
          <StationSection layout="page" />
          <figcaption className="caption">Coupe de principe, sans échelle — où intervient chaque métier</figcaption>
        </figure>
      </section>

      <section aria-labelledby="titre-liste-metiers" className="container-site pb-16 lg:pb-[5.5rem]">
        <h2 id="titre-liste-metiers" className="sr-only">
          Les cinq métiers
        </h2>
        <ul className="border-b border-rule">
          {expertises.map((expertise) => (
            <li key={expertise.slug} data-reveal className="border-t border-rule">
              <Link
                href={routes.expertise(expertise.slug)}
                // Survoler une ligne allume son repère sur la coupe, et inversement (voir `globals.css`).
                data-metier={expertise.number}
                className="row-link group grid grid-cols-[2.75rem_minmax(0,1fr)_1.5rem] items-start gap-x-4 gap-y-3 py-6 lg:grid-cols-[2.75rem_minmax(0,2fr)_minmax(0,1fr)_2.75rem] lg:gap-x-8 lg:py-[1.875rem]"
              >
                <span className="axis axis-lg text-orange-deep">{expertise.number}</span>
                <span className="flex flex-col gap-2">
                  <span className="row-shift text-[1.375rem] font-bold leading-tight tracking-[-0.012em] group-hover:text-orange-deep lg:text-[1.6875rem]">
                    <Typo>{expertise.title}</Typo>
                  </span>
                  <span className="max-w-[39rem] text-slate">{expertise.tagline}</span>
                </span>
                <span className="col-start-2 flex flex-col gap-1 lg:col-start-3 lg:pt-1.5">
                  <span className="marker">Quand</span>
                  <span>{expertise.when}</span>
                </span>
                <span className="row-arrow col-start-3 row-start-1 flex h-11 items-center justify-end lg:col-start-4 lg:justify-center">
                  <ArrowRight size={20} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="titre-complementaires" className="bg-stone">
        <div className="container-site grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:py-20">
          <div data-reveal className="flex flex-col gap-3.5">
            <p className="marker marker-orange">Autour des cinq métiers</p>
            <h2 id="titre-complementaires" className="h-section max-w-[24rem]">
              Prestations complémentaires
            </h2>
            <p className="mt-1.5 max-w-[23rem] text-slate">
              Elles prolongent les travaux&nbsp;: entretien des équipements, matériel de distribution, levage des cuves et travaux
              d&apos;atelier.
            </p>
          </div>
          <ul data-reveal className="grid gap-px self-start border border-rule bg-rule sm:grid-cols-2">
            {complementaryServices.map((service) => (
              <li key={service.slug} className="flex flex-col gap-2.5 bg-stone p-6">
                <h3 className="text-[1.1875rem] font-bold leading-snug">
                  <Typo>{service.title}</Typo>
                </h3>
                <p className="text-[0.96875rem] text-slate">{service.text}</p>
                <Link href={routes.studyRequest(service.slug)} className="link-arrow mt-auto self-start text-[0.9375rem]">
                  Demander une étude
                  <ArrowRight size={17} />
                  <span className="sr-only">&nbsp;: {service.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RequestBand
        id="titre-demande-expertises"
        title="Un lot précis ou la station entière&nbsp;?"
        text="Indiquez la prestation recherchée dans votre demande&nbsp;: elle sera étudiée par le métier concerné."
      />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: routes.home },
          { name: "Expertises", path: routes.expertises },
        ])}
      />
    </>
  );
}
