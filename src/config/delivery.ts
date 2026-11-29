/**
 * Envoi des demandes d'étude par e-mail.
 *
 * Les paramètres se règlent par variables d'environnement, sans modifier le
 * code (modèle : `.env.example`) :
 *
 *   CONTACT_TO_EMAIL    destinataire des demandes ; sans lui, rien n'est envoyé
 *   SMTP_HOST           serveur d'envoi de la messagerie
 *   SMTP_PORT           465 par défaut
 *   SMTP_SECURE         "true" ou "false" ; par défaut : true sur le port 465
 *   SMTP_USER           identifiant de la boîte d'envoi
 *   SMTP_PASSWORD       mot de passe (ou mot de passe d'application)
 *   CONTACT_FROM_EMAIL  expéditeur ; par défaut : SMTP_USER
 *
 * Tant que le destinataire ou la messagerie manque, le formulaire propose de
 * copier la demande puis d'ouvrir LinkedIn : le site ne prétend jamais avoir
 * envoyé un message qu'il n'a pas pu remettre.
 */
import "server-only";

export type DeliveryConfig = {
  to: string;
  from: string;
  smtp: { host: string; port: number; secure: boolean; user: string; password: string };
};

export type Delivery =
  | { enabled: true; config: DeliveryConfig }
  | { enabled: false; reason: "no-recipient" | "incomplete"; problems: string[] };

type Env = Record<string, string | undefined>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function read(env: Env, name: string): string {
  return (env[name] ?? "").trim();
}

let warned = false;

export function getDelivery(env: Env = process.env): Delivery {
  const to = read(env, "CONTACT_TO_EMAIL");
  if (!to) return { enabled: false, reason: "no-recipient", problems: [] };

  const problems: string[] = [];
  if (!EMAIL.test(to)) problems.push("CONTACT_TO_EMAIL n'est pas une adresse e-mail valide");

  const host = read(env, "SMTP_HOST");
  const user = read(env, "SMTP_USER");
  const password = env.SMTP_PASSWORD ?? "";
  if (!host) problems.push("SMTP_HOST est manquant");
  if (!user) problems.push("SMTP_USER est manquant");
  if (!password) problems.push("SMTP_PASSWORD est manquant");

  const portText = read(env, "SMTP_PORT") || "465";
  const port = Number(portText);
  if (!Number.isInteger(port) || port < 1 || port > 65535) problems.push("SMTP_PORT doit être un numéro de port");

  const secureText = read(env, "SMTP_SECURE").toLowerCase();
  if (secureText && secureText !== "true" && secureText !== "false") problems.push('SMTP_SECURE doit valoir "true" ou "false"');
  const secure = secureText ? secureText === "true" : port === 465;

  const from = read(env, "CONTACT_FROM_EMAIL") || user;
  if (from && !EMAIL.test(from)) problems.push("CONTACT_FROM_EMAIL (ou SMTP_USER) doit être une adresse e-mail");

  if (problems.length > 0) {
    if (!warned) {
      warned = true;
      console.warn(`[4S] Envoi des demandes d'étude désactivé : ${problems.join(" ; ")}.`);
    }
    return { enabled: false, reason: "incomplete", problems };
  }

  return { enabled: true, config: { to, from, smtp: { host, port, secure, user, password } } };
}
