import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE_NAME = "atlas_demo_session";

export async function requireDemoSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get(COOKIE_NAME)?.value;
  if (!session) redirect("/account/login");
  return session;
}

export async function setDemoSession() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "demo", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function clearDemoSession() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
}
