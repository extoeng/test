"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, LogOut, UserCircle, Phone } from "lucide-react";
import { MENU_NAV } from "@/lib/apps";
import { initials, type UserProfile } from "@/lib/user";

export type View = "inicio" | "ramais";

const archivo = "var(--font-archivo)";
const hanken = "var(--font-hanken)";

// Paleta do tema escuro da sidebar
const SB = {
  bg: "#17161A",
  border: "#2A2826",
  sectionLabel: "#4A4744",
  portalLabel: "#504C49",
  navInactive: "#C8C4C0",
  navActive: "#FFFFFF",
  navIconInactive: "#504C49",
  navBgActive: "#8B2012",
  navBgHover: "rgba(255,255,255,.06)",
  footerBorder: "#222020",
  userName: "#FFFFFF",
  userRole: "#625E5A",
  avatarBg: "#3A3835",
  logoutColor: "#625E5A",
  logoutHoverBg: "rgba(255,255,255,.07)",
  logoutHoverColor: "#FFFFFF",
  closeBtnHoverBg: "rgba(255,255,255,.07)",
};

interface SidebarProps {
  user: UserProfile;
  view: View;
  onSelectView: (v: View) => void;
  onClose: () => void;
  onOpenProfile: () => void;
}

function NavItem({
  label,
  icon: Icon,
  active,
  onClick,
}: {
  label: string;
  icon: typeof MENU_NAV.icon;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 12px",
        borderRadius: 10,
        cursor: "pointer",
        fontFamily: hanken,
        fontWeight: 500,
        fontSize: 14,
        background: active ? SB.navBgActive : "transparent",
        color: active ? SB.navActive : SB.navInactive,
        transition: "background .15s",
      }}
      onMouseEnter={(e) => {
        if (!active) e.currentTarget.style.background = SB.navBgHover;
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.background = "transparent";
      }}
    >
      <span
        style={{
          display: "inline-flex",
          color: active ? "#FFFFFF" : SB.navIconInactive,
        }}
      >
        <Icon size={19} strokeWidth={1.7} />
      </span>
      {label}
    </div>
  );
}

const sectionLabel: React.CSSProperties = {
  fontFamily: archivo,
  fontWeight: 600,
  fontSize: 11,
  lineHeight: 1,
  letterSpacing: ".13em",
  textTransform: "uppercase",
  color: SB.sectionLabel,
  padding: "18px 12px 8px",
};

export default function Sidebar({ user, view, onSelectView, onClose, onOpenProfile }: SidebarProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // segue para o login mesmo que a chamada falhe
    }
    router.replace("/login");
    router.refresh();
  };

  return (
    <aside
      className="ex-sidebar"
      style={{
        top: 0,
        left: 0,
        height: "100%",
        width: 264,
        flexShrink: 0,
        transition: "transform .28s cubic-bezier(.4,0,.2,1)",
        zIndex: 40,
        background: SB.bg,
        borderRight: `1px solid ${SB.border}`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Topo: logo + label + botão fechar (mobile) */}
      <div
        style={{
          padding: "28px 22px 20px",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Botão fechar (mobile) — posicionado absoluto para não quebrar o centramento */}
        <div
          className="ex-hamburger"
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            width: 34,
            height: 34,
            borderRadius: 9,
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: SB.navInactive,
            transition: "background .15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = SB.closeBtnHoverBg)}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <X size={18} strokeWidth={1.7} />
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/exto-logo-transparent.png"
          alt="exto"
          style={{
            height: 80,
            width: "auto",
            display: "block",
            marginBottom: 10,
            filter: "brightness(0) invert(1)",
          }}
        />
      </div>

      {/* Nav */}
      <nav
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "6px 14px 14px",
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <div style={{ ...sectionLabel, padding: "14px 12px 8px" }}>Menu</div>
        <NavItem
          label={MENU_NAV.label}
          icon={MENU_NAV.icon}
          active={view === "inicio"}
          onClick={() => onSelectView("inicio")}
        />
        <NavItem
          label="Ramais"
          icon={Phone}
          active={view === "ramais"}
          onClick={() => onSelectView("ramais")}
        />
      </nav>

      {/* Rodapé: meu perfil + cartão do usuário */}
      <div style={{ padding: "0 14px" }}>
        <div style={{ padding: "10px 0" }}>
          <NavItem
            label="Meu Perfil"
            icon={UserCircle}
            active={false}
            onClick={onOpenProfile}
          />
        </div>
      </div>
      <div style={{ padding: 14, borderTop: `1px solid ${SB.footerBorder}` }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 11,
            padding: 8,
            borderRadius: 12,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: SB.avatarBg,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: archivo,
              fontWeight: 600,
              fontSize: 14,
              flexShrink: 0,
            }}
          >
            {initials(user.name)}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontFamily: archivo,
                fontWeight: 600,
                fontSize: 14,
                lineHeight: 1.2,
                color: SB.userName,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {user.name}
            </div>
            <div
              style={{
                fontFamily: hanken,
                fontWeight: 400,
                fontSize: 12,
                lineHeight: 1.3,
                color: SB.userRole,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {user.role}
            </div>
          </div>
          <div
            title="Sair"
            onClick={handleLogout}
            style={{
              width: 32,
              height: 32,
              borderRadius: 9,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: loggingOut ? "default" : "pointer",
              color: SB.logoutColor,
              flexShrink: 0,
              opacity: loggingOut ? 0.6 : 1,
              transition: "background .15s, color .15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = SB.logoutHoverBg;
              e.currentTarget.style.color = SB.logoutHoverColor;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = SB.logoutColor;
            }}
          >
            <LogOut size={17} strokeWidth={1.7} />
          </div>
        </div>
      </div>
    </aside>
  );
}
