"use client";

import { useState } from "react";
import { Menu, Search, HelpCircle, Bell } from "lucide-react";

const archivo = "var(--font-archivo)";
const hanken = "var(--font-hanken)";

interface HeaderProps {
  query: string;
  onSearch: (value: string) => void;
  onOpenMenu: () => void;
}

function IconButton({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      title={title}
      style={{
        position: "relative",
        width: 40,
        height: 40,
        borderRadius: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        color: "#6E6B67",
        transition: "background .15s, color .15s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "#EBE8E3";
        e.currentTarget.style.color = "#262524";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "#6E6B67";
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
}: HeaderProps) {
  const [focused, setFocused] = useState(false);

  return (
    <header
      style={{
        height: 70,
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        background: "#F4F3F1",
        borderBottom: "1px solid #E7E4DF",
        zIndex: 20,
      }}
    >
      {/* Coluna esquerda — hambúrguer (mobile) */}
      <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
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
          width: 520,
          flexShrink: 0,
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

      {/* Coluna direita — ações */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4 }}>
        <IconButton title="Ajuda">
          <HelpCircle size={20} strokeWidth={1.7} />
        </IconButton>
        <IconButton title="Notificações">
          <Bell size={20} strokeWidth={1.7} />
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
              animation: "exPulse 2.4s ease-in-out infinite",
            }}
          />
        </IconButton>
      </div>
    </header>
  );
}
