"use client";
import { Banknote, Receipt } from "lucide-react";
import { CopyId, PageHeader, StatCard, TableWrap } from "@/components/dashboard/parts";
import { EmptyState, RoleBadge, RowSkeleton } from "@/components/ui";
import { api } from "@/lib/api";
import { shortDate } from "@/lib/constants";
import { useApi } from "@/lib/hooks";

export default function Page() {
  const { data, loading, error } = useApi(() => api("/admin/transactions", { auth: true }));
  return (
    <div className="space-y-6">
      <PageHeader title="Transactions" text="Every Pro subscription payment recorded from Stripe." />
      {loading ? <RowSkeleton /> : error ? <p className="text-rose">{error}</p> : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard icon={Banknote} tone="amber" label="Total revenue" value={`$${data.total.toFixed(2)}`} /><StatCard icon={Receipt} label="Payments" value={data.items.length} /></div>
          {!data.items.length ? <EmptyState icon={Receipt} title="No payments yet" text="Pro purchases will be listed here." /> : (
            <TableWrap>
              <thead><tr><th>User</th><th>Role</th><th>Plan</th><th>Amount</th><th>Transaction ID</th><th>Date</th></tr></thead>
              <tbody>{data.items.map((p) => (
                <tr key={p._id} className="hover:bg-base-200/60"><td><p className="font-semibold">{p.userName}</p><p className="text-xs text-muted">{p.userEmail}</p></td><td><RoleBadge role={p.userRole} /></td><td className="text-sm">{p.planName}</td><td className="font-semibold">{p.currency} {Number(p.amount).toFixed(2)}</td><td><CopyId value={p.transactionId} /></td><td className="text-sm text-muted">{shortDate(p.paidAt)}</td></tr>
              ))}</tbody>
            </TableWrap>
          )}
        </>
      )}
    </div>
  );
}
