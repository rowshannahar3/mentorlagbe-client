import { BadgeCheck, HeartHandshake, ShieldCheck } from "lucide-react";
import CtaBand from "@/components/home/CtaBand";
import HowItWorks from "@/components/home/HowItWorks";

export const metadata = { title: "How It Works" };

const TRUST = [
  { Icon: ShieldCheck, t: "Admin-approved listings", d: "Every tuition is checked by our team before it appears on the public page." },
  { Icon: BadgeCheck, t: "Verified tutors", d: "Pro tutors carry a verified badge, and accepted students can leave honest reviews." },
  { Icon: HeartHandshake, t: "Clear fees, simple booking", d: "See the monthly fee, schedule and mode first, then apply with one short form." },
];

export default function Page() {
  return (
    <>
      <section className="px-6 pb-6 pt-36 text-center">
        <h1 className="h-display mx-auto max-w-3xl">Tuition that finds you</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">MentorLagbe connects students and guardians with qualified tutors, and gives tutors one calm place to manage their batches.</p>
      </section>
      <HowItWorks compact />
      <section className="section-pad bg-base-100">
        <div className="container-x">
          <h2 className="h-section mb-10 text-center">Why families trust MentorLagbe</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {TRUST.map(({ Icon, t, d }) => (<div key={t} className="card-surface p-7"><span className="grid size-12 place-items-center rounded-xl bg-tint text-primary"><Icon size={24} strokeWidth={1.75} /></span><h3 className="h-card mt-5">{t}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{d}</p></div>))}
          </div>
        </div>
      </section>
      <div className="pt-16"><CtaBand /></div>
    </>
  );
}
