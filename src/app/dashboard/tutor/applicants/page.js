"use client";
import { Check, Inbox, X } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, TableWrap } from "@/components/dashboard/parts";
import { EmptyState, RowSkeleton, StatusBadge } from "@/components/ui";
import { api } from "@/lib/api";
import { shortDate } from "@/lib/constants";
import { useApi } from "@/lib/hooks";

export default function Page() {
  const { data, loading, error, reload } = useApi(() => api("/applications/received", { auth: true }));
  async function setStatus(id, status) {
    try { const r = await api(`/applications/${id}/status`, { method: "PATCH", auth: true, body: { status } }); toast.success(r.message); reload(); }
    catch (e) { toast.error(e.message); }
  }
  return (
    <div>
      <PageHeader title="Applicants" text="Accept or reject students who applied to your tuitions." />
      {loading ? <RowSkeleton /> : error ? <p className="text-rose">{error}</p> : !data.length ? (
        <EmptyState icon={Inbox} title="No applicants yet" text="Applications appear here as soon as students apply to your approved tuitions." />
      ) : (
        <TableWrap>
          <thead><tr><th>Student</th><th>Phone</th><th>Tuition</th><th>Schedule and note</th><th>Applied</th><th className="text-right">Status</th></tr></thead>
          <tbody>
            {data.map((a) => (
              <tr key={a._id} className="align-top hover:bg-base-200/60">
                <td><p className="font-semibold">{a.studentName}</p><p className="text-xs text-muted">{a.studentEmail}</p></td>
                <td className="text-sm">{a.studentPhone}</td>
                <td className="max-w-[200px] text-sm font-medium">{a.tuitionTitle}</td>
                <td className="max-w-[240px] text-sm"><p>{a.preferredSchedule}</p>{a.studentNote && <p className="mt-1 line-clamp-2 text-xs text-muted" title={a.studentNote}>{a.studentNote}</p>}</td>
                <td className="whitespace-nowrap text-sm text-muted">{shortDate(a.appliedAt)}</td>
                <td className="text-right">
                  {a.status === "pending" ? (
                    <div className="flex justify-end gap-2"><button className="btn btn-sm border-mint bg-mint text-[#14142b] hover:brightness-95" onClick={() => setStatus(a._id, "accepted")}><Check size={15} /> Accept</button><button className="btn btn-sm border-rose bg-rose/10 text-rose hover:bg-rose/20" onClick={() => setStatus(a._id, "rejected")}><X size={15} /> Reject</button></div>
                  ) : <StatusBadge status={a.status} />}
                </td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}
    </div>
  );
}
