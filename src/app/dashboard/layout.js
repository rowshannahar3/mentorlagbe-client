import DashboardShell from "@/components/dashboard/DashboardShell";

export const metadata = { title: "Dashboard" };

export default function Layout({ children }) {
  return <DashboardShell>{children}</DashboardShell>;
}
