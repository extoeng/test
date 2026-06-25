/** Perfil público do colaborador (sem dados sensíveis). */

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  department: string;
  ramal: string;
  celular: string;
}

const PROFILES: Record<string, UserProfile> = {
  "eduardo.gomes@exto.com.br": {
    name: "Eduardo Gomes",
    email: "eduardo.gomes@exto.com.br",
    role: "Analista de TI",
    department: "Suporte & TI",
    ramal: "(11) 3724-2050",
    celular: "(11) 99876-5432",
  },
};

/** Iniciais (até 2) a partir do nome. */
export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] ?? "")
    .join("")
    .toUpperCase();
}

/** Primeiro nome (para saudação). */
export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name;
}

/** Busca o perfil pelo e-mail; cria um perfil mínimo se não houver cadastro. */
export function getUserProfile(email: string): UserProfile {
  const normalized = email.trim().toLowerCase();
  return (
    PROFILES[normalized] ?? {
      name: normalized,
      email: normalized,
      role: "Colaborador",
      department: "—",
      ramal: "—",
      celular: "—",
    }
  );
}
