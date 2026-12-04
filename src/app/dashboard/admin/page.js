"use client";
import { Banknote, GraduationCap, ShieldCheck, Users } from "lucide-react";
import RecentList from "@/components/dashboard/RecentList";
import { PageHeader, StatCard, StatGrid } from "@/components/dashboard/parts";
import { RowSkeleton } from "@/components/ui";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";

export default function Page() {
  const { data, loading, error } = useApi(() => api("/stats/overview", { auth: true }));
  if (loading) return <RowSkeleton />;
  if (error) return <p className="text-rose">{error}</p>;
  const s = data.stats;
  return (
    <div className="space-y-6">
      <PageHeader title="Platform overview" text="Users, listings and subscription revenue." />
      <StatGrid>
        <StatCard icon={Users} label="Total users" value={s.totalUsers} hint={`${s.totalStudents} students`} />
        <StatCard icon={GraduationCap} tone="coral" label="Total tutors" value={s.totalTutors} hint="Registered mentors" />
        <StatCard icon={ShieldCheck} tone="mint" label="Pending vs approved" value={`${s.pending} / ${s.approved}`} hint={`${s.rejected} rejected`} />
        <StatCard icon={Banknote} tone="amber" label="Stripe revenue" value={`$${s.revenue.toFixed(2)}`} hint="All Pro subscriptions" />
      </StatGrid>
      <RecentList title="Latest payments" items={data.recent} kind="payment" />
    </div>
  );
}
