"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar, ArrowRight, ChevronRight, X, Phone } from "lucide-react";
import {
  APPS,
  DEFAULT_FAVS,
  greetingFor,
  todayLabel,
} from "@/lib/apps";
import { firstName, type UserProfile } from "@/lib/user";
import Sidebar, { type View } from "./Sidebar";
import Header from "./Header";
import AppCard from "./AppCard";
import RightPanel from "./RightPanel";
import ProfileModal from "./ProfileModal";
import Ramais from "./Ramais";

const archivo = "var(--font-archivo)";
const hanken = "var(--font-hanken)";

const FAV_GRID: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "var(--gap)",
};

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

export default function Hub({ user }: { user: UserProfile }) {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<View>("inicio");
  const [favs, setFavs] = useState<string[]>(DEFAULT_FAVS);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [favModalOpen, setFavModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Data atual: só no cliente, para evitar mismatch de hidratação.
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

  const selectView = (v: View) => {
    setView(v);
    setQuery("");
    setMenuOpen(false);
  };

  const greeting = now ? `${greetingFor(now.getHours())}, ${firstName(user.name)}` : "";
  const today = now ? todayLabel(now) : "";

  const favApps = APPS.filter((a) => favs.includes(a.id));
  const visibleFavs = favApps.slice(0, 4);
  const hasMoreFavs = favApps.length > 4;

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
        user={user}
        view={view}
        onSelectView={selectView}
        onClose={() => setMenuOpen(false)}
        onOpenProfile={() => setProfileOpen(true)}
      />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Header
          query={query}
          onSearch={setQuery}
          onOpenMenu={() => setMenuOpen(true)}
          rightSpacer={view === "inicio"}
          showBack={view !== "inicio"}
          onBack={() => selectView("inicio")}
        />

        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          <main style={{ flex: 1, overflowY: "auto", padding: "26px 24px 64px" }}>
            {view === "inicio" ? (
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

              {/* Comunicados */}
              <h3 style={{ ...sectionTitle, marginBottom: 14 }}>Comunicados</h3>

              {/* Banner de comunicado */}
              <div
                className="ex-banner"
                style={{
                  background: "#fff",
                  border: "1px solid #EAE7E2",
                  borderLeft: "4px solid var(--accent)",
                  borderRadius: 14,
                  padding: "22px 26px",
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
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
                  className="ex-banner-btn"
                  style={{
                    flexShrink: 0,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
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

              {/* Informações Úteis */}
              <section style={{ marginTop: 34 }}>
                <h3 style={{ ...sectionTitle, marginBottom: 14 }}>Informações Úteis</h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
                    gap: 12,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => selectView("ramais")}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 13,
                      background: "#fff",
                      border: "1px solid #EAE7E2",
                      borderRadius: 14,
                      padding: "13px 15px",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "border-color .18s, box-shadow .18s, transform .18s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#D6D1C9";
                      e.currentTarget.style.boxShadow = "0 10px 26px -16px rgba(38,37,36,.22)";
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#EAE7E2";
                      e.currentTarget.style.boxShadow = "none";
                      e.currentTarget.style.transform = "none";
                    }}
                  >
                    <span
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 11,
                        background: "#F4F2EE",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#3C3A37",
                        flexShrink: 0,
                      }}
                    >
                      <Phone size={20} strokeWidth={1.7} />
                    </span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span
                        style={{
                          display: "block",
                          fontFamily: archivo,
                          fontWeight: 600,
                          fontSize: 14.5,
                          color: "#262524",
                          marginBottom: 2,
                        }}
                      >
                        Ramais
                      </span>
                      <span
                        style={{
                          display: "block",
                          fontFamily: hanken,
                          fontWeight: 400,
                          fontSize: 12.5,
                          color: "#7C776F",
                        }}
                      >
                        Lista de contatos e ramais internos.
                      </span>
                    </span>
                    <ArrowRight size={16} strokeWidth={1.7} color="#9A958D" style={{ flexShrink: 0 }} />
                  </button>

                  <button
                    type="button"
                    onClick={() => openApp("Agendas")}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 13,
                      background: "#fff",
                      border: "1px solid #EAE7E2",
                      borderRadius: 14,
                      padding: "13px 15px",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "border-color .18s, box-shadow .18s, transform .18s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#D6D1C9";
                      e.currentTarget.style.boxShadow = "0 10px 26px -16px rgba(38,37,36,.22)";
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#EAE7E2";
                      e.currentTarget.style.boxShadow = "none";
                      e.currentTarget.style.transform = "none";
                    }}
                  >
                    <span
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 11,
                        background: "#F4F2EE",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#3C3A37",
                        flexShrink: 0,
                      }}
                    >
                      <Calendar size={20} strokeWidth={1.7} />
                    </span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span
                        style={{
                          display: "block",
                          fontFamily: archivo,
                          fontWeight: 600,
                          fontSize: 14.5,
                          color: "#262524",
                          marginBottom: 2,
                        }}
                      >
                        Agendas
                      </span>
                      <span
                        style={{
                          display: "block",
                          fontFamily: hanken,
                          fontWeight: 400,
                          fontSize: 12.5,
                          color: "#7C776F",
                        }}
                      >
                        Reserve salas e veja seus compromissos.
                      </span>
                    </span>
                    <ArrowRight size={16} strokeWidth={1.7} color="#9A958D" style={{ flexShrink: 0 }} />
                  </button>
                </div>
              </section>

              {/* Meus Favoritos */}
              <section style={{ marginTop: 34 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 14,
                  }}
                >
                  <h3 style={{ ...sectionTitle, whiteSpace: "nowrap" }}>Meus Favoritos</h3>
                  {hasMoreFavs && (
                    <button
                      type="button"
                      onClick={() => setFavModalOpen(true)}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 3,
                        border: "none",
                        background: "transparent",
                        cursor: "pointer",
                        fontFamily: hanken,
                        fontWeight: 600,
                        fontSize: 12.5,
                        color: "var(--accent)",
                        padding: "2px 4px",
                        borderRadius: 7,
                        transition: "background .15s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(174,58,35,.08)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      Ver mais
                      <ChevronRight size={15} strokeWidth={2} />
                    </button>
                  )}
                </div>

                {favApps.length === 0 ? (
                  <div
                    style={{
                      fontFamily: hanken,
                      fontWeight: 400,
                      fontSize: 13.5,
                      color: "#9A958D",
                      padding: "8px 2px",
                    }}
                  >
                    Não possui nenhum app favorito.
                  </div>
                ) : (
                  <div style={FAV_GRID}>
                    {visibleFavs.map((app) => (
                      <AppCard
                        key={app.id}
                        app={app}
                        isFav={favs.includes(app.id)}
                        onOpen={() => openApp(app.name)}
                        onToggleFav={() => toggleFav(app.id)}
                      />
                    ))}
                  </div>
                )}
              </section>
            </div>
            ) : (
            <div style={{ maxWidth: 1180, margin: "0 auto" }}>
              <Ramais query={query} />
            </div>
            )}
          </main>
          {view === "inicio" && <RightPanel today={now} />}
        </div>{/* fim flex row */}
      </div>

      {/* Modal de Perfil */}
      {profileOpen && <ProfileModal user={user} onClose={() => setProfileOpen(false)} />}

      {/* Pop-up: todos os favoritos */}
      {favModalOpen && (
        <>
          <div
            onClick={() => setFavModalOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(22,20,18,.5)",
              zIndex: 100,
              animation: "exFadeIn .2s ease",
            }}
          />
          <div
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 620,
              maxWidth: "calc(100vw - 32px)",
              maxHeight: "calc(100vh - 64px)",
              background: "#fff",
              borderRadius: 20,
              boxShadow: "0 24px 60px -12px rgba(0,0,0,.30)",
              zIndex: 101,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              animation: "exModalIn .22s ease",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 24px",
                borderBottom: "1px solid #EAE7E2",
              }}
            >
              <div
                style={{
                  fontFamily: archivo,
                  fontWeight: 700,
                  fontSize: 17,
                  color: "#262524",
                }}
              >
                Meus Favoritos
              </div>
              <button
                type="button"
                onClick={() => setFavModalOpen(false)}
                style={{
                  width: 34,
                  height: 34,
                  border: "none",
                  background: "#F4F2EE",
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "#6E6B67",
                  transition: "background .15s, color .15s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#EAE7E2";
                  e.currentTarget.style.color = "#262524";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#F4F2EE";
                  e.currentTarget.style.color = "#6E6B67";
                }}
              >
                <X size={17} strokeWidth={2} />
              </button>
            </div>
            <div style={{ padding: 24, overflowY: "auto" }}>
              <div style={FAV_GRID}>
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
          </div>
        </>
      )}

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
            zIndex: 110,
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
