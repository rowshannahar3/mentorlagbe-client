"use client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import TuitionCard from "../TuitionCard";
import { CardSkeleton, EmptyState } from "../ui";

export default function FeaturedTuitions() {
  const { data, loading, error, reload } = useApi(() => api("/tuitions/featured"));
  return (
    <section className="section-pad">
      <div className="container-x">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="h-section">Latest tuitions, approved by our team</h2>
            <p className="mt-2 max-w-xl text-muted">Every listing is reviewed before it goes live, so the fee, schedule and tutor details you see are the real ones.</p>
          </div>
          <Link href="/tuitions" className="btn btn-outline border-base-300 hover:border-primary hover:bg-tint hover:text-primary">View all tuitions <ArrowRight size={17} /></Link>
        </div>
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}</div>
        ) : error ? (
          <div className="card-surface p-10 text-center"><p className="mb-4 text-muted">{error}</p><button onClick={reload} className="btn btn-primary">Try again</button></div>
        ) : data?.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.map((t) => <TuitionCard key={t._id} t={t} />)}</div>
        ) : (
          <EmptyState title="No tuitions yet" text="Approved tuitions will appear here." href="/sign-up?role=tutor" action="Post the first one" />
        )}
      </div>
    </section>
  );
}
