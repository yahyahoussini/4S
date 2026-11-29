"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

import { sendStudyRequest, type SendState } from "@/app/contact/actions";
import { ArrowRight, CheckIcon, CopyIcon, ExternalArrow } from "@/components/icons";
import {
  emptyStudyRequest,
  formatStudyRequest,
  isRequestService,
  serviceLabel,
  studyRequestFields,
  studyRequestMailto,
  studyRequestWhatsApp,
  validateStudyRequest,
  type StudyRequest,
  type StudyRequestErrors,
  type StudyRequestField,
  type StudyRequestInput,
} from "@/lib/study-request";

type Service = { slug: string; label: string; group: string };

type Props = {
  /** Numéro WhatsApp de 4S : le canal principal quand il est renseigné. */
  whatsapp: { number: string; label: string } | null;
  /** Vrai si le serveur peut remettre la demande à la messagerie de 4S. */
  emailDelivery: boolean;
  services: Service[];
  linkedinUrl: string;
  email: string | null;
};

type Channel = "whatsapp" | "email" | "copy";
type View = "form" | "whatsapp" | "copied" | "sent";

const initialState: SendState = { status: "idle" };

const failureText: Record<"refused" | "error" | "too-many", string> = {
  refused: "Notre messagerie n'a pas accepté l'envoi.",
  error: "Notre messagerie n'a pas répondu.",
  "too-many": "Trop de demandes ont été envoyées depuis votre connexion ces dernières minutes.",
};

function formatAcceptedAt(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short", timeZone: "Africa/Casablanca" }).format(
    new Date(iso),
  );
}

/** Étape numérotée d'un parcours en deux temps. */
function Step({ number, done, children }: { number: number; done: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2.5">
      <span className={`axis ${done ? "border-ink bg-ink text-paper" : ""}`}>{number}</span>
      <span>{children}</span>
    </li>
  );
}

/**
 * Prestation demandée par l'adresse de la page (`/contact?prestation=…`), posée par les pages métier.
 * Elle est lue dans le navigateur, pas sur le serveur : la page Contact reste entièrement statique.
 */
function readRequestedService(): string {
  const requested = new URLSearchParams(window.location.search).get("prestation") ?? "";
  return isRequestService(requested) ? requested : "";
}

const noRequestedService = () => "";

