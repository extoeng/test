"use client";

import { useActionState, useEffect, useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight, LoaderCircle } from "lucide-react";
import { loginAction, type LoginState } from "./actions";

const archivo = "var(--font-archivo)";
const hanken = "var(--font-hanken)";

export default function LoginPage() {
  const [showPw, setShowPw] = useState(false);
  const [emailFocus, setEmailFocus] = useState(false);
  const [pwFocus, setPwFocus] = useState(false);

  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    loginAction,
    { error: null },
  );
  const error = state.error;

  // Trava o scroll do body enquanto a tela de login está aberta.
  useEffect(() => {
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  const fieldStyle = (focused: boolean): React.CSSProperties => ({
    width: "100%",
    height: 46,
    border: `1px solid ${focused ? "var(--accent)" : "#E2DFD9"}`,
    borderRadius: 12,
    padding: "0 14px 0 44px",
    fontFamily: hanken,
    fontWeight: 400,
    fontSize: 14,
    color: "#262524",
    outline: "none",
    background: "#fff",
    boxShadow: focused ? "0 0 0 3px rgba(174,58,35,.12)" : "none",
    transition: "border-color .15s, box-shadow .15s",
  });

  return (
    <div
      style={{
        height: "100dvh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#F4F3F1",
        padding: 20,
        fontFamily: hanken,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 408,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Card */}
        <div
          style={{
            width: "100%",
            background: "#fff",
            border: "1px solid #EAE7E2",
            borderRadius: 20,
            boxShadow: "0 24px 60px -24px rgba(38,37,36,.30)",
            padding: "32px 30px",
          }}
        >
          {/* Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 22px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/exto-logo-transparent.png"
              alt="exto"
              style={{ height: 120, width: "auto", maxWidth: "100%" }}
            />
          </div>

          <form action={formAction} noValidate>
            {/* E-mail */}
            <label
              style={{
                display: "block",
                fontFamily: hanken,
                fontWeight: 500,
                fontSize: 12.5,
                color: "#6E6B67",
                marginBottom: 7,
              }}
            >
              E-mail
            </label>
            <div style={{ position: "relative", display: "flex", alignItems: "center", marginBottom: 16 }}>
              <span style={{ position: "absolute", left: 15, color: "#A8A29A", display: "inline-flex", pointerEvents: "none" }}>
                <Mail size={17} strokeWidth={1.7} />
              </span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                onFocus={() => setEmailFocus(true)}
                onBlur={() => setEmailFocus(false)}
                placeholder="Seu e-mail"
                style={fieldStyle(emailFocus)}
              />
            </div>

            {/* Senha */}
            <label
              style={{
                display: "block",
                fontFamily: hanken,
                fontWeight: 500,
                fontSize: 12.5,
                color: "#6E6B67",
                marginBottom: 7,
              }}
            >
              Senha
            </label>
            <div style={{ position: "relative", display: "flex", alignItems: "center", marginBottom: error ? 12 : 22 }}>
              <span style={{ position: "absolute", left: 15, color: "#A8A29A", display: "inline-flex", pointerEvents: "none" }}>
                <Lock size={17} strokeWidth={1.7} />
              </span>
              <input
                name="password"
                type={showPw ? "text" : "password"}
                autoComplete="current-password"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                onFocus={() => setPwFocus(true)}
                onBlur={() => setPwFocus(false)}
                placeholder="Sua senha"
                style={{ ...fieldStyle(pwFocus), padding: "0 44px 0 44px" }}
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                aria-label={showPw ? "Ocultar senha" : "Mostrar senha"}
                style={{
                  position: "absolute",
                  right: 12,
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: "#9A958D",
                  display: "flex",
                  padding: 0,
                }}
              >
                {showPw ? <EyeOff size={18} strokeWidth={1.7} /> : <Eye size={18} strokeWidth={1.7} />}
              </button>
            </div>

            {/* Erro */}
            {error && (
              <div
                style={{
                  fontFamily: hanken,
                  fontWeight: 500,
                  fontSize: 13,
                  color: "var(--accent)",
                  background: "rgba(174,58,35,.08)",
                  border: "1px solid rgba(174,58,35,.18)",
                  borderRadius: 10,
                  padding: "10px 13px",
                  marginBottom: 18,
                }}
              >
                {error}
              </div>
            )}

            {/* Botão */}
            <button
              type="submit"
              disabled={pending}
              style={{
                width: "100%",
                height: 46,
                border: "none",
                borderRadius: 12,
                background: "var(--accent)",
                color: "#fff",
                fontFamily: hanken,
                fontWeight: 600,
                fontSize: 14.5,
                cursor: pending ? "default" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 9,
                opacity: pending ? 0.85 : 1,
                transition: "filter .15s, opacity .15s",
              }}
              onMouseEnter={(e) => {
                if (!pending) e.currentTarget.style.filter = "brightness(.93)";
              }}
              onMouseLeave={(e) => (e.currentTarget.style.filter = "none")}
            >
              {pending ? (
                <>
                  <LoaderCircle size={18} strokeWidth={2} style={{ animation: "exSpin .8s linear infinite" }} />
                  Entrando…
                </>
              ) : (
                <>
                  Entrar
                  <ArrowRight size={18} strokeWidth={1.9} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
