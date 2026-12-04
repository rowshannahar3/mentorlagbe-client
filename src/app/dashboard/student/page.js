"use client";
import { CheckCircle2, ClipboardList, Clock, Crown } from "lucide-react";
import Link from "next/link";
import { PlanBadge, RowSkeleton } from "@/components/ui";
import RecentList from "@/components/dashboard/RecentList";
import { PageHeader, StatCard, StatGrid, UpgradeNudge } from "@/components/dashboard/parts";
import { useMe } from "@/components/dashboard/DashboardShell";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";

export default function Page() {
  const { me } = useMe();
  const { data, loading, error } = useApi(() => api("/stats/overview", { auth: true }));
  if (loading) return <RowSkeleton />;
  if (error) return <p className="text-rose">{error}</p>;
  const s = data.stats;
  return (
    <div className="space-y-6">
      <PageHeader title={`Hi ${me.name.split(" ")[0]}, welcome back`} text="Here is where your applications stand." action={<Link href="/tuitions" className="btn btn-primary">Browse tuitions</Link>} />
      <StatGrid>
        <StatCard icon={ClipboardList} label="Total applied" value={s.applied} hint="All time" />
        <StatCard icon={CheckCircle2} tone="mint" label="Accepted" value={s.accepted} hint="Ready to start" />
        <StatCard icon={Clock} tone="amber" label="Pending" value={s.pending} hint="Waiting for tutors" />
        <StatCard icon={Crown} tone="amber" label="Current plan" value={<PlanBadge plan={me.plan} />} hint={me.plan === "pro" ? "Unlimited saves" : "5 saved tuitions"} />
      </StatGrid>
      <RecentList title="Recent applications" items={data.recent} kind="student" />
      {me.plan !== "pro" && <UpgradeNudge text="Save unlimited tuitions and get priority booking for $10 a month." />}
    </div>
  );
}
