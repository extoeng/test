import { NextResponse, type NextRequest } from "next/server";
import { verifySession, SESSION_COOKIE } from "@/lib/session";

export async function proxy(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySession(token);
  const isLoginPage = req.nextUrl.pathname === "/login";

  // Sem sessão válida → manda para o login (exceto se já estiver nele).
  if (!session && !isLoginPage) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  // Já autenticado tentando abrir o login → manda para o hub.
  if (session && isLoginPage) {
    const url = req.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  // Protege tudo, exceto APIs de auth, assets do Next e arquivos estáticos públicos.
  matcher: [
    "/((?!api/auth|_next/static|_next/image|favicon.ico|exto-logo-transparent.png|images).*)",
  ],
};
