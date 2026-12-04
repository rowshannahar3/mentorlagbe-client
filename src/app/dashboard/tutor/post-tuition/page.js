"use client";
import { Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useMe } from "@/components/dashboard/DashboardShell";
import { PageHeader } from "@/components/dashboard/parts";
import TuitionForm, { EMPTY_TUITION } from "@/components/dashboard/TuitionForm";
import TuitionCard from "@/components/TuitionCard";
import { RowSkeleton } from "@/components/ui";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";

export default function Page() {
  const router = useRouter();
  const { me } = useMe();
  const { data: mine, loading } = useApi(() => api("/tuitions/mine", { auth: true }));
  const [preview, setPreview] = useState(EMPTY_TUITION);
  if (loading) return <RowSkeleton />;

  const pro = me.plan === "pro";
  const used = mine.length;
  const locked = !pro && used >= 2;

  async function submit(values) {
    try {
      await api("/tuitions", { method: "POST", auth: true, body: values });
      toast.success("Tuition submitted. It will go live after admin approval.");
      router.push("/dashboard/tutor/my-tuitions");
    } catch (e) { toast.error(e.message); }
  }

  return (
    <div>
      <PageHeader title="Post a tuition" text="New listings are reviewed by an admin before they appear publicly." />
      {!pro && (
        <div className="card-surface mb-6 flex flex-wrap items-center justify-between gap-3 p-4">
          <p className="text-sm font-semibold">{used} of 2 free posts used</p>
          <Link href="/pricing" className="text-sm font-semibold text-primary hover:underline">Upgrade for unlimited posts</Link>
        </div>
      )}
      {locked ? (
        <div className="card-surface grid place-items-center px-6 py-16 text-center">
          <span className="mb-4 grid size-14 place-items-center rounded-2xl bg-amber/20"><Lock size={26} /></span>
          <h3 className="h-card">You have used both free posts</h3>
          <p className="mt-1 max-w-sm text-sm text-muted">Upgrade to Pro to post unlimited tuitions, or delete an old listing to free a slot.</p>
          <Link href="/pricing" className="btn btn-amber mt-5">Upgrade to Pro</Link>
        </div>
      ) : (
        <div className="grid gap-8 xl:grid-cols-[1fr_340px]">
          <div className="card-surface p-6"><TuitionForm onSubmit={submit} onChange={setPreview} submitLabel="Submit for approval" /></div>
          <aside className="xl:sticky xl:top-24 xl:self-start">
            <p className="mb-3 text-sm font-semibold text-muted">Live preview</p>
            <TuitionCard t={{ _id: "preview", ...preview, title: preview.title || "Your tuition title", monthlyFee: preview.monthlyFee || 0, tutorName: me.name, tutorImage: me.image, tutorVerified: pro, reviewCount: 0, rating: 0 }} />
          </aside>
        </div>
      )}
    </div>
  );
}
