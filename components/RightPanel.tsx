"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";

const archivo = "var(--font-archivo)";
const hanken = "var(--font-hanken)";

const WEEK_DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const PT_MONTHS = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

// Dados mock — substituir pela integração com o app de recepção
const MEETINGS = [
  { id: 1, time: "09:00", endTime: "10:00", title: "Planejamento de Sprint", room: "Sala 01", today: true },
  { id: 2, time: "14:30", endTime: "15:30", title: "Alinhamento de Obras", room: "Sala 03", today: true },
  { id: 3, time: "10:00", endTime: "11:00", title: "Revisão de Contratos", room: "Sala 02", today: false },
];

function buildCalendarGrid(year: number, month: number) {
  const firstWeekDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [];

  for (let i = 0; i < firstWeekDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  // Preenche até completar a última linha
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export default function RightPanel({ today }: { today: Date | null }) {
  const now = today ?? new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());

  const todayDay = now.getDate();
  const todayMonth = now.getMonth();
  const todayYear = now.getFullYear();

  const cells = buildCalendarGrid(viewYear, viewMonth);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const isToday = (d: number) =>
    d === todayDay && viewMonth === todayMonth && viewYear === todayYear;

  const todayMeetings = MEETINGS.filter(m => m.today);
  const upcomingMeetings = MEETINGS.filter(m => !m.today);

  return (
    <aside
      className="ex-rightpanel"
      style={{
        width: 268,
        flexShrink: 0,
        overflowY: "auto",
        padding: "20px 16px 40px",
        background: "transparent",
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      {/* Mini Calendário (card flutuante) */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #EAE7E2",
          borderRadius: 16,
          boxShadow: "0 12px 30px -18px rgba(38,37,36,.18)",
          padding: "16px 16px 14px",
        }}
      >
        {/* Cabeçalho do mês */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <button
            onClick={prevMonth}
            style={{
              width: 28, height: 28, border: "none", background: "transparent",
              borderRadius: 8, cursor: "pointer", color: "#9A958D",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background .15s",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "#EAE7E2")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            <ChevronLeft size={15} strokeWidth={2} />
          </button>

          <div
            style={{
              fontFamily: archivo,
              fontWeight: 600,
              fontSize: 13,
              color: "#262524",
            }}
          >
            {PT_MONTHS[viewMonth]} {viewYear}
          </div>

          <button
            onClick={nextMonth}
            style={{
              width: 28, height: 28, border: "none", background: "transparent",
              borderRadius: 8, cursor: "pointer", color: "#9A958D",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background .15s",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "#EAE7E2")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            <ChevronRight size={15} strokeWidth={2} />
          </button>
        </div>

        {/* Dias da semana */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            marginBottom: 4,
          }}
        >
          {WEEK_DAYS.map(d => (
            <div
              key={d}
              style={{
                textAlign: "center",
                fontFamily: archivo,
                fontWeight: 600,
                fontSize: 10,
                letterSpacing: ".04em",
                color: "#B6B0A7",
                paddingBottom: 4,
              }}
            >
              {d}
            </div>
          ))}
        </div>

        {/* Grid de dias */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "2px 0" }}>
          {cells.map((day, i) => (
            <div
              key={i}
              style={{
                height: 26,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: hanken,
                fontWeight: day && isToday(day) ? 700 : 400,
                fontSize: 11.5,
                borderRadius: "50%",
                color: day
                  ? isToday(day) ? "#fff" : "#3C3A37"
                  : "transparent",
                background: day && isToday(day) ? "var(--accent)" : "transparent",
                cursor: day ? "pointer" : "default",
                transition: "background .12s",
              }}
              onMouseEnter={e => {
                if (day && !isToday(day))
                  e.currentTarget.style.background = "#F0EDE8";
              }}
              onMouseLeave={e => {
                if (day && !isToday(day))
                  e.currentTarget.style.background = "transparent";
              }}
            >
              {day ?? ""}
            </div>
          ))}
        </div>
      </div>

      {/* Minhas Reuniões (card flutuante) */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #EAE7E2",
          borderRadius: 16,
          boxShadow: "0 12px 30px -18px rgba(38,37,36,.18)",
          padding: "16px 16px 18px",
        }}
      >
        <div
          style={{
            fontFamily: archivo,
            fontWeight: 600,
            fontSize: 11,
            letterSpacing: ".1em",
            textTransform: "uppercase",
            color: "#8A857E",
            marginBottom: 14,
          }}
        >
          Minhas Reuniões
        </div>

        {/* Hoje */}
        {todayMeetings.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div
              style={{
                fontFamily: archivo,
                fontWeight: 600,
                fontSize: 11,
                color: "var(--accent)",
                marginBottom: 8,
                letterSpacing: ".04em",
              }}
            >
              Hoje
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {todayMeetings.map(m => (
                <MeetingCard key={m.id} meeting={m} />
              ))}
            </div>
          </div>
        )}

        {/* Próximas */}
        {upcomingMeetings.length > 0 && (
          <div>
            <div
              style={{
                fontFamily: archivo,
                fontWeight: 600,
                fontSize: 11,
                color: "#9A958D",
                marginBottom: 8,
                letterSpacing: ".04em",
              }}
            >
              Amanhã
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {upcomingMeetings.map(m => (
                <MeetingCard key={m.id} meeting={m} />
              ))}
            </div>
          </div>
        )}

        {MEETINGS.length === 0 && (
          <div
            style={{
              fontFamily: hanken,
              fontSize: 13,
              color: "#B6B0A7",
              textAlign: "center",
              paddingTop: 12,
            }}
          >
            Nenhuma reunião agendada.
          </div>
        )}
      </div>
    </aside>
  );
}

function MeetingCard({ meeting }: { meeting: typeof MEETINGS[number] }) {
  return (
    <div
      style={{
        background: "#FAF9F7",
        border: "1px solid #EEEBE6",
        borderRadius: 10,
        padding: "8px 11px",
        cursor: "pointer",
        transition: "border-color .15s, box-shadow .15s, background .15s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = "#fff";
        e.currentTarget.style.borderColor = "#D6D1C9";
        e.currentTarget.style.boxShadow = "0 4px 12px -6px rgba(38,37,36,.14)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = "#FAF9F7";
        e.currentTarget.style.borderColor = "#EEEBE6";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-archivo)",
          fontWeight: 600,
          fontSize: 12.5,
          color: "#262524",
          marginBottom: 5,
          lineHeight: 1.25,
        }}
      >
        {meeting.title}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "2px 12px",
          fontFamily: "var(--font-hanken)",
          fontSize: 11.5,
          color: "#7C776F",
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
          <Clock size={11} strokeWidth={1.7} color="#9A958D" />
          {meeting.time} – {meeting.endTime}
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
          <MapPin size={11} strokeWidth={1.7} color="#9A958D" />
          {meeting.room}
        </span>
      </div>
    </div>
  );
}
