import { EmptyState, StatusBadge } from "../ui";
import { fee, shortDate } from "@/lib/constants";
import { ClipboardList } from "lucide-react";

export default function RecentList({ title, items, kind }) {
  return (
    <div className="card-surface p-5">
      <h3 className="h-card mb-4">{title}</h3>
      {!items?.length ? <p className="py-6 text-center text-sm text-muted">Nothing here yet.</p> : (
        <ul className="divide-y divide-base-300">
          {items.map((a) => (
            <li key={a._id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{kind === "payment" ? `${a.userName} · ${a.planName}` : a.tuitionTitle}</p>
                <p className="text-xs text-muted">{kind === "student" ? `${a.tutorName} · ${fee(a.monthlyFee)}/mo` : kind === "payment" ? `${shortDate(a.paidAt)} · $${Number(a.amount).toFixed(2)}` : `${a.studentName} · ${shortDate(a.appliedAt)}`}</p>
              </div>
              {kind !== "payment" && <StatusBadge status={a.status} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export { EmptyState, ClipboardList };
