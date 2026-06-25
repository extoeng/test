/**
 * Verificação de credenciais — SERVER-ONLY (usa node:crypto).
 * Importe apenas em route handlers / server components, nunca no cliente.
 *
 * A senha NÃO é armazenada em texto puro: guardamos apenas o salt e o hash
 * scrypt. A comparação é feita em tempo constante (timingSafeEqual).
 *
 * Usuário de teste:
 *   e-mail: eduardo.gomes@exto.com.br
 *   senha:  exto
 */

import { scryptSync, timingSafeEqual } from "node:crypto";

interface StoredUser {
  email: string;
  name: string;
  salt: string; // hex
  hash: string; // hex (scrypt, keylen 64)
}

const USERS: StoredUser[] = [
  {
    email: "eduardo.gomes@exto.com.br",
    name: "Eduardo Gomes",
    salt: "05efa7bf96ea094d1092c492a4cdaf17",
    hash: "fe520e04e1a5a87fc8fb6e5a26ce0fb623f661be78de05400a0307c62d5260c7c5808ba605010ac32238f00850e5ba0bdefc6fb8b5f606bc9742e7751b88fb21",
  },
];

export interface AuthUser {
  email: string;
  name: string;
}

/** Retorna o usuário se as credenciais forem válidas, senão null. */
export function verifyCredentials(
  email: string,
  password: string,
): AuthUser | null {
  const normalized = email.trim().toLowerCase();
  const user = USERS.find((u) => u.email === normalized);

  // Calcula o hash mesmo quando o usuário não existe, para reduzir a diferença
  // de tempo entre "usuário inexistente" e "senha incorreta".
  const salt = Buffer.from(user?.salt ?? "00".repeat(16), "hex");
  const computed = scryptSync(password, salt, 64);

  if (!user) return null;

  const stored = Buffer.from(user.hash, "hex");
  if (
    computed.length !== stored.length ||
    !timingSafeEqual(computed, stored)
  ) {
    return null;
  }

  return { email: user.email, name: user.name };
}
