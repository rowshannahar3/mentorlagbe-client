"use client";
import { ClipboardList, Star, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader, TableWrap } from "@/components/dashboard/parts";
import { EmptyState, Field, Modal, RowSkeleton, Spinner, StatusBadge } from "@/components/ui";
import { api } from "@/lib/api";
import { fee, shortDate } from "@/lib/constants";
import { useApi } from "@/lib/hooks";

export default function Page() {
  const { data, loading, error, reload } = useApi(() => api("/applications/mine", { auth: true }));
  const [cancelId, setCancelId] = useState(null);
  const [review, setReview] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  async function cancel() {
    setBusy(true);
    try { await api(`/applications/${cancelId}`, { method: "DELETE", auth: true }); toast.success("Application cancelled"); setCancelId(null); reload(); }
    catch (e) { toast.error(e.message); } finally { setBusy(false); }
  }
  async function sendReview() {
    setBusy(true);
    try { await api(`/tuitions/${review.tuitionId}/reviews`, { method: "POST", auth: true, body: { rating, comment } }); toast.success("Thanks for your review!"); setReview(null); setComment(""); setRating(5); reload(); }
    catch (e) { toast.error(e.message); } finally { setBusy(false); }
  }

  return (
    <div>
      <PageHeader title="My applications" text="Cancel an application while it is still pending. Review a tuition once it is accepted." />
      {loading ? <RowSkeleton /> : error ? <p className="text-rose">{error}</p> : !data.length ? (
        <EmptyState icon={ClipboardList} title="No applications yet" text="Find a tuition you like and apply in two minutes." href="/tuitions" action="Browse tuitions" />
      ) : (
        <TableWrap>
          <thead><tr><th>Tuition</th><th>Tutor</th><th>Monthly fee</th><th>Applied</th><th>Status</th><th className="text-right">Action</th></tr></thead>
          <tbody>
            {data.map((a) => (
              <tr key={a._id} className="hover:bg-base-200/60">
                <td className="max-w-[260px]"><Link href={`/tuitions/${a.tuitionId}`} className="font-semibold hover:text-primary">{a.tuitionTitle}</Link></td>
                <td><p className="text-sm font-medium">{a.tutorName}</p><p className="text-xs text-muted">{a.tutorEmail}</p></td>
                <td className="font-semibold">{fee(a.monthlyFee)}</td>
                <td className="text-sm text-muted">{shortDate(a.appliedAt)}</td>
                <td><StatusBadge status={a.status} /></td>
                <td className="text-right">
                  {a.status === "pending" && <button className="btn btn-sm btn-ghost text-rose" onClick={() => setCancelId(a._id)}><Trash2 size={15} /> Cancel</button>}
                  {a.status === "accepted" && (a.reviewed ? <span className="text-xs text-muted">Reviewed</span> : <button className="btn btn-sm btn-outline border-base-300" onClick={() => setReview(a)}><Star size={15} /> Review</button>)}
                </td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}

      <Modal open={!!cancelId} onClose={() => setCancelId(null)} title="Cancel this application?">
        <p className="text-sm text-muted">The tutor will no longer see your application. You can apply again later.</p>
        <div className="modal-action"><button className="btn btn-ghost" onClick={() => setCancelId(null)}>Keep it</button><button className="btn btn-error" disabled={busy} onClick={cancel}>{busy && <Spinner />} Cancel application</button></div>
      </Modal>
      <Modal open={!!review} onClose={() => setReview(null)} title="Rate this tuition">
        <p className="mb-4 text-sm text-muted">{review?.tuitionTitle}</p>
        <div className="mb-4 flex gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (<button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setRating(n)} className="p-1"><Star size={30} className={n <= rating ? "fill-amber text-amber" : "text-base-300"} /></button>))}
        </div>
        <Field label="Feedback (optional)"><textarea className="textarea textarea-bordered w-full" rows={3} maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)} /></Field>
        <div className="modal-action"><button className="btn btn-ghost" onClick={() => setReview(null)}>Cancel</button><button className="btn btn-primary" disabled={busy} onClick={sendReview}>{busy && <Spinner />} Submit review</button></div>
      </Modal>
    </div>
  );
}
