"use client";
import { Bookmark } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/parts";
import TuitionCard from "@/components/TuitionCard";
import { CardSkeleton, EmptyState } from "@/components/ui";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";

export default function Page() {
  const { data, loading, error, reload } = useApi(() => api("/users/me/bookmarks", { auth: true }));
  async function remove(id) {
    try { await api(`/users/me/bookmarks/${id}`, { method: "POST", auth: true }); toast.success("Removed from saved tuitions"); reload(); }
    catch (e) { toast.error(e.message); }
  }
  return (
    <div>
      <PageHeader title="Saved tuitions" text="Free accounts can save 5 tuitions. Pro accounts can save unlimited." />
      {loading ? <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{[0, 1, 2].map((i) => <CardSkeleton key={i} />)}</div> : error ? <p className="text-rose">{error}</p> : !data.length ? (
        <EmptyState icon={Bookmark} title="Nothing saved yet" text="Tap Save for later on any tuition to keep it here." href="/tuitions" action="Browse tuitions" />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((t) => (<div key={t._id} className="flex flex-col gap-2"><div className="flex-1"><TuitionCard t={t} /></div><button onClick={() => remove(t._id)} className="btn btn-ghost btn-sm text-rose">Remove from saved</button></div>))}
        </div>
      )}
    </div>
  );
}
