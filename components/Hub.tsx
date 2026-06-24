"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, ArrowRight, Search } from "lucide-react";
import {
  APPS,
  APP_ICON,
  CAT_LABELS,
  CAT_ORDER,
  DEFAULT_FAVS,
  RECENT_IDS,
  greetingFor,
  todayLabel,
  type Category,
} from "@/lib/apps";
import Sidebar from "./Sidebar";
import Header from "./Header";
import AppCard from "./AppCard";
import RightPanel from "./RightPanel";
import ProfileModal from "./ProfileModal";

const archivo = "var(--font-archivo)";
const hanken = "var(--font-hanken)";

type ActiveCat = Category | "all";

const sectionTitle: React.CSSProperties = {
  margin: 0,
  fontFamily: archivo,
  fontWeight: 600,
  fontSize: 13,
  lineHeight: 1,
  letterSpacing: ".08em",
  textTransform: "uppercase",
  color: "#8A857E",
};

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(244px, 1fr))",
  gap: "var(--gap)",
};

export default function Hub() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<ActiveCat>("all");
  const [favs, setFavs] = useState<string[]>(DEFAULT_FAVS);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);

  // Saudação/data: só no cliente, para evitar mismatch de hidratação.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const openApp = (name: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(name);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  };

  const toggleFav = (id: string) =>
    setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const selectCat = (id: ActiveCat) => {
    setActiveCat(id);
    setMenuOpen(false);
  };

  const q = query.trim().toLowerCase();
  const match = (a: (typeof APPS)[number]) =>
    q === "" || a.name.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q);

  const groups = useMemo(() => {
    return CAT_ORDER.map((cat) => {
      const apps = APPS.filter(
        (a) => a.cat === cat && (activeCat === "all" || activeCat === cat) && match(a),
      );
      return {
        cat,
        label: CAT_LABELS[cat],
        apps,
        count: `${apps.length} ${apps.length === 1 ? "app" : "apps"}`,
      };
    }).filter((g) => g.apps.length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCat, q]);

  const showExtras = q === "" && activeCat === "all";
  const bannerVisible = showExtras;
  const isEmpty = groups.length === 0;

  const favApps = APPS.filter((a) => favs.includes(a.id));
  const recentApps = RECENT_IDS.map((id) => APPS.find((a) => a.id === id)).filter(
    (a): a is (typeof APPS)[number] => Boolean(a),
  );

  const greeting = now ? `${greetingFor(now.getHours())}, Mariana` : "";
  const today = now ? todayLabel(now) : "";
  const favCount = `${favApps.length} ${favApps.length === 1 ? "aplicativo" : "aplicativos"}`;

  return (
    <div
      className="ex-root"
      data-menu-open={menuOpen}
      style={{
        height: "100vh",
        display: "flex",
        overflow: "hidden",
        fontFamily: hanken,
        color: "#262524",
        background: "#F4F3F1",
      }}
    >
      {/* Backdrop da gaveta (mobile) */}
      <div
        className="ex-backdrop"
        onClick={() => setMenuOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(22,20,18,.45)",
          zIndex: 35,
        }}
      />

      <Sidebar
        activeCat={activeCat}
        onSelectCat={selectCat}
        onClose={() => setMenuOpen(false)}
        onOpenProfile={() => setProfileOpen(true)}
      />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Header
          query={query}
          onSearch={setQuery}
          onOpenMenu={() => setMenuOpen(true)}
        />

        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <main style={{ flex: 1, overflowY: "auto", padding: "26px 24px 64px" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            {/* Saudação */}
            {now && (
              <div style={{ marginBottom: 28 }}>
                <div
                  style={{
                    fontFamily: archivo,
                    fontWeight: 700,
                    fontSize: 28,
                    lineHeight: 1.15,
                    color: "#262524",
                  }}
                >
                  {greeting}
                </div>
                <div
                  style={{
                    fontFamily: hanken,
                    fontWeight: 400,
                    fontSize: 14,
                    lineHeight: 1,
                    color: "#9A958D",
                    marginTop: 5,
                  }}
                >
                  {today}
                </div>
              </div>
            )}

            {/* Banner de comunicado */}
            {bannerVisible && (
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #EAE7E2",
                  borderLeft: "4px solid var(--accent)",
                  borderRadius: 14,
                  padding: "22px 26px",
                  display: "flex",
                  alignItems: "center",
                  gap: 26,
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 11 }}>
                    <span
                      style={{
                        fontFamily: archivo,
                        fontWeight: 600,
                        fontSize: 10.5,
                        lineHeight: 1,
                        letterSpacing: ".12em",
                        textTransform: "uppercase",
                        color: "var(--accent)",
                        background: "rgba(174,58,35,.10)",
                        padding: "5px 10px",
                        borderRadius: 20,
                      }}
                    >
                      Comunicado
                    </span>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontFamily: hanken,
                        fontWeight: 500,
                        fontSize: 12,
                        color: "#A8A29A",
                      }}
                    >
                      <Calendar size={14} strokeWidth={1.7} />
                      23 jun
                    </span>
                  </div>
                  <h2
                    style={{
                      margin: "0 0 6px",
                      fontFamily: archivo,
                      fontWeight: 600,
                      fontSize: 19,
                      lineHeight: 1.3,
                      color: "#262524",
                    }}
                  >
                    Nova Política de Segurança em Obras entra em vigor
                  </h2>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: hanken,
                      fontWeight: 400,
                      fontSize: 14,
                      lineHeight: 1.5,
                      color: "#7C776F",
                      maxWidth: "62ch",
                    }}
                  >
                    Treinamento NR-18 obrigatório disponível até 30/06. Confira as diretrizes
                    atualizadas para todos os canteiros da Exto.
                  </p>
                </div>
                <button
                  type="button"
                  style={{
                    flexShrink: 0,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 9,
                    background: "var(--accent)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 11,
                    padding: "12px 20px",
                    fontFamily: hanken,
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: "pointer",
                    transition: "filter .15s, transform .15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.filter = "brightness(.93)";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.filter = "none";
                    e.currentTarget.style.transform = "none";
                  }}
                >
                  Ler comunicado
                  <ArrowRight size={17} strokeWidth={1.7} />
                </button>
              </div>
            )}

            {/* Seções extras (atalhos + favoritos) */}
            {showExtras && (
              <div>
                <div style={{ marginTop: 30, marginBottom: 14 }}>
                  <h3 style={sectionTitle}>Atalhos recentes</h3>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    overflowX: "auto",
                    paddingBottom: 4,
                    marginBottom: 6,
                  }}
                >
                  {recentApps.map((app) => {
                    const Icon = APP_ICON[app.id];
                    return (
                      <div
                        key={app.id}
                        onClick={() => openApp(app.name)}
                        style={{
                          flex: "0 0 auto",
                          display: "flex",
                          alignItems: "center",
                          gap: 11,
                          background: "#fff",
                          border: "1px solid #EAE7E2",
                          borderRadius: 12,
                          padding: "11px 15px",
                          cursor: "pointer",
                          transition: "border-color .15s, box-shadow .15s, transform .15s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = "#D6D1C9";
                          e.currentTarget.style.boxShadow = "0 8px 20px -12px rgba(38,37,36,.2)";
                          e.currentTarget.style.transform = "translateY(-2px)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "#EAE7E2";
                          e.currentTarget.style.boxShadow = "none";
                          e.currentTarget.style.transform = "none";
                        }}
                      >
                        <span style={{ display: "inline-flex", color: "#3C3A37" }}>
                          <Icon size={19} strokeWidth={1.7} />
                        </span>
                        <span
                          style={{
                            fontFamily: hanken,
                            fontWeight: 500,
                            fontSize: 13.5,
                            color: "#33312E",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {app.name}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    marginTop: 30,
                    display: "flex",
                    alignItems: "baseline",
                    gap: 10,
                    marginBottom: 14,
                  }}
                >
                  <h3 style={sectionTitle}>Favoritos</h3>
                  <span
                    style={{
                      fontFamily: hanken,
                      fontWeight: 500,
                      fontSize: 12,
                      color: "#A8A29A",
                    }}
                  >
                    {favCount}
                  </span>
                </div>
                <div style={gridStyle}>
                  {favApps.map((app) => (
                    <AppCard
                      key={app.id}
                      app={app}
                      isFav={favs.includes(app.id)}
                      onOpen={() => openApp(app.name)}
                      onToggleFav={() => toggleFav(app.id)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Grupos por categoria */}
            {groups.map((g) => (
              <section key={g.cat} style={{ marginTop: 34 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <h3 style={{ ...sectionTitle, whiteSpace: "nowrap" }}>{g.label}</h3>
                  <span style={{ height: 1, flex: 1, background: "#E7E4DF" }} />
                  <span
                    style={{
                      fontFamily: hanken,
                      fontWeight: 500,
                      fontSize: 12,
                      color: "#A8A29A",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {g.count}
                  </span>
                </div>
                <div style={gridStyle}>
                  {g.apps.map((app) => (
                    <AppCard
                      key={app.id}
                      app={app}
                      isFav={favs.includes(app.id)}
                      onOpen={() => openApp(app.name)}
                      onToggleFav={() => toggleFav(app.id)}
                    />
                  ))}
                </div>
              </section>
            ))}

            {/* Estado vazio */}
            {isEmpty && (
              <div style={{ textAlign: "center", padding: "80px 20px", color: "#A8A29A" }}>
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 14,
                    background: "#EDEAE5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                    color: "#B6B0A7",
                  }}
                >
                  <Search size={26} strokeWidth={1.7} />
                </div>
                <div
                  style={{
                    fontFamily: archivo,
                    fontWeight: 600,
                    fontSize: 16,
                    color: "#6E6B67",
                    marginBottom: 5,
                  }}
                >
                  Nenhum aplicativo encontrado
                </div>
                <div style={{ fontFamily: hanken, fontWeight: 400, fontSize: 13.5 }}>
                  Tente outro termo de busca ou categoria.
                </div>
              </div>
            )}
          </div>
        </main>
        <RightPanel today={now} />
        </div>{/* fim flex row */}
      </div>

      {/* Modal de Perfil */}
      {profileOpen && <ProfileModal onClose={() => setProfileOpen(false)} />}

      {/* Toast */}
      {toast && (
        <div
          style={{
            position: "fixed",
            left: "50%",
            bottom: 28,
            transform: "translateX(-50%)",
            background: "#262524",
            color: "#fff",
            padding: "13px 22px",
            borderRadius: 30,
            fontFamily: hanken,
            fontWeight: 500,
            fontSize: 13.5,
            boxShadow: "0 16px 36px -10px rgba(0,0,0,.45)",
            zIndex: 60,
            display: "flex",
            alignItems: "center",
            gap: 11,
            animation: "exFloat .25s ease",
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "var(--accent)",
              animation: "exPulse 1s ease-in-out infinite",
            }}
          />
          Abrindo {toast}…
        </div>
      )}
    </div>
  );
}
