import { Suspense } from "react";
import BrowseTuitions from "@/components/tuitions/BrowseTuitions";
import { CardSkeleton } from "@/components/ui";

export const metadata = { title: "Browse Tuitions" };

export default function Page() {
  return (
    <Suspense fallback={<div className="container-x grid gap-6 pt-32 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}</div>}>
      <BrowseTuitions />
    </Suspense>
  );
}
