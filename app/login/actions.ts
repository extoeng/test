"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyCredentials } from "@/lib/auth";
import { signSession, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/session";

export interface LoginState {
  error: string | null;
}

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Informe e-mail e senha." };
  }

  const user = verifyCredentials(email, password);

  if (!user) {
    // Pequeno atraso para mitigar tentativas de força-bruta.
    await new Promise((r) => setTimeout(r, 400));
    return { error: "E-mail ou senha incorretos." };
  }

  const token = await signSession({
    sub: user.email,
    exp: Date.now() + SESSION_MAX_AGE * 1000,
  });

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  // Navegação de topo: o cookie é aplicado na resposta e a sessão já vale no hub.
  redirect("/");
}
