import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/lib/auth";

export default async function RootPage() {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get(SESSION_COOKIE)?.value === "true";
  redirect(isAuthenticated ? "/dashboard" : "/login");
}
