"use client";

import { useEffect, useRef, useState } from "react";
import { X, Building2, Mail, Phone, Smartphone, KeyRound, Eye, EyeOff, CheckCircle2 } from "lucide-react";

const archivo = "var(--font-archivo)";
const hanken = "var(--font-hanken)";

interface ProfileModalProps {
  onClose: () => void;
}

const PROFILE = {
  department: "Obras & Operações",
  email: "mariana.alves@exto.com.br",
  ramal: "(11) 3724-2042",
  celular: "(11) 98765-4321",
};

type View = "profile" | "changePassword";

/* ─── Campo somente leitura ─── */
function InfoField({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 0", borderBottom: "1px solid #F0EDE8" }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: "#F4F2EE", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "#6E6B67" }}>
        <Icon size={16} strokeWidth={1.7} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: hanken, fontWeight: 400, fontSize: 11.5, color: "#9A958D", marginBottom: 2 }}>{label}</div>
        <div style={{ fontFamily: hanken, fontWeight: 500, fontSize: 13.5, color: "#262524", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{value}</div>
      </div>
    </div>
  );
}

/* ─── Campo de senha ─── */
function PasswordField({ label, value, onChange, error }: { label: string; value: string; onChange: (v: string) => void; error?: string }) {
  const [show, setShow] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontFamily: hanken, fontWeight: 400, fontSize: 12, color: "#9A958D", marginBottom: 6 }}>{label}</div>
      <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            height: 43,
            border: `1px solid ${error ? "#AE3A23" : focused ? "var(--accent)" : "#E2DFD9"}`,
            borderRadius: 11,
            padding: "0 42px 0 14px",
            fontFamily: hanken,
            fontSize: 14,
            color: "#262524",
            outline: "none",
            background: "#fff",
            boxShadow: focused && !error ? "0 0 0 3px rgba(174,58,35,.10)" : "none",
            transition: "border-color .15s, box-shadow .15s",
          }}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          style={{ position: "absolute", right: 12, border: "none", background: "transparent", cursor: "pointer", color: "#9A958D", display: "flex", padding: 0 }}
        >
          {show ? <EyeOff size={17} strokeWidth={1.7} /> : <Eye size={17} strokeWidth={1.7} />}
        </button>
      </div>
      {error && (
        <div style={{ fontFamily: hanken, fontSize: 12, color: "var(--accent)", marginTop: 5 }}>{error}</div>
      )}
    </div>
  );
}

