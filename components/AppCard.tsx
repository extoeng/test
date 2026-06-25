"use client";

import { Star } from "lucide-react";
import { APP_ICON, BADGE_STYLE, type AppItem } from "@/lib/apps";

interface AppCardProps {
  app: AppItem;
  isFav: boolean;
  onOpen: () => void;
  onToggleFav: () => void;
}

const archivo = "var(--font-archivo)";
const hanken = "var(--font-hanken)";

export default function AppCard({ app, isFav, onOpen, onToggleFav }: AppCardProps) {
  const Icon = APP_ICON[app.id];
  const badge = app.bk ? BADGE_STYLE[app.bk] : null;

  return (
    <div
      onClick={onOpen}
      style={{
        position: "relative",
        background: "#fff",
        border: "1px solid #EAE7E2",
        borderRadius: 16,
        padding: "var(--pad)",
        cursor: "pointer",
        transition: "border-color .18s, box-shadow .18s, transform .18s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = "#D6D1C9";
        el.style.boxShadow = "0 12px 30px -14px rgba(38,37,36,.22)";
        el.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = "#EAE7E2";
        el.style.boxShadow = "none";
        el.style.transform = "none";
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 10,
          marginBottom: 14,
        }}
      >
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 12,
            background: "#F4F2EE",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#3C3A37",
          }}
        >
          <Icon size={23} strokeWidth={1.7} />
        </div>

        <button
          type="button"
          title={isFav ? "Remover dos favoritos" : "Favoritar"}
          aria-pressed={isFav}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFav();
          }}
          style={{
            width: 30,
            height: 30,
            border: "none",
            background: "transparent",
            borderRadius: 9,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: isFav ? "var(--accent)" : "#CBC6BE",
            transition: "background .15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#F4F2EE")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <Star size={17} strokeWidth={1.7} fill={isFav ? "currentColor" : "none"} />
        </button>
      </div>

      <div
        style={{
          fontFamily: archivo,
          fontWeight: 600,
          fontSize: 15.5,
          lineHeight: 1.2,
          color: "#262524",
          marginBottom: 5,
        }}
      >
        {app.name}
      </div>
      <div
        style={{
          fontFamily: hanken,
          fontWeight: 400,
          fontSize: 13,
          lineHeight: 1.45,
          color: "#7C776F",
        }}
      >
        {app.desc}
      </div>

      {app.badge && badge && (
        <div
          style={{
            marginTop: 13,
            display: "inline-flex",
            alignItems: "center",
            fontFamily: hanken,
            fontWeight: 500,
            fontSize: 11.5,
            color: badge.color,
            background: badge.bg,
            padding: "4px 10px",
            borderRadius: 20,
          }}
        >
          {app.badge}
        </div>
      )}
    </div>
  );
}