/** Sans rechargement, l'adresse ne change que par les boutons Précédent et Suivant du navigateur. */
function subscribeToHistory(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

export function StudyRequestForm({ whatsapp, emailDelivery, services, linkedinUrl, email }: Props) {
  const uid = useId();
  const fieldId = (field: StudyRequestField) => `${uid}-${field}`;

  const requestedService = useSyncExternalStore(subscribeToHistory, readRequestedService, noRequestedService);
  const [values, setValues] = useState<StudyRequestInput>({ ...emptyStudyRequest });
  const [clientErrors, setClientErrors] = useState<StudyRequestErrors>({});
  const [localView, setLocalView] = useState<Exclude<View, "sent">>("form");
  const [copied, setCopied] = useState<{ request: StudyRequest; automatic: boolean } | null>(null);
  const [whatsappSent, setWhatsappSent] = useState<{ request: StudyRequest; opened: boolean } | null>(null);
  const [linkedinOpened, setLinkedinOpened] = useState(false);
  const [serviceTouched, setServiceTouched] = useState(false);
  const [state, formAction, pending] = useActionState(sendStudyRequest, initialState);
  // Dernière réponse du serveur que la personne a déjà traitée (champ corrigé, nouvelle demande…).
  const [dismissed, setDismissed] = useState<SendState>(initialState);

  const resultHeading = useRef<HTMLHeadingElement>(null);
  const preparedText = useRef<HTMLPreElement>(null);

  // Tant que la personne n'a pas choisi elle-même, la prestation est celle de la page métier d'où elle vient.
  const prestation = serviceTouched ? values.prestation : requestedService;
  const preselected = Boolean(requestedService) && !serviceTouched;

  // Réponse du serveur encore à l'écran : erreurs de saisie, envoi accepté ou échec.
  const response = state === dismissed ? initialState : state;
  const errors = response.status === "invalid" ? response.errors : clientErrors;
  const view: View = response.status === "sent" ? "sent" : localView;

  // Si le serveur signale qu'il ne peut pas envoyer, le bouton d'e-mail disparaît.
  const emailAvailable = emailDelivery && state.status !== "unavailable";
  const primary: Channel = whatsapp ? "whatsapp" : emailAvailable ? "email" : "copy";
  const failure = emailAvailable && response.status === "failed" && view === "form" ? response.reason : null;

  const focusFirstError = (found: StudyRequestErrors) => {
    const first = studyRequestFields.find((field) => found[field]);
    if (first) document.getElementById(`${uid}-${first}`)?.focus();
  };

  // Une réponse du serveur déplace le focus : sur le premier champ en erreur, ou sur le résultat.
  useEffect(() => {
    if (response.status === "invalid") {
      const first = studyRequestFields.find((field) => response.errors[field]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
    } else if (response.status === "failed" || response.status === "sent") {
      resultHeading.current?.focus();
    }
  }, [response, uid]);

  // Le résultat d'une copie ou d'une ouverture de WhatsApp reçoit le focus : la personne sait ce qui vient de se passer.
  useEffect(() => {
    if (localView !== "form") resultHeading.current?.focus();
  }, [localView, copied, whatsappSent]);

  const update = (field: StudyRequestField) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    if (field === "prestation") setServiceTouched(true);
    if (errors[field]) {
      // Le champ est en cours de correction : son message disparaît, les autres restent.
      setClientErrors({ ...errors, [field]: undefined });
      if (response.status === "invalid") setDismissed(state);
    }
  };

  const validateForm = (): StudyRequest | null => {
    const result = validateStudyRequest({ ...values, prestation });
    if (response.status === "invalid") setDismissed(state);
    if (!result.ok) {
      setClientErrors(result.errors);
      focusFirstError(result.errors);
      return null;
    }
    setClientErrors({});
    return result.data;
  };

  const openWhatsApp = (request: StudyRequest) => {
    if (!whatsapp) return;
    // Ouvert pendant le clic, pour ne pas être bloqué comme une fenêtre intempestive.
    const opened = window.open(studyRequestWhatsApp(whatsapp.number, request), "_blank");
    if (opened) opened.opener = null;
    setWhatsappSent({ request, opened: Boolean(opened) });
    setDismissed(state);
    setLocalView("whatsapp");
  };

  const copyRequest = async (request: StudyRequest) => {
    let automatic = true;
    try {
      await navigator.clipboard.writeText(formatStudyRequest(request));
    } catch {
      automatic = false;
    }
    setCopied({ request, automatic });
    setLinkedinOpened(false);
    setDismissed(state);
    setLocalView("copied");
    if (!automatic) {
      // Copie automatique refusée par le navigateur : le texte est sélectionné, prêt à être copié à la main.
      requestAnimationFrame(() => {
        const node = preparedText.current;
        if (!node) return;
        const range = document.createRange();
        range.selectNodeContents(node);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLElement | null;
    const channel = (submitter?.dataset.channel as Channel | undefined) ?? primary;
    const request = validateForm();
    if (channel === "email") {
      // Une saisie valide part vers le serveur, qui la valide à son tour avant tout envoi.
      if (!request) event.preventDefault();
      return;
    }
    event.preventDefault();
    if (!request) return;
    if (channel === "whatsapp") openWhatsApp(request);
    else void copyRequest(request);
  };

  const errorCount = Object.values(errors).filter(Boolean).length;
  const describedBy = (field: StudyRequestField, help?: string) =>
    [errors[field] ? `${fieldId(field)}-erreur` : null, help ?? null].filter(Boolean).join(" ") || undefined;

  const groups = [...new Set(services.map((service) => service.group))];
  const preparedTextBlock = (request: StudyRequest, title: string) => (
    <div className="flex flex-col gap-2">
      <p className="marker" id={`${uid}-texte-titre`}>
        {title}
      </p>
      <pre
        ref={preparedText}
        tabIndex={0}
        aria-labelledby={`${uid}-texte-titre`}
        className="max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-[2px] border-[1.5px] border-steel bg-white px-4 py-3.5 font-mono text-[0.8125rem] leading-relaxed"
      >
        {formatStudyRequest(request)}
      </pre>
    </div>
  );

  /* ---------- WhatsApp ouvert : il reste à appuyer sur Envoyer ---------- */
  if (view === "whatsapp" && whatsappSent && whatsapp) {
    const { request, opened } = whatsappSent;
    return (
      <div className="flex flex-col gap-6">
        <div role="status" className="flex gap-4 border border-rule bg-stone p-5 sm:p-6">
          <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center bg-ink text-paper">
            <CheckIcon size={20} />
          </span>
          <div className="flex flex-col gap-1.5">
            <h2 ref={resultHeading} tabIndex={-1} className="h-item">
              {opened ? "WhatsApp s'est ouvert avec votre demande" : "Ouvrez WhatsApp pour envoyer votre demande"}
            </h2>
            <p className="text-graphite">
              {opened
                ? `Votre demande est rédigée dans une conversation avec 4S, au ${whatsapp.label}. Elle ne part que lorsque vous appuyez sur «\u00a0Envoyer\u00a0» dans WhatsApp.`
                : `Votre navigateur a bloqué l'ouverture automatique. Le bouton ci-dessous ouvre WhatsApp sur une conversation avec 4S, au ${whatsapp.label}, votre demande déjà rédigée.`}
            </p>
          </div>
        </div>

        <ol className="flex flex-wrap gap-x-8 gap-y-2.5 text-[0.9375rem]">
          <Step number={1} done={opened}>
            Ouvrir WhatsApp — <strong>{opened ? "fait" : "à faire"}</strong>
          </Step>
          <Step number={2} done={false}>
            Appuyer sur «&nbsp;Envoyer&nbsp;» dans WhatsApp — <strong>à faire</strong>
          </Step>
        </ol>

        {preparedTextBlock(request, "Message préparé")}

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={studyRequestWhatsApp(whatsapp.number, request)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setWhatsappSent({ request, opened: true })}
            className="btn btn-primary"
          >
            {opened ? "Rouvrir WhatsApp" : "Ouvrir WhatsApp"}
            <ExternalArrow size={17} />
            <span className="sr-only">(nouvel onglet)</span>
          </a>
          <button type="button" onClick={() => void copyRequest(request)} className="btn btn-secondary">
            <CopyIcon />
            Copier ma demande
          </button>
          <button type="button" onClick={() => setLocalView("form")} className="link-arrow">
            Modifier ma demande
          </button>
        </div>

        <p className="border-t border-rule pt-4 text-[0.84375rem] text-slate">
          Ce site n&apos;a rien envoyé lui-même&nbsp;: l&apos;envoi se fait depuis votre WhatsApp. Sans WhatsApp sur cet appareil, copiez
          votre demande pour la transmettre autrement.
        </p>
      </div>
    );
  }

  /* ---------- Demande copiée : reste à la transmettre ---------- */
  if (view === "copied" && copied) {
    return (
      <div className="flex flex-col gap-6">
        <div role="status" className="flex gap-4 border border-rule bg-stone p-5 sm:p-6">
          <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center bg-ink text-paper">
            <CheckIcon size={20} />
          </span>
          <div className="flex flex-col gap-1.5">
            <h2 ref={resultHeading} tabIndex={-1} className="h-item">
              {copied.automatic ? "Demande copiée dans votre presse-papiers" : "Votre demande est prête à être copiée"}
            </h2>
            <p className="text-graphite">
              {copied.automatic
                ? "Elle n'a pas encore été transmise à 4S. Ouvrez LinkedIn et collez-la dans un message pour l'envoyer."
                : "Votre navigateur a refusé la copie automatique. Le texte ci-dessous est sélectionné\u00a0: copiez-le, puis ouvrez LinkedIn pour l'envoyer à 4S."}
            </p>
          </div>
        </div>

        <ol className="flex flex-wrap gap-x-8 gap-y-2.5 text-[0.9375rem]">
          <Step number={1} done={copied.automatic}>
            Copier ma demande — <strong>{copied.automatic ? "fait" : "à faire à la main"}</strong>
          </Step>
          <Step number={2} done={linkedinOpened}>
            Ouvrir LinkedIn —{" "}
            <strong>{linkedinOpened ? "ouvert dans un nouvel onglet\u00a0; il reste à coller et à envoyer" : "à faire"}</strong>
          </Step>
        </ol>

        {preparedTextBlock(copied.request, copied.automatic ? "Texte copié" : "Texte à copier")}

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setLinkedinOpened(true)}
            className="btn btn-primary"
          >
            Ouvrir LinkedIn
            <ExternalArrow size={17} />
            <span className="sr-only">(nouvel onglet)</span>
          </a>
          <button type="button" onClick={() => void copyRequest(copied.request)} className="btn btn-secondary">
            <CopyIcon />
            Copier à nouveau
          </button>
          <button type="button" onClick={() => setLocalView("form")} className="link-arrow">
            Modifier ma demande
          </button>
        </div>

        {email ? (
          <p className="text-[0.9375rem] text-slate">
            Vous préférez l&apos;e-mail&nbsp;?{" "}
            <a href={studyRequestMailto(email, copied.request)} className="prose-link text-ink">
              Ouvrir ma messagerie avec la demande déjà rédigée
            </a>
            , à l&apos;adresse {email}.
          </p>
        ) : null}

        <p className="border-t border-rule pt-4 text-[0.84375rem] text-slate">
          Ce site n&apos;a rien envoyé&nbsp;: la transmission se fait depuis votre compte LinkedIn ou votre messagerie.
        </p>
      </div>
    );
  }

  /* ---------- Demande envoyée par e-mail et acceptée ---------- */
  if (response.status === "sent") {
    const request = response.request;
    return (
      <div className="flex flex-col gap-7">
        <div role="status" className="on-dark flex gap-4 bg-ink p-5 text-paper sm:p-6">
          <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center bg-orange text-ink">
            <CheckIcon size={20} />
          </span>
          <div className="flex flex-col gap-1.5">
            <h2 ref={resultHeading} tabIndex={-1} className="h-item">
              Votre demande a été envoyée à 4S
            </h2>
            <p className="text-fog">L&apos;envoi a été accepté par notre messagerie le {formatAcceptedAt(response.acceptedAt)}.</p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <p className="marker">Récapitulatif transmis</p>
          <dl className="border-b border-rule">
            {[
              ["Prestation", serviceLabel(request.prestation)],
              ["Ville du projet", request.ville],
              ["Société", request.societe],
              ["Adresse de réponse", request.email],
            ].map(([term, detail]) => (
              <div key={term} className="flex flex-wrap gap-x-6 gap-y-0.5 border-t border-rule py-3">
                <dt className="w-48 shrink-0 text-slate">{term}</dt>
                <dd className="min-w-0 grow break-words font-semibold">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/" className="btn btn-secondary">
            Retour à l&apos;accueil
          </Link>
          <button
            type="button"
            className="link-arrow"
            onClick={() => {
              setValues({ ...emptyStudyRequest });
              // Une nouvelle demande repart d'un formulaire vide, sans la présélection de la page d'origine.
              setServiceTouched(true);
              setDismissed(state);
              setLocalView("form");
            }}
          >
            Envoyer une autre demande
          </button>
        </div>
      </div>
    );
  }

  /* ---------- Formulaire ---------- */
  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      {failure ? (
        <div role="alert" className="flex gap-4 border-2 border-alert bg-white p-5 sm:p-6">
          <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center bg-alert text-xl font-extrabold leading-none text-white">
            !
          </span>
          <div className="flex flex-col gap-3">
            <h3 ref={resultHeading} tabIndex={-1} className="h-item">
              Votre demande n&apos;a pas été envoyée
            </h3>
            <p className="text-graphite">
              {failureText[failure]} Vos informations restent dans le formulaire&nbsp;: rien n&apos;est perdu. Vous pouvez la renvoyer, ou
              la transmettre par un autre moyen ci-dessous.
            </p>
          </div>
        </div>
      ) : null}

      {primary === "whatsapp" ? (
        <div role="note" className="flex gap-3.5 border border-rule bg-stone px-5 py-4">
          <span aria-hidden="true" className="axis mt-0.5 h-6 w-6 text-[0.8125rem]">
            i
          </span>
          <p className="text-[0.96875rem] leading-normal">
            <strong className="font-bold">Votre demande part par WhatsApp.</strong> En validant, WhatsApp s&apos;ouvre avec votre message
            déjà rédigé pour 4S&nbsp;: il vous reste à l&apos;envoyer.
          </p>
        </div>
      ) : primary === "copy" ? (
        <div role="note" className="flex gap-3.5 border border-rule bg-stone px-5 py-4">
          <span aria-hidden="true" className="axis mt-0.5 h-6 w-6 text-[0.8125rem]">
            i
          </span>
          <p className="text-[0.96875rem] leading-normal">
            <strong className="font-bold">L&apos;envoi en ligne n&apos;est pas encore activé sur ce site.</strong> Remplissez le
            formulaire, copiez votre demande mise en forme, puis transmettez-la à 4S par LinkedIn{email ? " ou par e-mail" : ""}.
          </p>
        </div>
      ) : null}

      {errorCount > 0 ? (
        <p role="alert" className="field-error text-[0.9375rem]">
          {errorCount === 1 ? "Un champ est à corriger." : `${errorCount} champs sont à corriger.`} Le premier est sélectionné.
        </p>
      ) : (
        <p className="text-[0.90625rem] text-slate">Tous les champs sont obligatoires, sauf le téléphone.</p>
      )}

      {/* Champ invisible, laissé vide par les personnes ; un robot le remplit et sa demande est écartée. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Site web
          <input type="text" name="site_web" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="grid gap-x-6 gap-y-5.5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={fieldId("nom")} className="field-label">
            Nom
          </label>
          <input
            id={fieldId("nom")}
            name="nom"
            type="text"
            autoComplete="name"
            className="field-input"
            value={values.nom}
            onChange={update("nom")}
            aria-required="true"
            aria-invalid={errors.nom ? true : undefined}
            aria-describedby={describedBy("nom")}
          />
          {errors.nom ? (
            <p id={`${fieldId("nom")}-erreur`} className="field-error">
              {errors.nom}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={fieldId("societe")} className="field-label">
            Société
          </label>
          <input
            id={fieldId("societe")}
            name="societe"
            type="text"
            autoComplete="organization"
            className="field-input"
            value={values.societe}
            onChange={update("societe")}
            aria-required="true"
            aria-invalid={errors.societe ? true : undefined}
            aria-describedby={describedBy("societe")}
          />
          {errors.societe ? (
            <p id={`${fieldId("societe")}-erreur`} className="field-error">
              {errors.societe}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={fieldId("email")} className="field-label">
            E-mail professionnel
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className="field-input"
            value={values.email}
            onChange={update("email")}
            aria-required="true"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
          />
          {errors.email ? (
            <p id={`${fieldId("email")}-erreur`} className="field-error">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={fieldId("telephone")} className="field-label">
            Téléphone <span className="font-normal text-slate">(facultatif)</span>
          </label>
          <input
            id={fieldId("telephone")}
            name="telephone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className="field-input"
            value={values.telephone}
            onChange={update("telephone")}
            aria-invalid={errors.telephone ? true : undefined}
            aria-describedby={describedBy("telephone")}
          />
          {errors.telephone ? (
            <p id={`${fieldId("telephone")}-erreur`} className="field-error">
              {errors.telephone}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={fieldId("ville")} className="field-label">
            Ville du projet
          </label>
          <input
            id={fieldId("ville")}
            name="ville"
            type="text"
            autoComplete="address-level2"
            className="field-input"
            value={values.ville}
            onChange={update("ville")}
            aria-required="true"
            aria-invalid={errors.ville ? true : undefined}
            aria-describedby={describedBy("ville")}
          />
          {errors.ville ? (
            <p id={`${fieldId("ville")}-erreur`} className="field-error">
              {errors.ville}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={fieldId("prestation")} className="field-label">
            Prestation
          </label>
          <select
            id={fieldId("prestation")}
            name="prestation"
            className="field-input"
            value={prestation}
            onChange={update("prestation")}
            aria-required="true"
            aria-invalid={errors.prestation ? true : undefined}
            aria-describedby={describedBy("prestation", preselected ? `${fieldId("prestation")}-aide` : undefined)}
          >
            <option value="">Choisir une prestation</option>
            {groups.map((group) => (
              <optgroup key={group} label={group}>
                {services
                  .filter((service) => service.group === group)
                  .map((service) => (
                    <option key={service.slug} value={service.slug}>
                      {service.label}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          {errors.prestation ? (
            <p id={`${fieldId("prestation")}-erreur`} className="field-error">
              {errors.prestation}
            </p>
          ) : preselected ? (
            <p id={`${fieldId("prestation")}-aide`} className="field-help flex items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-orange" />
              Présélectionnée d&apos;après la page que vous venez de consulter
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={fieldId("besoin")} className="field-label">
          Description du besoin
        </label>
        <textarea
          id={fieldId("besoin")}
          name="besoin"
          rows={6}
          className="field-input"
          value={values.besoin}
          onChange={update("besoin")}
          aria-required="true"
          aria-invalid={errors.besoin ? true : undefined}
          aria-describedby={describedBy("besoin", `${fieldId("besoin")}-aide`)}
        />
        {errors.besoin ? (
          <p id={`${fieldId("besoin")}-erreur`} className="field-error">
            {errors.besoin}
          </p>
        ) : null}
        <p id={`${fieldId("besoin")}-aide`} className="field-help">
          Nature des travaux, dimensions ou capacités connues, documents disponibles, échéance souhaitée.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3.5 pt-1">
        {whatsapp ? (
          <button type="submit" data-channel="whatsapp" className="btn btn-primary">
            Envoyer sur WhatsApp
            <ExternalArrow size={17} />
          </button>
        ) : null}

        {emailAvailable ? (
          <button
            type="submit"
            data-channel="email"
            formAction={formAction}
            aria-disabled={pending}
            className={`btn ${primary === "email" ? "btn-primary" : "btn-secondary"}`}
          >
            {pending ? "Envoi en cours…" : failure ? "Envoyer à nouveau par e-mail" : "Envoyer par e-mail"}
            {pending || primary !== "email" ? null : <ArrowRight />}
          </button>
        ) : null}

        {primary === "copy" ? (
          <>
            <button type="submit" data-channel="copy" className="btn btn-primary">
              <CopyIcon />
              Copier ma demande
            </button>
            <p className="flex items-center gap-2.5 text-[0.90625rem] text-slate">
              <span className="axis h-6 w-6 text-ink">2</span>
              Ensuite&nbsp;: «&nbsp;Ouvrir LinkedIn&nbsp;» pour la transmettre
            </p>
          </>
        ) : (
          <button
            type="button"
            className="link-arrow"
            onClick={() => {
              const request = validateForm();
              if (request) void copyRequest(request);
            }}
          >
            <CopyIcon size={17} />
            Copier ma demande
          </button>
        )}
      </div>

      <noscript>
        <p className="field-error">
          Ce formulaire a besoin de JavaScript.
          {whatsapp ? ` Vous pouvez aussi écrire à 4S sur WhatsApp, au ${whatsapp.label}.` : ""}
        </p>
      </noscript>

      <p className="border-t border-rule pt-4 text-[0.84375rem] text-slate">
        {primary === "whatsapp"
          ? "Ce site ne transmet rien par lui-même\u00a0: votre demande est envoyée depuis votre WhatsApp, quand vous appuyez sur «\u00a0Envoyer\u00a0»."
          : primary === "email"
            ? "Votre demande est transmise à 4S par e-mail. L'envoi n'est confirmé à l'écran qu'une fois accepté par notre messagerie."
            : "Ce formulaire ne transmet aucune donnée\u00a0: votre demande reste sur votre appareil jusqu'à ce que vous l'envoyiez vous-même."}
        {primary === "whatsapp" && emailAvailable
          ? " L'envoi par e-mail, lui, n'est confirmé à l'écran qu'une fois accepté par notre messagerie."
          : ""}
      </p>
    </form>
  );
}
