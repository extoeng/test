/**
 * Sessão assinada (HMAC-SHA256) usando Web Crypto — funciona tanto no
 * runtime Edge (middleware) quanto no Node (route handlers / server components).
 *
 * O token tem o formato `payloadBase64Url.assinaturaBase64Url`, onde o payload
 * é um JSON `{ sub, exp }`. A assinatura impede que o cookie seja forjado.
 */

export const SESSION_COOKIE = "exto_session";

/** Validade da sessão (7 dias). */
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

// ⚠️ Em produção defina SESSION_SECRET via variável de ambiente.
const SECRET =
  process.env.SESSION_SECRET || "dev-insecure-secret-troque-em-producao";

export interface SessionPayload {
  sub: string; // e-mail do usuário
  exp: number; // expiração (epoch ms)
}

const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  const norm = str.replace(/-/g, "+").replace(/_/g, "/");
  const padded = norm + "=".repeat((4 - (norm.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function getKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

/** Cria um token de sessão assinado. */
export async function signSession(payload: SessionPayload): Promise<string> {
  const payloadB64 = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await getKey();
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payloadB64));
  return `${payloadB64}.${toBase64Url(new Uint8Array(sig))}`;
}

/** Verifica a assinatura e a validade; retorna o payload ou null. */
export async function verifySession(
  token: string | undefined | null,
): Promise<SessionPayload | null> {
  if (!token) return null;
  const dot = token.indexOf(".");
  if (dot < 0) return null;

  const payloadB64 = token.slice(0, dot);
  const sigB64 = token.slice(dot + 1);

  try {
    const key = await getKey();
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      fromBase64Url(sigB64),
      encoder.encode(payloadB64),
    );
    if (!valid) return null;

    const payload = JSON.parse(
      new TextDecoder().decode(fromBase64Url(payloadB64)),
    ) as SessionPayload;

    if (!payload?.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}
