"use client";
import { Check, Crown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import SubscribeButton from "../SubscribeButton";

const PLANS = {
  tutor: {
    price: 15,
    free: ["Post up to 2 tuitions", "Manage applicants from your dashboard", "Public tutor profile"],
    pro: ["Unlimited tuition posts", "Verified badge on every listing", "Priority in search results of your subject", "Everything in Free"],
  },
  student: {
    price: 10,
    free: ["Browse and apply to any tuition", "Track application status", "Save up to 5 tuitions"],
    pro: ["Unlimited saved tuitions", "Priority booking with tutors", "Application history and reviews", "Everything in Free"],
  },
};

export default function PricingSection({ heading = true }) {
  const [who, setWho] = useState("student");
  const p = PLANS[who];
  return (
    <section className="section-pad bg-base-100" id="pricing">
      <div className="container-x">
        {heading && (
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="h-section">Simple pricing for students and tutors</h2>
            <p className="mt-3 text-muted">Start free. Upgrade when you need more room. Pay securely with Stripe and cancel any time.</p>
          </div>
        )}
        <div className="mx-auto mb-10 flex w-fit rounded-2xl border border-base-300 bg-base-200 p-1" role="tablist" aria-label="Choose plan audience">
          {["student", "tutor"].map((r) => (
            <button key={r} role="tab" aria-selected={who === r} onClick={() => setWho(r)} className={`rounded-xl px-6 py-2.5 text-sm font-semibold capitalize transition ${who === r ? "bg-primary text-primary-content shadow-sm" : "text-muted hover:text-base-content"}`}>{r === "student" ? "For students" : "For tutors"}</button>
          ))}
        </div>
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="card-surface flex flex-col p-8">
            <h3 className="h-card text-xl">Free</h3>
            <p className="mt-4"><span className="font-display text-5xl font-bold">$0</span><span className="text-muted"> forever</span></p>
            <ul className="mt-6 flex-1 space-y-3">{p.free.map((f) => <li key={f} className="flex gap-3 text-[15px]"><Check size={19} className="mt-0.5 shrink-0 text-mint" />{f}</li>)}</ul>
            <Link href="/sign-up" className="btn btn-outline mt-8 border-base-300 hover:border-primary hover:bg-tint hover:text-primary">Get started free</Link>
          </div>
          <div className="brand-gradient relative flex flex-col rounded-[1.25rem] p-8 text-white shadow-lift">
            <span className="absolute right-6 top-6 inline-flex items-center gap-1 rounded-full bg-amber px-3 py-1 text-xs font-bold text-[#14142b]"><Crown size={13} /> Most popular</span>
            <h3 className="h-card text-xl">Pro {who === "tutor" ? "Tutor" : "Student"}</h3>
            <p className="mt-4"><span className="font-display text-5xl font-bold">${p.price}</span><span className="text-white/80"> / month</span></p>
            <ul className="mt-6 flex-1 space-y-3">{p.pro.map((f) => <li key={f} className="flex gap-3 text-[15px]"><Check size={19} className="mt-0.5 shrink-0 text-amber" />{f}</li>)}</ul>
            <div className="mt-8"><SubscribeButton audience={who} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
