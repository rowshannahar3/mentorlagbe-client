import Link from "next/link";
import { Copy } from "lucide-react";
import { toast } from "sonner";

export function StatCard({ icon: Icon, label, value, hint, tone = "primary" }) {
  const tones = { primary: "bg-tint text-primary", mint: "bg-mint/15 text-[#0a7d5c] dark:text-mint", amber: "bg-amber/20 text-base-content", coral: "bg-coral/15 text-[#b4372c] dark:text-coral" };
  return (
    <div className="card-surface flex items-start gap-4 p-5">
      <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${tones[tone]}`}><Icon size={22} strokeWidth={1.75} /></span>
      <div className="min-w-0"><p className="font-display text-3xl font-bold leading-none">{value}</p><p className="mt-1.5 text-sm font-semibold">{label}</p>{hint && <p className="text-xs text-muted">{hint}</p>}</div>
    </div>
  );
}

export function StatGrid({ children }) {
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{children}</div>;
}

export function PageHeader({ title, text, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div><h2 className="h-section">{title}</h2>{text && <p className="mt-1 text-sm text-muted">{text}</p>}</div>
      {action}
    </div>
  );
}

export function TableWrap({ children }) {
  return <div className="card-surface overflow-x-auto"><table className="table min-w-[720px]">{children}</table></div>;
}

export const CopyId = ({ value }) => (
  <span className="inline-flex items-center gap-1.5 font-mono text-xs"><span className="max-w-[140px] truncate">{value}</span>
    <button onClick={() => { navigator.clipboard.writeText(value); toast.success("Copied to clipboard"); }} aria-label="Copy transaction ID" className="text-muted hover:text-primary"><Copy size={14} /></button></span>
);

export const UpgradeNudge = ({ text }) => (
  <div className="brand-gradient flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6 text-white">
    <div><p className="font-display text-xl font-bold">Go Pro</p><p className="text-sm text-white/85">{text}</p></div>
    <Link href="/pricing" className="btn btn-amber">See Pro plans</Link>
  </div>
);
