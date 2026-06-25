import {
  Clock,
  Receipt,
  Sun,
  Building2,
  ClipboardList,
  Truck,
  Wallet,
  ShoppingCart,
  LifeBuoy,
  Folder,
  Home,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Category = "rh" | "obras" | "fin" | "ti";
export type BadgeKind = "ok" | "warn" | "accent";

export interface AppItem {
  id: string;
  cat: Category;
  name: string;
  desc: string;
  badge?: string;
  bk?: BadgeKind;
}

/** Apps do hub (mesma ordem e dados do protótipo de design). */
export const APPS: AppItem[] = [
  { id: "ponto", cat: "rh", name: "Ponto Digital", desc: "Registre entradas, saídas e justifique ausências." },
  { id: "holerite", cat: "rh", name: "Holerite", desc: "Contracheques, informes de rendimento e 13º.", badge: "Novo informe", bk: "accent" },
  { id: "ferias", cat: "rh", name: "Férias & Benefícios", desc: "Solicite férias e gerencie seus benefícios." },
  { id: "obras", cat: "obras", name: "Acompanhamento de Obras", desc: "Cronograma, medições e avanço físico das obras.", badge: "Atualizado hoje", bk: "ok" },
  { id: "diario", cat: "obras", name: "Diário de Obra", desc: "Registros diários, clima e efetivo em campo." },
  { id: "frota", cat: "obras", name: "Frota & Veículos", desc: "Reserve veículos e acompanhe manutenções." },
  { id: "reembolso", cat: "fin", name: "Reembolsos", desc: "Lance despesas e adiantamentos de viagem.", badge: "2 em análise", bk: "warn" },
  { id: "compras", cat: "fin", name: "Compras & Suprimentos", desc: "Requisições, cotações e ordens de compra." },
  { id: "chamados", cat: "ti", name: "Chamados TI", desc: "Abra e acompanhe tickets de suporte técnico.", badge: "1 aberto", bk: "accent" },
  { id: "ged", cat: "ti", name: "Documentos (GED)", desc: "Contratos, projetos e arquivos da empresa." },
];

/** Ícone (lucide) de cada app. */
export const APP_ICON: Record<string, LucideIcon> = {
  ponto: Clock,
  holerite: Receipt,
  ferias: Sun,
  obras: Building2,
  diario: ClipboardList,
  frota: Truck,
  reembolso: Wallet,
  compras: ShoppingCart,
  chamados: LifeBuoy,
  ged: Folder,
};

export const CAT_LABELS: Record<Category, string> = {
  rh: "RH & Pessoas",
  obras: "Obras & Operações",
  fin: "Financeiro",
  ti: "Suporte & TI",
};

/** Ordem de exibição das categorias. */
export const CAT_ORDER: Category[] = ["rh", "obras", "fin", "ti"];

/** Itens de navegação por categoria (label + ícone). */
export const CAT_NAV: { id: Category; label: string; icon: LucideIcon }[] = [
  { id: "rh", label: "RH & Pessoas", icon: Users },
  { id: "obras", label: "Obras & Operações", icon: Building2 },
  { id: "fin", label: "Financeiro", icon: Wallet },
  { id: "ti", label: "Suporte & TI", icon: LifeBuoy },
];

export const MENU_NAV = { id: "all" as const, label: "Início", icon: Home };

/** Estilo de cada tipo de badge. */
export const BADGE_STYLE: Record<BadgeKind, { color: string; bg: string }> = {
  ok: { color: "#2F7D5B", bg: "rgba(47,125,91,.10)" },
  warn: { color: "#9A6A12", bg: "rgba(154,106,18,.12)" },
  accent: { color: "var(--accent)", bg: "rgba(174,58,35,.10)" },
};

/** Favoritos padrão. */
export const DEFAULT_FAVS = ["ponto", "holerite", "obras", "reembolso"];

/** Ordem fixa dos atalhos recentes. */
export const RECENT_IDS = ["ponto", "obras", "holerite", "chamados"];

/** Saudação dinâmica pelo horário. */
export function greetingFor(hour: number): string {
  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
}

/** Data atual em pt-BR, capitalizada (ex.: "Terça-feira, 23 de junho"). */
export function todayLabel(date = new Date()): string {
  const s = date.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });
  return s.charAt(0).toUpperCase() + s.slice(1);
}
