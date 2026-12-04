import { XCircle } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Payment cancelled" };

export default function Page() {
  return (
    <div className="container-x grid min-h-[80vh] place-items-center pt-24">
      <div className="card-surface max-w-md p-10 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-rose/15 text-rose"><XCircle size={32} /></span>
        <h1 className="h-section mt-5">Payment cancelled</h1>
        <p className="mt-2 text-muted">You were not charged. You can try again whenever you are ready.</p>
        <div className="mt-6 flex justify-center gap-3"><Link href="/pricing" className="btn btn-primary">Try again</Link><Link href="/dashboard" className="btn btn-ghost">Go to dashboard</Link></div>
      </div>
    </div>
  );
}