export default function ProfileModal({ onClose }: ProfileModalProps) {
  const [view, setView] = useState<View>("profile");
  const [pw1, setPw1] = useState("");
  const [pw2, setPw2] = useState("");
  const [errors, setErrors] = useState<{ pw1?: string; pw2?: string }>({});
  const [success, setSuccess] = useState(false);
  const successTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (successTimer.current) clearTimeout(successTimer.current); }, []);

  const handleSavePassword = () => {
    const e: typeof errors = {};
    if (!pw1) e.pw1 = "Digite a nova senha.";
    else if (pw1.length < 6) e.pw1 = "Mínimo de 6 caracteres.";
    if (!pw2) e.pw2 = "Confirme a nova senha.";
    else if (pw1 && pw2 !== pw1) e.pw2 = "As senhas não coincidem.";
    if (Object.keys(e).length) { setErrors(e); return; }

    // Sucesso
    setPw1(""); setPw2(""); setErrors({});
    setView("profile");
    setSuccess(true);
    successTimer.current = setTimeout(() => setSuccess(false), 4000);
  };

  const handleCancel = () => {
    setPw1(""); setPw2(""); setErrors({});
    setView("profile");
  };

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(22,20,18,.5)", zIndex: 100, animation: "exFadeIn .2s ease" }} />

      {/* Modal */}
      <div style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 440, maxWidth: "calc(100vw - 32px)", background: "#fff", borderRadius: 20, boxShadow: "0 24px 60px -12px rgba(0,0,0,.30)", zIndex: 101, overflow: "hidden", animation: "exModalIn .22s ease" }}>

        {/* Header escuro */}
        <div style={{ background: "#17161A", padding: "32px 28px 28px", position: "relative", display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#3A3835", border: "3px solid rgba(255,255,255,.12)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: archivo, fontWeight: 700, fontSize: 24, flexShrink: 0 }}>MA</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: archivo, fontWeight: 700, fontSize: 20, color: "#fff", lineHeight: 1.2, marginBottom: 4 }}>Mariana Alves</div>
            <div style={{ fontFamily: hanken, fontWeight: 400, fontSize: 13.5, color: "rgba(255,255,255,.55)" }}>Coordenadora de Obras</div>
            <div style={{ marginTop: 10, display: "inline-flex", alignItems: "center", gap: 5, background: "rgba(47,125,91,.18)", color: "#4EC994", padding: "4px 10px", borderRadius: 20, fontFamily: hanken, fontWeight: 600, fontSize: 11 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4EC994", display: "inline-block" }} />
              Ativo
            </div>
          </div>
          <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, width: 34, height: 34, border: "none", background: "rgba(255,255,255,.08)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "rgba(255,255,255,.6)", transition: "background .15s, color .15s" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.16)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,.08)"; e.currentTarget.style.color = "rgba(255,255,255,.6)"; }}>
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        {/* Corpo — alterna entre as duas views */}
        {view === "profile" ? (
          <div style={{ padding: "6px 28px 24px", animation: "exFloat .2s ease" }}>

            {/* Mensagem de sucesso */}
            {success && (
              <div style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(47,125,91,.10)", border: "1px solid rgba(47,125,91,.20)", borderRadius: 12, padding: "11px 14px", marginBottom: 4, marginTop: 8, animation: "exFloat .25s ease" }}>
                <CheckCircle2 size={18} strokeWidth={1.7} color="#2F7D5B" />
                <span style={{ fontFamily: hanken, fontWeight: 500, fontSize: 13.5, color: "#2F7D5B" }}>Senha alterada com sucesso!</span>
              </div>
            )}

            <InfoField icon={Building2}  label="Departamento" value={PROFILE.department} />
            <InfoField icon={Mail}       label="E-mail"        value={PROFILE.email} />
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ flex: 1, minWidth: 0 }}><InfoField icon={Phone}      label="Ramal"  value={PROFILE.ramal} /></div>
              <div style={{ flex: 1, minWidth: 0 }}><InfoField icon={Smartphone} label="Celular" value={PROFILE.celular} /></div>
            </div>

            {/* Botão Alterar Senha */}
            <div onClick={() => setView("changePassword")} style={{ margin: "10px 0 0", padding: "14px 16px", background: "#F8F7F5", borderRadius: 12, border: "1px solid #EAE7E2", display: "flex", alignItems: "center", gap: 14, cursor: "pointer", transition: "border-color .15s, background .15s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#D6D1C9"; e.currentTarget.style.background = "#F0EDE8"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#EAE7E2"; e.currentTarget.style.background = "#F8F7F5"; }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(174,58,35,.10)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "var(--accent)" }}>
                <KeyRound size={16} strokeWidth={1.7} />
              </div>
              <div>
                <div style={{ fontFamily: archivo, fontWeight: 600, fontSize: 13.5, color: "#262524", marginBottom: 2 }}>Alterar Senha</div>
                <div style={{ fontFamily: hanken, fontWeight: 400, fontSize: 12, color: "#9A958D" }}>Atualizar a senha de acesso ao portal</div>
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <button onClick={onClose} style={{ width: "100%", height: 42, border: "1px solid #E2DFD9", background: "transparent", borderRadius: 11, fontFamily: hanken, fontWeight: 600, fontSize: 13.5, color: "#6E6B67", cursor: "pointer", transition: "background .15s, border-color .15s" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#F4F2EE"; e.currentTarget.style.borderColor = "#D6D1C9"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "#E2DFD9"; }}>
                Fechar
              </button>
            </div>
          </div>
        ) : (
          <div style={{ padding: "24px 28px 28px", animation: "exFloat .2s ease" }}>
            <div style={{ fontFamily: archivo, fontWeight: 700, fontSize: 17, color: "#262524", marginBottom: 20 }}>
              Insira a nova senha
            </div>

            <PasswordField label="Nova senha" value={pw1} onChange={setPw1} error={errors.pw1} />
            <PasswordField label="Confirmar nova senha" value={pw2} onChange={setPw2} error={errors.pw2} />

            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <button onClick={handleCancel} style={{ flex: 1, height: 42, border: "1px solid #E2DFD9", background: "transparent", borderRadius: 11, fontFamily: hanken, fontWeight: 600, fontSize: 13.5, color: "#6E6B67", cursor: "pointer", transition: "background .15s, border-color .15s" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#F4F2EE"; e.currentTarget.style.borderColor = "#D6D1C9"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "#E2DFD9"; }}>
                Cancelar
              </button>
              <button onClick={handleSavePassword} style={{ flex: 1, height: 42, border: "none", background: "var(--accent)", borderRadius: 11, fontFamily: hanken, fontWeight: 600, fontSize: 13.5, color: "#fff", cursor: "pointer", transition: "filter .15s" }}
                onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(.9)")}
                onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}>
                Salvar Senha
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
