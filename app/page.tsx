import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifySession, SESSION_COOKIE } from "@/lib/session";
import { getUserProfile } from "@/lib/user";
import Hub from "@/components/Hub";

export default async function Page() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = await verifySession(token);
  if (!session) redirect("/login");

  const user = getUserProfile(session.sub);
  return <Hub user={user} />;
}
