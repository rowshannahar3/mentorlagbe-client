"use client";
import { Search } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useMe } from "@/components/dashboard/DashboardShell";
import { PageHeader, TableWrap } from "@/components/dashboard/parts";
import { Avatar, PlanBadge, RowSkeleton } from "@/components/ui";
import { api } from "@/lib/api";
import { shortDate } from "@/lib/constants";
import { useApi, useDebounced } from "@/lib/hooks";

export default function Page() {
  const { me } = useMe();
  const [search, setSearch] = useState("");
  const q = useDebounced(search);
  const { data, loading, error, reload } = useApi(() => api(`/users?search=${encodeURIComponent(q)}`, { auth: true }), [q]);

  async function setRole(u, role) {
    try { const r = await api(`/users/${u._id}/role`, { method: "PATCH", auth: true, body: { role } }); toast.success(`${u.name}: ${r.message}`); reload(); }
    catch (e) { toast.error(e.message); reload(); }
  }
  return (
    <div>
      <PageHeader title="Manage users" text="Search by name or email and change roles." action={<label className="input input-bordered flex items-center gap-2"><Search size={17} className="text-muted" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users" aria-label="Search users" className="grow" /></label>} />
      {loading && !data ? <RowSkeleton /> : error ? <p className="text-rose">{error}</p> : (
        <TableWrap>
          <thead><tr><th>User</th><th>Plan</th><th>Joined</th><th>Role</th></tr></thead>
          <tbody>
            {data.map((u) => (
              <tr key={u._id} className="hover:bg-base-200/60">
                <td><div className="flex items-center gap-3"><Avatar name={u.name} src={u.image} size={38} /><div><p className="font-semibold">{u.name}</p><p className="text-xs text-muted">{u.email}</p></div></div></td>
                <td><PlanBadge plan={u.plan} /></td>
                <td className="text-sm text-muted">{shortDate(u.createdAt)}</td>
                <td><select className="select select-bordered select-sm w-32 capitalize" value={u.role} disabled={String(u._id) === String(me._id)} onChange={(e) => setRole(u, e.target.value)} aria-label={`Role for ${u.name}`}>{["student", "tutor", "admin"].map((r) => <option key={r}>{r}</option>)}</select></td>
              </tr>
            ))}
            {!data.length && <tr><td colSpan={4} className="py-10 text-center text-muted">No users match your search.</td></tr>}
          </tbody>
        </TableWrap>
      )}
    </div>
  );
}
