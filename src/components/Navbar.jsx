"use client";
import { LayoutDashboard, LogOut, Menu, UserCog, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { authClient, useSession } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { Avatar, RoleBadge } from "./ui";

const links = [
  { href: "/", label: "Home" },
  { href: "/tuitions", label: "Browse Tuitions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "How It Works" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef(null);
  const user = session?.user;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); setMenu(false); }, [pathname]);
  useEffect(() => {
    const close = (e) => menuRef.current && !menuRef.current.contains(e.target) && setMenu(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  async function logout() {
    await authClient.signOut();
    clearToken();
    toast.success("You have been signed out.");
    router.push("/");
    router.refresh();
  }

  const active = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "border-b border-base-300/70 bg-base-100/75 shadow-sm backdrop-blur-xl" : "border-b border-transparent bg-transparent"}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined} className={`rounded-xl px-4 py-2 text-[0.9375rem] font-semibold transition-colors ${active(l.href) ? "bg-tint text-primary" : "text-muted hover:text-base-content"}`}>{l.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isPending ? (
            <div className="skeleton hidden h-11 w-40 sm:block" />
          ) : user ? (
            <div className="relative" ref={menuRef}>
              <button onClick={() => setMenu((v) => !v)} className="flex items-center gap-2.5 rounded-full border border-base-300 bg-base-100 py-1 pl-1 pr-3 transition hover:shadow-card" aria-haspopup="menu" aria-expanded={menu}>
                <Avatar name={user.name} src={user.image} size={36} />
                <span className="hidden max-w-[120px] truncate text-sm font-semibold sm:block">{user.name}</span>
              </button>
              {menu && (
                <div role="menu" className="card-surface absolute right-0 mt-2 w-64 p-2">
                  <div className="flex items-center gap-3 border-b border-base-300 p-3">
                    <Avatar name={user.name} src={user.image} size={40} />
                    <div className="min-w-0"><p className="truncate text-sm font-semibold">{user.name}</p><RoleBadge role={user.role || "student"} /></div>
                  </div>
                  <Link role="menuitem" href="/dashboard" className="mt-1 flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-tint"><LayoutDashboard size={17} /> Dashboard</Link>
                  <Link role="menuitem" href="/dashboard/profile" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-tint"><UserCog size={17} /> Update Profile</Link>
                  <button role="menuitem" onClick={logout} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-rose hover:bg-rose/10"><LogOut size={17} /> Sign Out</button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/sign-in" className="btn btn-outline border-base-300 bg-base-100/60 hover:border-primary hover:bg-tint hover:text-primary">Sign In</Link>
              <Link href="/sign-up" className="btn btn-primary">Sign Up</Link>
            </div>
          )}
          <button className="btn btn-ghost btn-square lg:hidden" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-base-300/70 lg:hidden">
          <nav className="container-x flex flex-col gap-1 py-4" aria-label="Mobile">
            {links.map((l) => (<Link key={l.href} href={l.href} className={`rounded-xl px-4 py-3 font-semibold ${active(l.href) ? "bg-tint text-primary" : ""}`}>{l.label}</Link>))}
            {!user && !isPending && (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link href="/sign-in" className="btn btn-outline">Sign In</Link>
                <Link href="/sign-up" className="btn btn-primary">Sign Up</Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
