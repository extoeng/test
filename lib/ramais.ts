/** Tipos e dados (mock) da lista de ramais do portal. */

export interface Ramal {
  id: number;
  name: string;
  extension: string;
  department: string;
  email: string | null;
  celular: string | null;
  photoUrl: string | null;
}

export interface RamalDepartment {
  name: string;
  /** Cor de fundo do cabeçalho do card. */
  color: string;
  /** Coluna (0..2) onde o departamento é exibido. */
  column: number;
  /** Ordem dentro da coluna. */
  order: number;
}

/** Iniciais (até 2) a partir do nome. */
export function initials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export const RAMAL_DEPARTMENTS: RamalDepartment[] = [
  { name: "Diretoria", color: "#E8DAD3", column: 0, order: 0 },
  { name: "RH & Pessoas", color: "#DDE7DF", column: 0, order: 1 },
  { name: "Obras & Operações", color: "#E9E1D2", column: 1, order: 0 },
  { name: "Compras & Suprimentos", color: "#E2E0EC", column: 1, order: 1 },
  { name: "Financeiro", color: "#DCE6EC", column: 2, order: 0 },
  { name: "Suporte & TI", color: "#EADFD9", column: 2, order: 1 },
];

export const RAMAIS: Ramal[] = [
  // Diretoria
  { id: 1, name: "Roberto Salles", extension: "2000", department: "Diretoria", email: "roberto.salles@exto.com.br", celular: "(11) 98801-2000", photoUrl: null },
  { id: 2, name: "Helena Castro", extension: "2001", department: "Diretoria", email: "helena.castro@exto.com.br", celular: "(11) 98801-2001", photoUrl: null },

  // RH & Pessoas
  { id: 3, name: "Patrícia Gomes", extension: "2100", department: "RH & Pessoas", email: "patricia.gomes@exto.com.br", celular: "(11) 99102-3100", photoUrl: null },
  { id: 4, name: "Lucas Ferreira", extension: "2101", department: "RH & Pessoas", email: "lucas.ferreira@exto.com.br", celular: "(11) 99102-3101", photoUrl: null },
  { id: 5, name: "Beatriz Lima", extension: "2102", department: "RH & Pessoas", email: "beatriz.lima@exto.com.br", celular: "(11) 99102-3102", photoUrl: null },

  // Obras & Operações
  { id: 6, name: "Mariana Alves", extension: "2200", department: "Obras & Operações", email: "mariana.alves@exto.com.br", celular: "(11) 99203-4200", photoUrl: null },
  { id: 7, name: "Carlos Eduardo", extension: "2201", department: "Obras & Operações", email: "carlos.eduardo@exto.com.br", celular: "(11) 99203-4201", photoUrl: null },
  { id: 8, name: "Fernanda Rocha", extension: "2202", department: "Obras & Operações", email: "fernanda.rocha@exto.com.br", celular: "(11) 99203-4202", photoUrl: null },
  { id: 9, name: "Paulo Henrique", extension: "2203", department: "Obras & Operações", email: "paulo.henrique@exto.com.br", celular: "(11) 99203-4203", photoUrl: null },

  // Compras & Suprimentos
  { id: 10, name: "André Souza", extension: "2300", department: "Compras & Suprimentos", email: "andre.souza@exto.com.br", celular: "(11) 99304-5300", photoUrl: null },
  { id: 11, name: "Juliana Martins", extension: "2301", department: "Compras & Suprimentos", email: "juliana.martins@exto.com.br", celular: "(11) 99304-5301", photoUrl: null },

  // Financeiro
  { id: 12, name: "Ricardo Mendes", extension: "2400", department: "Financeiro", email: "ricardo.mendes@exto.com.br", celular: "(11) 99405-6400", photoUrl: null },
  { id: 13, name: "Camila Dias", extension: "2401", department: "Financeiro", email: "camila.dias@exto.com.br", celular: "(11) 99405-6401", photoUrl: null },
  { id: 14, name: "Thiago Barros", extension: "2402", department: "Financeiro", email: "thiago.barros@exto.com.br", celular: "(11) 99405-6402", photoUrl: null },

  // Suporte & TI
  { id: 15, name: "Bruno Carvalho", extension: "2500", department: "Suporte & TI", email: "bruno.carvalho@exto.com.br", celular: "(11) 99506-7500", photoUrl: null },
  { id: 16, name: "Rafael Nunes", extension: "2501", department: "Suporte & TI", email: "rafael.nunes@exto.com.br", celular: "(11) 99506-7501", photoUrl: null },
];
