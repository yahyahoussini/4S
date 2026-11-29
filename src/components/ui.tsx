import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import { ArrowRight } from "@/components/icons";
import { Typo } from "@/components/typo";
import { primaryAction, routes } from "@/config/site";

/** Bandeau d'auvent : le filet qui ouvre une section. */
export function Fascia({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`fascia ${className}`} />;
}

/** En-tête de page : repère, titre et chapeau. */
export function PageIntro({
  id,
  marker,
  title,
  lead,
  children,
}: {
  /** Identifiant du titre, pour nommer la section qui le contient. */
  id: string;
  marker: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="enter marker marker-point">{marker}</p>
      <h1 id={id} className="enter h-page" style={{ "--i": 1 } as React.CSSProperties}>
        <Typo>{title}</Typo>
      </h1>
      {lead ? (
        <p className="enter lead max-w-[42rem]" style={{ "--i": 2 } as React.CSSProperties}>
          {lead}
        </p>
      ) : null}
      {children}
    </div>
  );
}

/** Titre de section, avec son repère d'axe (A, B, C…). */
export function SectionHeading({
  marker,
  title,
  id,
  children,
}: {
  marker: string;
  title: string;
  id: string;
  children?: React.ReactNode;
}) {
  return (
    <div data-reveal className="flex flex-col gap-3.5">
      <p className="marker marker-orange">{marker}</p>
      <h2 id={id} className="h-section max-w-[24rem]">
        <Typo>{title}</Typo>
      </h2>
      {children}
    </div>
  );
}

/** Section en deux colonnes : titre à gauche, contenu à droite. */
export function SplitSection({
  heading,
  children,
  className = "",
  labelledBy,
}: {
  heading: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  labelledBy: string;
}) {
  return (
    <section aria-labelledby={labelledBy} className={className}>
      <div className="container-site grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:py-20">
        <div>{heading}</div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/**
 * Image avec sa légende. La légende dit toujours ce que l'on regarde :
 * une réalisation de 4S ou une image de synthèse d'illustration.
 */
export function Figure({
  image,
  alt,
  caption,
  kind,
  sizes,
  className = "",
  imageClassName = "",
  eager = false,
}: {
  image: StaticImageData;
  alt: string;
  caption?: string;
  kind: "realisation" | "illustration";
  sizes: string;
  className?: string;
  imageClassName?: string;
  /** Image du haut de la page : chargée tout de suite et en priorité. */
  eager?: boolean;
}) {
  return (
    // Une image du haut de page s'affiche tout de suite ; les autres se découvrent à leur entrée dans l'écran.
    <figure data-reveal={eager ? undefined : "image"} className={`flex flex-col gap-2.5 ${eager ? "enter" : ""} ${className}`}>
      <span className="figure-frame">
        <Image
          src={image}
          alt={alt}
          sizes={sizes}
          placeholder="blur"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          className={`block w-full object-cover ${imageClassName}`}
        />
      </span>
      <figcaption className="flex flex-col gap-0.5">
        {caption ? <span className="text-[0.9375rem] font-semibold leading-snug">{caption}</span> : null}
        <span className="caption">
          {kind === "realisation" ? "Réalisation 4S" : "Image de synthèse d'illustration — pas une réalisation 4S"}
        </span>
      </figcaption>
    </figure>
  );
}

/** Appel à la demande d'étude, en fin de page. */
export function RequestBand({
  id,
  title = "Une station à construire ou un lot à confier\u00a0?",
  text = "Décrivez votre besoin en quelques lignes\u00a0: ville du projet, prestation recherchée, état d'avancement.",
  service,
  serviceLabel,
}: {
  id: string;
  title?: string;
  text?: string;
  /** Prestation présélectionnée dans le formulaire. */
  service?: string;
  serviceLabel?: string;
}) {
  return (
    <section aria-labelledby={id} className="container-site py-16 lg:py-24">
      <span data-reveal="line" className="block">
        <Fascia />
      </span>
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8 pt-10">
        <div data-reveal className="flex min-w-0 max-w-[44rem] flex-col gap-4">
          <h2 id={id} className="h-section !max-w-none text-[clamp(1.875rem,1.4rem+2vw,2.875rem)]">
            <Typo>{title}</Typo>
          </h2>
          <p className="max-w-[35rem] text-lg text-slate">{text}</p>
          {serviceLabel ? (
            <p className="flex items-center gap-2.5 self-start border border-rule bg-surface px-3 py-2 font-mono text-[0.78125rem]">
              <span aria-hidden="true" className="h-2 w-2 bg-ink" />
              <span>
                Prestation présélectionnée&nbsp;: <Typo>{serviceLabel}</Typo>
              </span>
            </p>
          ) : null}
        </div>
        <div data-reveal>
          <Link href={routes.studyRequest(service)} className="btn btn-primary btn-lg">
            {primaryAction}
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
