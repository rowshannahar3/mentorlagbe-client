"use client";
import { Bookmark, ClipboardList, Crown, FilePlus2, GraduationCap, Home, Inbox, LayoutDashboard, LogOut, Menu, PanelLeft, Receipt, ShieldCheck, UserCog, Users, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { api, clearToken } from "@/lib/api";
import { authClient, useSession } from "@/lib/auth-client";
import { useApi } from "@/lib/hooks";
import Logo from "../Logo";
import ThemeToggle from "../ThemeToggle";
import { Avatar, PageSpinner, PlanBadge, RoleBadge } from "../ui";

const MeContext = createContext(null);
export const useMe = () => useContext(MeContext);

const NAV = {
  student: [
    { href: "/dashboard/student", label: "Overview", Icon: LayoutDashboard },
    { href: "/dashboard/student/my-applications", label: "My Applications", Icon: ClipboardList },
    { href: "/dashboard/student/saved", label: "Saved Tuitions", Icon: Bookmark },
    { href: "/dashboard/profile", label: "Profile", Icon: UserCog },
    { href: "/pricing", label: "Upgrade", Icon: Crown },
  ],
  tutor: [
    { href: "/dashboard/tutor", label: "Overview", Icon: LayoutDashboard },
    { href: "/dashboard/tutor/post-tuition", label: "Post Tuition", Icon: FilePlus2 },
    { href: "/dashboard/tutor/my-tuitions", label: "My Tuitions", Icon: GraduationCap },
    { href: "/dashboard/tutor/applicants", label: "Applicants", Icon: Inbox },
    { href: "/dashboard/profile", label: "Profile", Icon: UserCog },
    { href: "/pricing", label: "Upgrade", Icon: Crown },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", Icon: LayoutDashboard },
    { href: "/dashboard/admin/users", label: "Users", Icon: Users },
    { href: "/dashboard/admin/tuitions", label: "Tuitions", Icon: ShieldCheck },
    { href: "/dashboard/admin/transactions", label: "Transactions", Icon: Receipt },
    { href: "/dashboard/profile", label: "Profile", Icon: UserCog },
  ],
};

export default function DashboardShell({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);

  // Wait for the session to finish loading before deciding anything, so a page reload never bounces to sign-in.
  const { data: me, loading, error, reload, setData } = useApi(() => (session ? api("/users/me", { auth: true }) : Promise.resolve(null)), [session?.user?.email]);

  useEffect(() => { if (!isPending && !session) router.replace(`/sign-in?next=${encodeURIComponent(pathname)}`); }, [isPending, session, pathname, router]);
  useEffect(() => setDrawer(false), [pathname]);

  const role = me?.role;
  useEffect(() => {
    if (!role) return;
    const seg = pathname.split("/")[2];
    if (pathname === "/dashboard" || (["student", "tutor", "admin"].includes(seg) && seg !== role)) router.replace(`/dashboard/${role}`);
  }, [role, pathname, router]);

  if (isPending || !session || loading || !me) {
    if (error) return (
      <div className="grid min-h-screen place-items-center px-6 text-center"><div><h1 className="h-section">We could not load your dashboard</h1><p className="mt-2 text-muted">{error}</p><button onClick={reload} className="btn btn-primary mt-6">Try again</button></div></div>
    );
    return <div className="min-h-screen bg-base-200"><PageSpinner label="Loading your dashboard" /></div>;
  }

  const items = NAV[me.role] || NAV.student;
  const current = [...items].reverse().find((i) => pathname === i.href || (i.href !== `/dashboard/${me.role}` && pathname.startsWith(i.href)));
  const title = pathname === `/dashboard/${me.role}` ? "Overview" : current?.label || "Dashboard";

  async function logout() {
    await authClient.signOut();
    clearToken();
    toast.success("You have been signed out.");
    router.push("/");
    router.refresh();
  }

  const sidebar = (narrow) => (
    <div className="flex h-full flex-col bg-midnight text-white">
      <div className={`flex h-[72px] items-center border-b border-white/10 ${narrow ? "justify-center" : "px-5"}`}><Logo onDark collapsed={narrow} href="/" /></div>
      <div className={`border-b border-white/10 p-4 ${narrow ? "flex justify-center" : ""}`}>
        <div className={`flex items-center gap-3 ${narrow ? "" : "rounded-2xl bg-white/5 p-3"}`}>
          <Avatar name={me.name} src={me.image} size={narrow ? 36 : 44} />
          {!narrow && (<div className="min-w-0"><p className="truncate text-sm font-semibold">{me.name}</p><div className="mt-1 flex gap-1.5"><RoleBadge role={me.role} /><PlanBadge plan={me.plan} /></div></div>)}
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Dashboard">
        {items.map(({ href, label, Icon }) => {
          const on = pathname === href || (href !== `/dashboard/${me.role}` && pathname.startsWith(href));
          return (
            <Link key={href} href={href} title={narrow ? label : undefined} aria-current={on ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-[0.9375rem] font-semibold transition ${narrow ? "justify-center" : ""} ${on ? "bg-[#eeebff] text-[#2b2570]" : "text-white/75 hover:bg-white/10 hover:text-white"}`}>
              <Icon size={20} strokeWidth={1.75} className="shrink-0" />{!narrow && label}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-1 border-t border-white/10 p-3">
        <Link href="/" title="Back to site" className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold text-white/75 hover:bg-white/10 ${narrow ? "justify-center" : ""}`}><Home size={19} />{!narrow && "Back to site"}</Link>
        <button onClick={logout} title="Sign out" className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold text-white/75 hover:bg-white/10 ${narrow ? "justify-center" : ""}`}><LogOut size={19} />{!narrow && "Sign out"}</button>
      </div>
    </div>
  );

  return (
    <MeContext.Provider value={{ me, reloadMe: reload, setMe: setData }}>
      <div className="min-h-screen bg-base-200">
        <aside className={`fixed inset-y-0 left-0 z-40 hidden transition-[width] duration-200 lg:block ${collapsed ? "w-[72px]" : "w-[260px]"}`}>{sidebar(collapsed)}</aside>
        {drawer && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button className="absolute inset-0 bg-black/50" onClick={() => setDrawer(false)} aria-label="Close menu" />
            <aside className="absolute inset-y-0 left-0 w-[280px]">{sidebar(false)}</aside>
          </div>
        )}
        <div className={`transition-[padding] duration-200 ${collapsed ? "lg:pl-[72px]" : "lg:pl-[260px]"}`}>
          <header className="sticky top-0 z-30 flex h-[72px] items-center gap-3 border-b border-base-300 bg-base-100/80 px-4 backdrop-blur-xl sm:px-6">
            <button className="btn btn-ghost btn-square lg:hidden" onClick={() => setDrawer(true)} aria-label="Open menu"><Menu size={22} /></button>
            <button className="btn btn-ghost btn-square hidden lg:inline-flex" onClick={() => setCollapsed((c) => !c)} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}><PanelLeft size={21} /></button>
            <h1 className="font-display text-xl font-bold">{title}</h1>
            <div className="ml-auto flex items-center gap-2"><ThemeToggle /><Link href="/dashboard/profile" aria-label="Your profile"><Avatar name={me.name} src={me.image} size={40} /></Link></div>
          </header>
          <main className="p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </MeContext.Provider>
  );
}
