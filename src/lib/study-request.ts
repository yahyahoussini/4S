/**
 * Demande d'étude : champs, validation et mise en forme.
 *
 * Ce module est partagé par le navigateur et le serveur. La validation du
 * serveur fait foi ; celle du navigateur ne sert qu'à signaler les erreurs
 * sans attendre.
 */
import { requestServices } from "@/content/expertises";

export const studyRequestFields = ["nom", "societe", "email", "telephone", "ville", "prestation", "besoin"] as const;

export type StudyRequestField = (typeof studyRequestFields)[number];

/** Valeurs saisies, telles qu'elles sont dans le formulaire. */
export type StudyRequestInput = Record<StudyRequestField, string>;

/** Demande validée et nettoyée. `telephone` est vide s'il n'a pas été renseigné. */
export type StudyRequest = StudyRequestInput;

export type StudyRequestErrors = Partial<Record<StudyRequestField, string>>;

export const emptyStudyRequest: StudyRequestInput = {
  nom: "",
  societe: "",
  email: "",
  telephone: "",
  ville: "",
  prestation: "",
  besoin: "",
};

export const studyRequestLimits = {
  nom: 100,
  societe: 120,
  email: 254,
  telephone: 30,
  ville: 100,
  besoinMin: 20,
  besoinMax: 2000,
} as const;

/** Une seule ligne, sans caractère de contrôle : un champ ne peut pas injecter d'en-tête d'e-mail. */
function singleLine(value: unknown): string {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function multiLine(value: unknown): string {
  return String(value ?? "")
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const EMAIL_PATTERN = /^[^\s@<>()[\],;:"\\]+@[^\s@<>()[\],;:"\\]+\.[^\s@<>()[\],;:"\\.]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;

export function isRequestService(slug: string): boolean {
  return requestServices.some((service) => service.slug === slug);
}

export function serviceLabel(slug: string): string {
  return requestServices.find((service) => service.slug === slug)?.label ?? "Autre demande";
}

export type StudyRequestValidation =
  | { ok: true; data: StudyRequest }
  | { ok: false; errors: StudyRequestErrors; values: StudyRequestInput };

export function validateStudyRequest(input: Partial<Record<StudyRequestField, unknown>>): StudyRequestValidation {
  const values: StudyRequestInput = {
    nom: singleLine(input.nom),
    societe: singleLine(input.societe),
    email: singleLine(input.email),
    telephone: singleLine(input.telephone),
    ville: singleLine(input.ville),
    prestation: singleLine(input.prestation),
    besoin: multiLine(input.besoin),
  };
  const errors: StudyRequestErrors = {};
  const limits = studyRequestLimits;

  if (values.nom.length < 2) errors.nom = "Indiquez votre nom.";
  else if (values.nom.length > limits.nom) errors.nom = `Le nom ne doit pas dépasser ${limits.nom} caractères.`;

  if (values.societe.length < 2) errors.societe = "Indiquez le nom de votre société.";
  else if (values.societe.length > limits.societe)
    errors.societe = `Le nom de la société ne doit pas dépasser ${limits.societe} caractères.`;

  if (!values.email) errors.email = "Indiquez votre e-mail professionnel.";
  else if (values.email.length > limits.email || !EMAIL_PATTERN.test(values.email) || values.email.includes(".."))
    errors.email = "Saisissez une adresse e-mail valide, par exemple nom@societe.ma.";

  if (values.telephone) {
    const digits = values.telephone.replace(/\D/g, "").length;
    if (values.telephone.length > limits.telephone || !PHONE_PATTERN.test(values.telephone) || digits < 8 || digits > 15)
      errors.telephone = "Saisissez un numéro valide, par exemple 06 12 34 56 78, ou laissez ce champ vide.";
  }

  if (values.ville.length < 2) errors.ville = "Indiquez la ville du projet.";
  else if (values.ville.length > limits.ville) errors.ville = `La ville ne doit pas dépasser ${limits.ville} caractères.`;

  if (!isRequestService(values.prestation)) errors.prestation = "Choisissez une prestation dans la liste.";

  if (values.besoin.length < limits.besoinMin)
    errors.besoin = `Décrivez votre besoin en quelques lignes (${limits.besoinMin} caractères au minimum).`;
  else if (values.besoin.length > limits.besoinMax)
    errors.besoin = "La description ne doit pas dépasser 2 000 caractères.";

  if (Object.keys(errors).length > 0) return { ok: false, errors, values };
  return { ok: true, data: values };
}

/** Objet du message, pour l'e-mail envoyé par le serveur comme pour le lien `mailto:`. */
export function studyRequestSubject(request: StudyRequest): string {
  return `Demande d'étude — ${serviceLabel(request.prestation)} — ${request.ville}`;
}

/** Texte de la demande, identique dans le presse-papiers et dans l'e-mail reçu par 4S. */
export function formatStudyRequest(request: StudyRequest): string {
  return [
    "Demande d'étude — site 4S",
    `Prestation : ${serviceLabel(request.prestation)}`,
    `Ville du projet : ${request.ville}`,
    `Nom : ${request.nom}`,
    `Société : ${request.societe}`,
    `E-mail : ${request.email}`,
    `Téléphone : ${request.telephone || "non renseigné"}`,
    "",
    "Besoin :",
    request.besoin,
  ].join("\n");
}

/** Lien qui ouvre la messagerie du visiteur avec la demande déjà rédigée. */
export function studyRequestMailto(recipient: string, request: StudyRequest): string {
  return `mailto:${recipient}?subject=${encodeURIComponent(studyRequestSubject(request))}&body=${encodeURIComponent(
    formatStudyRequest(request),
  )}`;
}

/** Lien qui ouvre WhatsApp sur une conversation avec 4S, la demande déjà rédigée. */
export function studyRequestWhatsApp(number: string, request: StudyRequest): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(formatStudyRequest(request))}`;
}
