import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import LogoutClientButton from "@/components/dashboard/LogoutButton";
import DashboardNav from "@/components/dashboard/DashboardNav";

export const metadata = { title: "Dashboard — KnotsByHand" };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const auth = cookieStore.get("dashboard_auth")?.value;

  if (auth !== process.env.DASHBOARD_SECRET) {
    redirect("/dashboard-login");
  }

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="bg-white border-b border-[var(--border)] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🧶</span>
          <div>
            <h1 className="font-bold text-[var(--foreground)] leading-none">KnotsByHand</h1>
            <p className="text-xs text-gray-400">Owner Dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a href="/" className="text-sm text-gray-500 hover:text-[var(--primary)]">← View Site</a>
          <LogoutClientButton />
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <DashboardNav />
      </div>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">{children}</main>
    </div>
  );
}
