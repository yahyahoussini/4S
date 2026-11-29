"use server";

import { headers } from "next/headers";

import { getDelivery } from "@/config/delivery";
import { sendStudyRequestEmail } from "@/lib/mailer";
import { validateStudyRequest, type StudyRequest, type StudyRequestErrors } from "@/lib/study-request";

/**
 * État renvoyé au formulaire. « sent » n'est renvoyé qu'après acceptation du
 * message par le serveur de messagerie.
 */
export type SendState =
  | { status: "idle" }
  | { status: "invalid"; errors: StudyRequestErrors }
  | { status: "sent"; acceptedAt: string; request: StudyRequest }
  | { status: "failed"; reason: "refused" | "error" | "too-many" }
  | { status: "unavailable" };

/** Au plus cinq demandes par adresse et par tranche de dix minutes, par instance du serveur. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const attempts = new Map<string, number[]>();

function tooManyAttempts(key: string, now: number): boolean {
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    attempts.set(key, recent);
    return true;
  }
  recent.push(now);
  attempts.set(key, recent);
  if (attempts.size > 5000) {
    for (const [other, times] of attempts) if (times.every((time) => now - time >= WINDOW_MS)) attempts.delete(other);
  }
  return false;
}

export async function sendStudyRequest(_previous: SendState, formData: FormData): Promise<SendState> {
  // Champ invisible pour les personnes : seul un robot le remplit.
  if (String(formData.get("site_web") ?? "").trim() !== "") return { status: "failed", reason: "error" };

  const validation = validateStudyRequest({
    nom: formData.get("nom"),
    societe: formData.get("societe"),
    email: formData.get("email"),
    telephone: formData.get("telephone"),
    ville: formData.get("ville"),
    prestation: formData.get("prestation"),
    besoin: formData.get("besoin"),
  });
  if (!validation.ok) return { status: "invalid", errors: validation.errors };

  const delivery = getDelivery();
  if (!delivery.enabled) return { status: "unavailable" };

  const forwardedFor = (await headers()).get("x-forwarded-for") ?? "";
  const address = forwardedFor.split(",")[0]?.trim() || "inconnue";
  const now = Date.now();
  if (tooManyAttempts(address, now)) return { status: "failed", reason: "too-many" };

  const outcome = await sendStudyRequestEmail(delivery.config, validation.data);
  if (!outcome.accepted) {
    console.error(`[4S] Demande d'étude non remise (${outcome.reason}) : ${outcome.detail}`);
    return { status: "failed", reason: outcome.reason };
  }

  return { status: "sent", acceptedAt: new Date(now).toISOString(), request: validation.data };
}
