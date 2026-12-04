import { Suspense } from "react";
import PaymentSuccess from "@/components/PaymentSuccess";
import { PageSpinner } from "@/components/ui";

export const metadata = { title: "Payment successful" };

export default function Page() {
  return <Suspense fallback={<PageSpinner label="Confirming payment" />}><PaymentSuccess /></Suspense>;
}
