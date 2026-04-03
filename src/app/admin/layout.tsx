import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminShell from "./AdminShell";

const SESSION_TOKEN = "elitetrafika_admin_session_2026";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");

  if (session?.value !== SESSION_TOKEN) {
    redirect("/login");
  }

  return <AdminShell>{children}</AdminShell>;
}
