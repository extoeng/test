"use client";

import { useState } from "react";
import {
  Menu,
  Search,
  HelpCircle,
  Bell,
  ArrowLeft,
  Megaphone,
  Receipt,
  Wallet,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";

const archivo = "var(--font-archivo)";
const hanken = "var(--font-hanken)";

interface NotificationItem {
  id: number;
  icon: LucideIcon;
  title: string;
  desc: string;
  time: string;
  unread: boolean;
}

const NOTIFICATIONS: NotificationItem[] = [
  {
    id: 1,
    icon: Megaphone,
    title: "Novo comunicado",
    desc: "Nova Política de Segurança em Obras entra em vigor.",
    time: "há 2 h",
    unread: true,
  },
  {
    id: 2,
    icon: Receipt,
    title: "Holerite disponível",
    desc: "Seu holerite de junho já está disponível.",
    time: "há 5 h",
    unread: true,
  },
  {
    id: 3,
    icon: Wallet,
    title: "Reembolso aprovado",
    desc: "Seu reembolso de R$ 320,00 foi aprovado.",
    time: "ontem",
    unread: false,
  },
  {
    id: 4,
    icon: LifeBuoy,
    title: "Chamado atualizado",
    desc: "Seu chamado #1042 foi respondido pelo suporte.",
    time: "ontem",
    unread: false,
  },
];

interface HeaderProps {
  query: string;
  onSearch: (value: string) => void;
  onOpenMenu: () => void;
  /** Reserva a faixa do painel direito p/ centralizar a busca com o conteúdo. */
  rightSpacer?: boolean;
  /** Exibe o botão de voltar (telas que não são o Início). */
  showBack?: boolean;
  onBack?: () => void;
}

function IconButton({
  title,
  children,
  onClick,
  active,
}: {
  title: string;
  children: React.ReactNode;
  onClick?: () => void;
  active?: boolean;
}) {
  return (
    <div
      title={title}
      onClick={onClick}
      style={{
        position: "relative",
        width: 40,
        height: 40,
        borderRadius: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        background: active ? "#EBE8E3" : "transparent",
        color: active ? "#262524" : "#6E6B67",
        transition: "background .15s, color .15s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "#EBE8E3";
        e.currentTarget.style.color = "#262524";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = active ? "#EBE8E3" : "transparent";
        e.currentTarget.style.color = active ? "#262524" : "#6E6B67";
      }}
    >
      {children}
    </div>
  );
}

export default function Header({
  query,
  onSearch,
  onOpenMenu,
  rightSpacer = true,
  showBack = false,
  onBack,
}: HeaderProps) {
  const [focused, setFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length;

  return (
    <header
      style={{
        position: "relative",
        height: 70,
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        background: "#F4F3F1",
        borderBottom: "1px solid #E7E4DF",
        zIndex: 20,
      }}
    >
      {/* Área principal — alinhada com o conteúdo central (exclui o painel direito) */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 24px", minWidth: 0 }}>
      {/* Coluna esquerda — voltar + hambúrguer (mobile) */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 6 }}>
        {showBack && (
          <button
            type="button"
            title="Voltar ao Início"
            onClick={onBack}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              height: 38,
              padding: "0 13px 0 10px",
              border: "1px solid #E2DFD9",
              background: "#fff",
              borderRadius: 10,
              cursor: "pointer",
              color: "#3C3A37",
              fontFamily: "var(--font-hanken)",
              fontWeight: 500,
              fontSize: 13.5,
              flexShrink: 0,
              transition: "background .15s, border-color .15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#F4F2EE";
              e.currentTarget.style.borderColor = "#D6D1C9";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#fff";
              e.currentTarget.style.borderColor = "#E2DFD9";
            }}
          >
            <ArrowLeft size={17} strokeWidth={1.9} />
            Voltar
          </button>
        )}
        <div
          className="ex-hamburger"
          onClick={onOpenMenu}
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#3C3A37",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#EBE8E3")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <Menu size={20} strokeWidth={1.7} />
        </div>
      </div>

      {/* Coluna central — busca centralizada */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          maxWidth: 520,
          position: "relative",
          display: "flex",
          alignItems: "center",
        }}
      >
        <span
          style={{
            position: "absolute",
            left: 14,
            color: "#A8A29A",
            display: "inline-flex",
            pointerEvents: "none",
          }}
        >
          <Search size={18} strokeWidth={1.7} />
        </span>
        <input
          value={query}
          onChange={(e) => onSearch(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Buscar aplicativos, ferramentas e atalhos…"
          style={{
            width: "100%",
            height: 43,
            border: `1px solid ${focused ? "var(--accent)" : "#E2DFD9"}`,
            background: "#fff",
            borderRadius: 11,
            padding: "0 14px 0 42px",
            fontFamily: hanken,
            fontWeight: 400,
            fontSize: 14,
            color: "#262524",
            outline: "none",
            boxShadow: focused ? "0 0 0 3px rgba(174,58,35,.12)" : "none",
            transition: "border-color .15s, box-shadow .15s",
          }}
        />
      </div>

      {/* Coluna direita — espaçador (mantém a busca centralizada com o conteúdo) */}
      <div style={{ flex: 1 }} />
      </div>{/* fim área principal */}

      {/* Espaçador alinhado ao painel direito (mantém a busca centralizada com o conteúdo) */}
      {rightSpacer && (
        <div className="ex-rightpanel-spacer" style={{ width: 268, flexShrink: 0 }} />
      )}

      {/* Ações — grudadas na borda direita da tela */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 4,
          paddingRight: 24,
        }}
      >
        <IconButton title="Ajuda">
          <HelpCircle size={20} strokeWidth={1.7} />
        </IconButton>
        <IconButton
          title="Notificações"
          active={notifOpen}
          onClick={() => setNotifOpen((o) => !o)}
        >
          <Bell size={20} strokeWidth={1.7} />
          {unreadCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: 9,
                right: 10,
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "var(--accent)",
                border: "1.5px solid #F4F3F1",
                animation: notifOpen ? "none" : "exPulse 2.4s ease-in-out infinite",
              }}
            />
          )}
        </IconButton>
      </div>

      {/* Popover de notificações */}
      {notifOpen && (
        <>
          <div
            onClick={() => setNotifOpen(false)}
            style={{ position: "fixed", inset: 0, zIndex: 49 }}
          />
          <div
            role="dialog"
            aria-label="Notificações"
            style={{
              position: "fixed",
              top: 64,
              right: 18,
              width: 348,
              maxWidth: "calc(100vw - 24px)",
              background: "#fff",
              border: "1px solid #EAE7E2",
              borderRadius: 16,
              boxShadow: "0 20px 48px -16px rgba(38,37,36,.34)",
              zIndex: 50,
              overflow: "hidden",
              animation: "exFloat .18s ease",
            }}
          >
            {/* Cabeçalho do popover */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 16px",
                borderBottom: "1px solid #EFECE7",
              }}
            >
              <span
                style={{
                  fontFamily: archivo,
                  fontWeight: 600,
                  fontSize: 14,
                  color: "#262524",
                }}
              >
                Notificações
              </span>
              {unreadCount > 0 && (
                <span
                  style={{
                    fontFamily: hanken,
                    fontWeight: 600,
                    fontSize: 11,
                    color: "var(--accent)",
                    background: "rgba(174,58,35,.10)",
                    padding: "3px 9px",
                    borderRadius: 20,
                  }}
                >
                  {unreadCount} {unreadCount === 1 ? "nova" : "novas"}
                </span>
              )}
            </div>

            {/* Lista */}
            <div style={{ maxHeight: 360, overflowY: "auto" }}>
              {NOTIFICATIONS.map((n, i) => {
                const Icon = n.icon;
                return (
                  <div
                    key={n.id}
                    style={{
                      display: "flex",
                      gap: 12,
                      padding: "13px 16px",
                      borderTop: i > 0 ? "1px solid #F2EFEA" : "none",
                      background: n.unread ? "rgba(174,58,35,.035)" : "transparent",
                      cursor: "pointer",
                      transition: "background .15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#F7F5F2")}
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = n.unread
                        ? "rgba(174,58,35,.035)"
                        : "transparent")
                    }
                  >
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: "#F4F2EE",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#3C3A37",
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={17} strokeWidth={1.7} />
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                          marginBottom: 2,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: hanken,
                            fontWeight: 600,
                            fontSize: 13,
                            color: "#262524",
                          }}
                        >
                          {n.title}
                        </span>
                        {n.unread && (
                          <span
                            style={{
                              width: 7,
                              height: 7,
                              borderRadius: "50%",
                              background: "var(--accent)",
                              flexShrink: 0,
                            }}
                          />
                        )}
                      </div>
                      <div
                        style={{
                          fontFamily: hanken,
                          fontWeight: 400,
                          fontSize: 12.5,
                          lineHeight: 1.4,
                          color: "#7C776F",
                          marginBottom: 3,
                        }}
                      >
                        {n.desc}
                      </div>
                      <div
                        style={{
                          fontFamily: hanken,
                          fontWeight: 400,
                          fontSize: 11.5,
                          color: "#A8A29A",
                        }}
                      >
                        {n.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Rodapé */}
            <div style={{ borderTop: "1px solid #EFECE7", padding: 8 }}>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                style={{
                  width: "100%",
                  height: 38,
                  border: "none",
                  background: "transparent",
                  borderRadius: 10,
                  fontFamily: hanken,
                  fontWeight: 600,
                  fontSize: 13,
                  color: "var(--accent)",
                  cursor: "pointer",
                  transition: "background .15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(174,58,35,.07)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                Ver todas as notificações
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
