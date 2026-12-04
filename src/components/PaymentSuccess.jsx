"use client";
import { CheckCircle2, Copy, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { shortDate } from "@/lib/constants";
import { PageSpinner } from "./ui";

export default function PaymentSuccess() {
  const sessionId = useSearchParams().get("session_id");
  const { data: session, isPending } = useSession();
  const [state, setState] = useState({ loading: true, payment: null, error: null });
  const ran = useRef(false);

  useEffect(() => {
    if (isPending || ran.current) return;
    if (!sessionId) return setState({ loading: false, payment: null, error: "No payment session found." });
    if (!session) return setState({ loading: false, payment: null, error: "Please sign in to see your receipt." });
    ran.current = true;
    api("/payments/verify", { method: "POST", auth: true, body: { sessionId } })
      .then(({ payment }) => setState({ loading: false, payment, error: payment ? null : "Payment is still processing. Refresh in a moment." }))
      .catch((e) => setState({ loading: false, payment: null, error: e.message }));
  }, [isPending, session, sessionId]);

  if (state.loading) return <PageSpinner label="Confirming your payment" />;
  const p = state.payment;
  return (
    <div className="container-x grid min-h-[80vh] place-items-center pb-16 pt-28">
      <div className="card-surface w-full max-w-md p-8 text-center">
        {p ? (
          <>
            <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-mint/15 text-mint"><CheckCircle2 size={34} /></span>
            <h1 className="h-section mt-5">You are now on Pro</h1>
            <p className="mt-2 text-muted">Thank you. Your plan has been upgraded and the receipt is below.</p>
            <dl className="mt-6 space-y-3 rounded-2xl bg-base-200 p-5 text-left text-sm">
              {[["Plan", p.planName], ["Amount", `${p.currency} ${Number(p.amount).toFixed(2)}`], ["Date", shortDate(p.paidAt)], ["Status", "Paid"]].map(([k, v]) => (<div key={k} className="flex justify-between"><dt className="text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>))}
              <div className="flex items-center justify-between gap-3"><dt className="text-muted">Transaction</dt><dd className="flex min-w-0 items-center gap-1.5 font-mono text-xs"><span className="truncate">{p.transactionId}</span><button onClick={() => { navigator.clipboard.writeText(p.transactionId); toast.success("Transaction ID copied"); }} aria-label="Copy transaction ID"><Copy size={14} /></button></dd></div>
            </dl>
            <Link href="/dashboard" className="btn btn-primary mt-6 w-full">Go to dashboard</Link>
          </>
        ) : (
          <>
            <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-amber/20"><TriangleAlert size={30} /></span>
            <h1 className="h-section mt-5">We could not confirm this payment</h1>
            <p className="mt-2 text-muted">{state.error}</p>
            <Link href="/pricing" className="btn btn-primary mt-6">Back to pricing</Link>
          </>
        )}
      </div>
    </div>
  );
}
