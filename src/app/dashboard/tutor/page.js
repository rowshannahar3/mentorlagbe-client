"use client";
import { Crown, FileCheck2, GraduationCap, Users } from "lucide-react";
import Link from "next/link";
import RecentList from "@/components/dashboard/RecentList";
import { PageHeader, StatCard, StatGrid, UpgradeNudge } from "@/components/dashboard/parts";
import { useMe } from "@/components/dashboard/DashboardShell";
import { PlanBadge, RowSkeleton } from "@/components/ui";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";

export default function Page() {
  const { me } = useMe();
  const { data, loading, error } = useApi(() => api("/stats/overview", { auth: true }));
  if (loading) return <RowSkeleton />;
  if (error) return <p className="text-rose">{error}</p>;
  const s = data.stats;
  const pro = me.plan === "pro";
  return (
    <div className="space-y-6">
      <PageHeader title={`Hi ${me.name.split(" ")[0]}, welcome back`} text="Your listings and applicants at a glance." action={<Link href="/dashboard/tutor/post-tuition" className="btn btn-primary">Post a tuition</Link>} />
      <StatGrid>
        <StatCard icon={GraduationCap} label="Tuitions posted" value={s.posted} hint={pro ? "Unlimited" : `${s.posted} of 2 free posts used`} />
        <StatCard icon={FileCheck2} tone="mint" label="Active and approved" value={s.live} hint="Visible to students" />
        <StatCard icon={Users} tone="coral" label="Applicants received" value={s.applicants} hint="Across all tuitions" />
        <StatCard icon={Crown} tone="amber" label="Current plan" value={<PlanBadge plan={me.plan} />} hint={pro ? "Verified badge on" : "Upgrade for unlimited posts"} />
      </StatGrid>
      {!pro && (
        <div className="card-surface p-5"><div className="mb-2 flex justify-between text-sm font-semibold"><span>Free plan usage</span><span>{Math.min(s.posted, 2)} of 2 posts</span></div><progress className="progress progress-primary w-full" value={Math.min(s.posted, 2)} max="2" /></div>
      )}
      <RecentList title="Latest applicants" items={data.recent} kind="tutor" />
      {!pro && <UpgradeNudge text="Post unlimited tuitions and earn a verified badge for $15 a month." />}
    </div>
  );
}
