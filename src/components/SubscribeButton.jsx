"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { Spinner } from "./ui";

/** Starts Stripe Checkout for the Pro plan of the given audience ("tutor" | "student") */
export default function SubscribeButton({ audience, className = "btn btn-amber w-full" }) {
  const router = useRouter();
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);

  async function subscribe() {
    if (!session) {
      toast.info("Sign in or create an account to subscribe.");
      return router.push(`/sign-${audience === "tutor" ? "up?role=tutor" : "up"}`);
    }
    const role = session.user.role || "student";
    if (role !== audience) return toast.error(`This plan is for ${audience}s. You are signed in as a ${role}.`);
    setLoading(true);
    try {
      const { url } = await api("/payments/checkout", { method: "POST", auth: true });
      window.location.href = url;
    } catch (e) {
      toast.error(e.message);
      setLoading(false);
    }
  }

  return (
    <button onClick={subscribe} disabled={loading} className={className}>
      {loading && <Spinner />} Subscribe with Stripe
    </button>
  );
}
