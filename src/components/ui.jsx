import { BadgeCheck, CheckCircle2, Circle, Clock, Crown, Globe, Loader2, MapPin, SearchX, Sparkles, Star, XCircle } from "lucide-react";
import Link from "next/link";
import { initials } from "@/lib/constants";

/** Status chips always show icon + label, never colour alone */
const STATUS = {
  pending: { cls: "bg-amber/20 text-base-content", Icon: Clock, label: "Pending" },
  approved: { cls: "bg-mint/15 text-[#0a7d5c] dark:text-mint", Icon: CheckCircle2, label: "Approved" },
  accepted: { cls: "bg-mint/15 text-[#0a7d5c] dark:text-mint", Icon: CheckCircle2, label: "Accepted" },
  rejected: { cls: "bg-rose/15 text-[#b42318] dark:text-[#ff8a8e]", Icon: XCircle, label: "Rejected" },
  active: { cls: "bg-mint/15 text-[#0a7d5c] dark:text-mint", Icon: Circle, label: "Active" },
  closed: { cls: "bg-base-300 text-muted", Icon: Circle, label: "Closed" },
};
export function StatusBadge({ status }) {
  const s = STATUS[status] || STATUS.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${s.cls}`}>
      <s.Icon size={13} strokeWidth={2} /> {s.label}
    </span>
  );
}

export function PlanBadge({ plan }) {
  return plan === "pro" ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber px-2.5 py-1 text-xs font-bold text-[#14142b]"><Crown size={12} /> Pro</span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-tint px-2.5 py-1 text-xs font-semibold text-primary">Free</span>
  );
}

export function RoleBadge({ role }) {
  return <span className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold capitalize text-primary">{role}</span>;
}

export function ModeTag({ mode }) {
  const online = mode === "Online";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${online ? "bg-mint/15 text-[#0a7d5c] dark:text-mint" : "bg-coral/15 text-[#b4372c] dark:text-coral"}`}>
      {online ? <Globe size={12} /> : <MapPin size={12} />} {mode}
    </span>
  );
}

export function Avatar({ name, src, size = 40, className = "" }) {
  const style = { width: size, height: size, fontSize: size * 0.38 };
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={name ? `${name} profile photo` : "Profile photo"} style={style} className={`shrink-0 rounded-full object-cover ${className}`} referrerPolicy="no-referrer" />
  ) : (
    <span style={style} className={`grid shrink-0 place-items-center rounded-full bg-primary font-bold text-primary-content ${className}`} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

export function Rating({ value, count }) {
  if (!count) return <span className="text-xs text-muted">New</span>;
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold">
      <Star size={14} className="fill-amber text-amber" /> {value} <span className="font-normal text-muted">({count})</span>
    </span>
  );
}

export function VerifiedMark() {
  return <BadgeCheck size={16} className="shrink-0 text-primary" aria-label="Verified tutor" />;
}

export function Spinner({ className = "" }) {
  return <Loader2 className={`animate-spin ${className}`} size={18} aria-label="Loading" />;
}

export function PageSpinner({ label = "Loading" }) {
  return (
    <div className="grid min-h-[50vh] place-items-center text-muted" role="status">
      <div className="flex flex-col items-center gap-3"><Loader2 className="animate-spin text-primary" size={32} /><span className="text-sm">{label}…</span></div>
    </div>
  );
}

export function EmptyState({ title, text, href, action, icon: Icon = SearchX }) {
  return (
    <div className="card-surface grid place-items-center px-6 py-14 text-center">
      <span className="mb-4 grid size-14 place-items-center rounded-2xl bg-tint text-primary"><Icon size={26} strokeWidth={1.75} /></span>
      <h3 className="h-card">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>}
      {href && <Link href={href} className="btn btn-primary mt-5">{action}</Link>}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="card-surface overflow-hidden">
      <div className="skeleton aspect-video w-full rounded-none" />
      <div className="space-y-3 p-5">
        <div className="skeleton h-5 w-3/4" /><div className="skeleton h-4 w-1/2" /><div className="skeleton h-4 w-2/3" /><div className="skeleton h-11 w-full" />
      </div>
    </div>
  );
}

export function RowSkeleton({ rows = 5 }) {
  return (
    <div className="card-surface space-y-3 p-5" role="status" aria-label="Loading">
      {Array.from({ length: rows }).map((_, i) => <div key={i} className="skeleton h-12 w-full" />)}
    </div>
  );
}

export function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  const nums = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);
  return (
    <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      <button className="btn btn-outline btn-sm" disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</button>
      {nums.map((n, i) => (
        <span key={n} className="flex items-center gap-2">
          {i > 0 && n - nums[i - 1] > 1 && <span className="text-muted">…</span>}
          <button className={`btn btn-sm btn-square ${n === page ? "btn-primary" : "btn-ghost"}`} onClick={() => onChange(n)} aria-current={n === page ? "page" : undefined}>{n}</button>
        </span>
      ))}
      <button className="btn btn-outline btn-sm" disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</button>
    </nav>
  );
}

export function Modal({ open, onClose, title, children, wide = false }) {
  if (!open) return null;
  return (
    <div className="modal modal-open" role="dialog" aria-modal="true" aria-label={title}>
      <div className={`modal-box rounded-3xl ${wide ? "max-w-2xl" : "max-w-lg"}`}>
        <h3 className="h-card mb-4 text-xl">{title}</h3>
        {children}
      </div>
      <button className="modal-backdrop" onClick={onClose} aria-label="Close dialog" />
    </div>
  );
}

export function Field({ label, error, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-muted">{hint}</span>}
      {error && <span className="mt-1 block text-xs font-medium text-rose" role="alert">{error}</span>}
    </label>
  );
}

export const AiSparkle = Sparkles;
