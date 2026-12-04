"use client";
import { GraduationCap, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader, TableWrap } from "@/components/dashboard/parts";
import TuitionForm from "@/components/dashboard/TuitionForm";
import { TuitionBanner } from "@/components/TuitionCard";
import { EmptyState, Modal, RowSkeleton, Spinner, StatusBadge } from "@/components/ui";
import { api } from "@/lib/api";
import { fee, shortDate } from "@/lib/constants";
import { useApi } from "@/lib/hooks";

export default function Page() {
  const { data, loading, error, reload } = useApi(() => api("/tuitions/mine", { auth: true }));
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);
  const [busy, setBusy] = useState(false);

  async function toggle(t) {
    try { const r = await api(`/tuitions/${t._id}/active`, { method: "PATCH", auth: true, body: { isActive: !t.isActive } }); toast.success(r.message); reload(); }
    catch (e) { toast.error(e.message); }
  }
  async function save(values) {
    try { const r = await api(`/tuitions/${edit._id}`, { method: "PATCH", auth: true, body: values }); toast.success(r.message); setEdit(null); reload(); }
    catch (e) { toast.error(e.message); }
  }
  async function remove() {
    setBusy(true);
    try { await api(`/tuitions/${del._id}`, { method: "DELETE", auth: true }); toast.success("Tuition deleted"); setDel(null); reload(); }
    catch (e) { toast.error(e.message); } finally { setBusy(false); }
  }

  return (
    <div>
      <PageHeader title="My tuitions" text="Edits are sent back to the admin for re-approval." action={<Link href="/dashboard/tutor/post-tuition" className="btn btn-primary">Post a tuition</Link>} />
      {loading ? <RowSkeleton /> : error ? <p className="text-rose">{error}</p> : !data.length ? (
        <EmptyState icon={GraduationCap} title="You have not posted a tuition yet" text="Create your first listing and reach students today." href="/dashboard/tutor/post-tuition" action="Post a tuition" />
      ) : (
        <TableWrap>
          <thead><tr><th>Tuition</th><th>Fee</th><th>Approval</th><th>Applicants</th><th>Active</th><th className="text-right">Actions</th></tr></thead>
          <tbody>
            {data.map((t) => (
              <tr key={t._id} className="hover:bg-base-200/60">
                <td><div className="flex items-center gap-3"><div className="h-12 w-20 shrink-0 overflow-hidden rounded-lg"><TuitionBanner tuition={t} /></div><div className="min-w-0"><p className="max-w-[220px] truncate font-semibold">{t.title}</p><p className="text-xs text-muted">{t.subject} · {t.classLevel} · {shortDate(t.createdAt)}</p></div></div></td>
                <td className="font-semibold">{fee(t.monthlyFee)}</td>
                <td><StatusBadge status={t.approvalStatus} /></td>
                <td className="font-semibold">{t.applicants}</td>
                <td><label className="flex items-center gap-2"><input type="checkbox" className="toggle toggle-primary toggle-sm" checked={t.isActive} onChange={() => toggle(t)} aria-label={`${t.isActive ? "Close" : "Reopen"} ${t.title}`} /><span className="text-xs text-muted">{t.isActive ? "Active" : "Closed"}</span></label></td>
                <td className="text-right"><div className="flex justify-end gap-1"><button className="btn btn-ghost btn-square btn-sm" onClick={() => setEdit(t)} aria-label="Edit tuition"><Pencil size={17} /></button><button className="btn btn-ghost btn-square btn-sm text-rose" onClick={() => setDel(t)} aria-label="Delete tuition"><Trash2 size={17} /></button></div></td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Edit tuition" wide>
        {edit && <TuitionForm key={edit._id} initial={edit} onSubmit={save} submitLabel="Save changes" onCancel={() => setEdit(null)} />}
      </Modal>
      <Modal open={!!del} onClose={() => setDel(null)} title="Delete this tuition?">
        <p className="text-sm text-muted">&ldquo;{del?.title}&rdquo; and all of its applications will be permanently removed.</p>
        <div className="modal-action"><button className="btn btn-ghost" onClick={() => setDel(null)}>Cancel</button><button className="btn btn-error" disabled={busy} onClick={remove}>{busy && <Spinner />} Delete</button></div>
      </Modal>
    </div>
  );
}
