import { BadgeCheck, CreditCard, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Logo from "../Logo";
import ThemeToggle from "../ThemeToggle";

/** Split layout: brand panel + form card */
export default function AuthShell({ title, subtitle, panelEyebrow, panelTitle, children }) {
  return (
    <div className="grid min-h-screen place-items-center bg-base-200 px-4 py-8">
      <div className="card-surface grid w-full max-w-[1080px] overflow-hidden p-3 lg:grid-cols-[1fr_1.05fr]">
        <aside className="brand-gradient relative hidden min-h-[640px] flex-col justify-between overflow-hidden rounded-[1.1rem] p-8 text-white lg:flex">
          {[560, 400, 260].map((s) => (<span key={s} aria-hidden="true" className="absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" style={{ width: s, height: s }} />))}
          <span aria-hidden="true" className="absolute right-10 top-24 size-16 rounded-full bg-amber" />
          <Logo onDark />
          <div className="relative flex flex-wrap gap-2">
            {[[BadgeCheck, "Verified mentors"], [ShieldCheck, "Admin-approved listings"], [CreditCard, "Secure Stripe payments"]].map(([I, l]) => (
              <span key={l} className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-sm font-medium backdrop-blur"><I size={15} /> {l}</span>
            ))}
          </div>
          <div className="relative rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
            <p className="text-sm font-semibold text-[#ffd98a]">{panelEyebrow}</p>
            <p className="mt-1 font-display text-3xl font-bold leading-snug">{panelTitle}</p>
          </div>
        </aside>

        <div className="p-5 sm:p-10">
          <div className="mb-8 flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2 rounded-xl border border-base-300 px-3 py-2 text-sm font-semibold hover:bg-tint"><ArrowLeft size={16} /> Back</Link>
            <ThemeToggle />
          </div>
          <div className="mb-6 lg:hidden"><Logo /></div>
          <h1 className="h-section">{title}</h1>
          <p className="mb-7 mt-2 text-muted">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
