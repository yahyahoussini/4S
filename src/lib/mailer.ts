/**
 * Remise d'une demande d'étude à la messagerie de 4S.
 *
 * Le résultat distingue trois cas, pour que le visiteur sache exactement ce
 * qui s'est passé : message accepté par le serveur de messagerie, message
 * refusé, ou échec technique avant toute réponse.
 */
import "server-only";

import { createTransport } from "nodemailer";

import type { DeliveryConfig } from "@/config/delivery";
import { formatStudyRequest, studyRequestSubject, type StudyRequest } from "@/lib/study-request";

export type SendOutcome =
  | { accepted: true; messageId: string }
  | { accepted: false; reason: "refused" | "error"; detail: string };

export async function sendStudyRequestEmail(config: DeliveryConfig, request: StudyRequest): Promise<SendOutcome> {
  const transport = createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure,
    auth: { user: config.smtp.user, pass: config.smtp.password },
    // Un visiteur attend la réponse : mieux vaut un échec net qu'une attente sans fin.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  try {
    const info = await transport.sendMail({
      from: { name: "Site 4S", address: config.from },
      to: config.to,
      replyTo: { name: request.nom, address: request.email },
      subject: `[Site 4S] ${studyRequestSubject(request)}`,
      text: formatStudyRequest(request),
    });

    const accepted = info.accepted.length > 0 && info.rejected.length === 0;
    if (!accepted) return { accepted: false, reason: "refused", detail: info.response };
    return { accepted: true, messageId: info.messageId };
  } catch (error) {
    // Une erreur qui porte un code de réponse SMTP vient du serveur de messagerie : il a répondu, et refusé.
    // Sans code de réponse, la connexion n'a pas abouti ou s'est interrompue.
    const answered = typeof (error as { responseCode?: unknown }).responseCode === "number";
    return {
      accepted: false,
      reason: answered ? "refused" : "error",
      detail: error instanceof Error ? error.message : String(error),
    };
  } finally {
    transport.close();
  }
}
