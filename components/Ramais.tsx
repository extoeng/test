"use client";

import { useMemo, useState } from "react";
import { Users, Phone, Mail, X, Smartphone } from "lucide-react";
import {
  RAMAIS,
  RAMAL_DEPARTMENTS,
  initials,
  type Ramal,
} from "@/lib/ramais";

const archivo = "var(--font-archivo)";
const hanken = "var(--font-hanken)";

interface ColCard {
  key: string;
  color: string;
  items: Ramal[];
}

export default function Ramais({ query }: { query: string }) {
  const [selected, setSelected] = useState<Ramal | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RAMAIS.filter(
      (r) =>
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.extension.includes(q) ||
        r.department.toLowerCase().includes(q),
    );
  }, [query]);

  const columns = useMemo<[ColCard[], ColCard[], ColCard[]]>(() => {
    const byDept = new Map<string, Ramal[]>();
    filtered.forEach((r) => {
      if (!byDept.has(r.department)) byDept.set(r.department, []);
      byDept.get(r.department)!.push(r);
    });
    const cols: [ColCard[], ColCard[], ColCard[]] = [[], [], []];
    const seen = new Set<string>();
    const sorted = [...RAMAL_DEPARTMENTS].sort((a, b) =>
      a.column !== b.column ? a.column - b.column : a.order - b.order,
    );
    for (const d of sorted) {
      const items = byDept.get(d.name);
      if (items?.length) {
        cols[Math.min(2, Math.max(0, d.column))].push({ key: d.name, color: d.color, items });
        seen.add(d.name);
      }
    }
    for (const [name, items] of byDept) {
      if (!seen.has(name)) cols[0].push({ key: name, color: "#EDEAE5", items });
    }
    return cols;
  }, [filtered]);

  return (
    <>
      {/* Cabeçalho da página */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontFamily: archivo,
            fontWeight: 700,
            fontSize: 28,
            lineHeight: 1.15,
            color: "#262524",
          }}
        >
          Ramais
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            marginTop: 6,
            fontFamily: hanken,
            fontWeight: 400,
            fontSize: 13.5,
            color: "#9A958D",
          }}
        >
          <Users size={15} strokeWidth={1.7} />
          {filtered.length} {filtered.length === 1 ? "ramal" : "ramais"}
        </div>
      </div>

      {/* Estado vazio */}
      {filtered.length === 0 ? (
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
            <Phone size={26} strokeWidth={1.7} />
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
            Nenhum ramal encontrado
          </div>
          <div style={{ fontFamily: hanken, fontWeight: 400, fontSize: 13.5 }}>
            Tente outro termo de busca.
          </div>
        </div>
      ) : (
        /* Layout de 3 colunas (masonry por departamento) */
        <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          {columns.map((colCards, colIdx) => (
            <div
              key={colIdx}
              style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12, minWidth: 0 }}
            >
              {colCards.map(({ key, color, items }) => (
                <div
                  key={key}
                  style={{
                    borderRadius: 14,
                    overflow: "hidden",
                    border: "1px solid #EAE7E2",
                    background: "#fff",
                  }}
                >
                  {/* Cabeçalho do departamento */}
                  <div
                    style={{
                      background: color,
                      padding: "9px 14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: archivo,
                        fontWeight: 600,
                        fontSize: 11,
                        letterSpacing: ".07em",
                        textTransform: "uppercase",
                        color: "#33312E",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {key}
                    </span>
                    <span
                      style={{
                        fontFamily: hanken,
                        fontWeight: 600,
                        fontSize: 10.5,
                        color: "#6E6B67",
                        flexShrink: 0,
                      }}
                    >
                      {items.length}
                    </span>
                  </div>

                  {/* Pessoas */}
                  <div>
                    {items.map((r, i) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelected(r)}
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          padding: "9px 14px",
                          background: "transparent",
                          border: "none",
                          borderTop: i > 0 ? "1px solid #F2EFEA" : "none",
                          cursor: "pointer",
                          textAlign: "left",
                          transition: "background .15s",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "#F7F5F2")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        <div
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: "50%",
                            flexShrink: 0,
                            background: "#F4F2EE",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            overflow: "hidden",
                          }}
                        >
                          {r.photoUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={r.photoUrl}
                              alt={r.name}
                              style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                          ) : (
                            <span
                              style={{
                                fontFamily: archivo,
                                fontWeight: 600,
                                fontSize: 9,
                                color: "#8A857E",
                              }}
                            >
                              {initials(r.name)}
                            </span>
                          )}
                        </div>
                        <span
                          style={{
                            flex: 1,
                            minWidth: 0,
                            fontFamily: hanken,
                            fontWeight: 500,
                            fontSize: 13.5,
                            color: "#33312E",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {r.name}
                        </span>
                        <span
                          style={{
                            fontFamily: hanken,
                            fontWeight: 700,
                            fontSize: 13.5,
                            color: "var(--accent)",
                            flexShrink: 0,
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          {r.extension}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Modal de detalhe */}
      {selected && (
        <>
          <div
            onClick={() => setSelected(null)}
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
              width: 380,
              maxWidth: "calc(100vw - 32px)",
              background: "#fff",
              borderRadius: 20,
              boxShadow: "0 24px 60px -12px rgba(0,0,0,.30)",
              zIndex: 101,
              overflow: "hidden",
              animation: "exModalIn .22s ease",
              padding: "32px 28px 28px",
              textAlign: "center",
            }}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              style={{
                position: "absolute",
                top: 16,
                right: 16,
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

            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: "50%",
                background: "#2E2C2A",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                overflow: "hidden",
                fontFamily: archivo,
                fontWeight: 700,
                fontSize: 26,
              }}
            >
              {selected.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={selected.photoUrl}
                  alt={selected.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                initials(selected.name)
              )}
            </div>

            <div
              style={{
                fontFamily: archivo,
                fontWeight: 700,
                fontSize: 19,
                color: "#262524",
                lineHeight: 1.2,
              }}
            >
              {selected.name}
            </div>
            <span
              style={{
                display: "inline-block",
                marginTop: 9,
                fontFamily: hanken,
                fontWeight: 600,
                fontSize: 11,
                color: "#6E6B67",
                background: "#F4F2EE",
                padding: "5px 12px",
                borderRadius: 20,
              }}
            >
              {selected.department}
            </span>

            <div
              style={{
                marginTop: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "10px 14px",
              }}
            >
              {/* Ramal */}
              <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
                <Phone size={20} strokeWidth={1.7} color="var(--accent)" />
                <span
                  style={{
                    fontFamily: archivo,
                    fontWeight: 700,
                    fontSize: 22,
                    color: "var(--accent)",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  (11) 3724-{selected.extension}
                </span>
              </span>

              {/* Celular */}
              {selected.celular && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
                  <Smartphone size={20} strokeWidth={1.7} color="var(--accent)" />
                  <span
                    style={{
                      fontFamily: archivo,
                      fontWeight: 700,
                      fontSize: 22,
                      color: "var(--accent)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {selected.celular}
                  </span>
                </span>
              )}
            </div>

            {selected.email && (
              <a
                href={`mailto:${selected.email}`}
                style={{
                  marginTop: 14,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: hanken,
                  fontWeight: 400,
                  fontSize: 13,
                  color: "#6E6B67",
                  textDecoration: "none",
                  maxWidth: "100%",
                }}
              >
                <Mail size={15} strokeWidth={1.7} style={{ flexShrink: 0 }} />
                <span
                  style={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {selected.email}
                </span>
              </a>
            )}

            <button
              type="button"
              onClick={() => setSelected(null)}
              style={{
                marginTop: 22,
                width: "100%",
                height: 42,
                border: "1px solid #E2DFD9",
                background: "transparent",
                borderRadius: 11,
                fontFamily: hanken,
                fontWeight: 600,
                fontSize: 13.5,
                color: "#6E6B67",
                cursor: "pointer",
                transition: "background .15s, border-color .15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#F4F2EE";
                e.currentTarget.style.borderColor = "#D6D1C9";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "#E2DFD9";
              }}
            >
              Fechar
            </button>
          </div>
        </>
      )}
    </>
  );
}
