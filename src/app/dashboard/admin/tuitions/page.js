"use client";
import { Check, ChevronDown, X } from "lucide-react";
import { Fragment, useState } from "react";
import { toast } from "sonner";
import { PageHeader, TableWrap } from "@/components/dashboard/parts";
import { ModeTag, RowSkeleton, StatusBadge } from "@/components/ui";
import { api } from "@/lib/api";
import { fee, shortDate } from "@/lib/constants";
import { useApi } from "@/lib/hooks";

const TABS = ["all", "pending", "approved", "rejected"];

export default function Page() {
  const [tab, setTab] = useState("pending");
  const [open, setOpen] = useState(null);
  const { data, loading, error, reload } = useApi(() => api(`/admin/tuitions${tab === "all" ? "" : `?status=${tab}`}`, { auth: true }), [tab]);

  async function decide(t, status) {
    try { const r = await api(`/admin/tuitions/${t._id}/approval`, { method: "PATCH", auth: true, body: { status } }); toast.success(`${r.message}: ${t.title}`); reload(); }
    catch (e) { toast.error(e.message); }
  }
  return (
    <div>
      <PageHeader title="Tuition approvals" text="Only approved and active tuitions appear on the public Browse page." />
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">{TABS.map((t) => (<button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${tab === t ? "bg-primary text-primary-content" : "bg-base-100 text-muted hover:text-base-content border border-base-300"}`}>{t}</button>))}</div>
      {loading && !data ? <RowSkeleton /> : error ? <p className="text-rose">{error}</p> : (
        <TableWrap>
          <thead><tr><th>Tuition</th><th>Tutor</th><th>Fee</th><th>Status</th><th className="text-right">Decision</th></tr></thead>
          <tbody>
            {data.map((t) => (
              <Fragment key={t._id}>
                <tr className="hover:bg-base-200/60">
                  <td><button className="flex items-center gap-2 text-left" onClick={() => setOpen(open === t._id ? null : t._id)} aria-expanded={open === t._id}><ChevronDown size={16} className={`transition ${open === t._id ? "rotate-180" : ""}`} /><span><span className="block max-w-[260px] truncate font-semibold">{t.title}</span><span className="text-xs text-muted">{t.subject} · {t.classLevel} · {shortDate(t.createdAt)}</span></span></button></td>
                  <td className="text-sm">{t.tutorName}<span className="block text-xs text-muted">{t.tutorEmail}</span></td>
                  <td className="font-semibold">{fee(t.monthlyFee)}</td>
                  <td><StatusBadge status={t.approvalStatus} /></td>
                  <td className="text-right"><div className="flex justify-end gap-2">
                    <button disabled={t.approvalStatus === "approved"} className="btn btn-sm border-mint bg-mint text-[#14142b] hover:brightness-95" onClick={() => decide(t, "approved")}><Check size={15} /> Approve</button>
                    <button disabled={t.approvalStatus === "rejected"} className="btn btn-sm border-rose bg-rose/10 text-rose hover:bg-rose/20" onClick={() => decide(t, "rejected")}><X size={15} /> Reject</button>
                  </div></td>
                </tr>
                {open === t._id && (
                  <tr className="bg-base-200/60"><td colSpan={5}><div className="grid gap-4 py-2 text-sm md:grid-cols-[1fr_260px]"><p className="whitespace-pre-line text-muted">{t.description}</p><ul className="space-y-1.5"><li><ModeTag mode={t.mode} /> <span className="ml-1">{t.format}</span></li><li><b>Location:</b> {t.location}</li><li><b>Schedule:</b> {t.schedule || "-"}</li><li><b>Days per week:</b> {t.daysPerWeek}</li><li><b>Open for applications:</b> {t.isActive ? "Yes" : "Closed by tutor"}</li></ul></div></td></tr>
                )}
              </Fragment>
            ))}
            {!data.length && <tr><td colSpan={5} className="py-10 text-center text-muted">Nothing in this list.</td></tr>}
          </tbody>
        </TableWrap>
      )}
    </div>
  );
}
