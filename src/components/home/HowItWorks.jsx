"use client";
import { ClipboardCheck, GraduationCap, Search, Send, UserPlus, Rocket, FilePlus2, Inbox } from "lucide-react";
import { useState } from "react";

const FLOWS = {
  student: [
    { Icon: UserPlus, t: "Create your account", d: "Sign up as a student in under a minute. It is free." },
    { Icon: Search, t: "Search and filter", d: "Filter by subject, class level, mode and fee to shortlist tutors." },
    { Icon: Send, t: "Apply for a tuition", d: "Share your phone, preferred schedule and a short note." },
    { Icon: GraduationCap, t: "Learn and grow", d: "Once the tutor accepts, start classes and leave a review." },
  ],
  tutor: [
    { Icon: UserPlus, t: "Register as a tutor", d: "Create your profile with a photo and a short bio." },
    { Icon: FilePlus2, t: "Post your tuition", d: "Add subject, fee, schedule and a banner. Admin reviews it." },
    { Icon: Inbox, t: "Review applicants", d: "See each student's details and accept or reject in one click." },
    { Icon: Rocket, t: "Grow your batch", d: "Upgrade to Pro for unlimited posts and a verified badge." },
  ],
};

export default function HowItWorks({ compact = false }) {
  const [who, setWho] = useState("student");
  return (
    <section className="section-pad" id="how-it-works">
      <div className="container-x">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="h-section">How MentorLagbe works</h2>
          <p className="mt-3 text-muted">Four clear steps, whether you are looking for a tutor or offering your own batch.</p>
        </div>
        <div className="mx-auto mb-12 flex w-fit rounded-2xl border border-base-300 bg-base-100 p-1" role="tablist" aria-label="Choose your path">
          {[["student", "I am a student"], ["tutor", "I am a tutor"]].map(([k, l]) => (
            <button key={k} role="tab" aria-selected={who === k} onClick={() => setWho(k)} className={`rounded-xl px-6 py-2.5 text-sm font-semibold transition ${who === k ? "bg-primary text-primary-content shadow-sm" : "text-muted hover:text-base-content"}`}>{l}</button>
          ))}
        </div>
        <ol className="relative grid gap-8 md:grid-cols-4">
          <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px border-t-2 border-dashed border-primary/30 md:block" />
          {FLOWS[who].map(({ Icon, t, d }, i) => (
            <li key={t} className="relative text-center">
              <span className="relative mx-auto grid size-16 place-items-center rounded-2xl border border-base-300 bg-base-100 text-primary shadow-card">
                <Icon size={26} strokeWidth={1.75} />
                <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-amber text-xs font-bold text-[#14142b]">{i + 1}</span>
              </span>
              <h3 className="h-card mt-5">{t}</h3>
              <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ol>
        {!compact && <p className="mt-12 flex items-center justify-center gap-2 text-sm text-muted"><ClipboardCheck size={17} className="text-mint" /> Every listing is approved by an admin before it appears publicly.</p>}
      </div>
    </section>
  );
}
