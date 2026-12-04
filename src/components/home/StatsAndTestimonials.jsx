"use client";
import { Quote, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import { SUBJECTS } from "@/lib/constants";
import { useApi } from "@/lib/hooks";
import { Avatar } from "../ui";

function Counter({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 900);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n.toLocaleString()}</span>;
}

const TESTIMONIALS = [
  { name: "Maliha Rahman", role: "HSC student, Chattogram", text: "I filtered by subject and fee, applied in two minutes, and my chemistry tutor replied the same evening. Seeing the schedule before applying saved me a lot of back and forth." },
  { name: "Mrs. Shirin Akter", role: "Parent, Dhaka", text: "The verified badge and clear monthly fee gave me confidence. I could read the tutor's profile and reviews before letting my son join the batch." },
  { name: "Imran Hossain", role: "Mathematics tutor", text: "Posting a batch and managing applicants from one dashboard is simple. I accept students directly and no longer chase messages across different apps." },
];

export default function StatsAndTestimonials() {
  const { data } = useApi(() => api("/tuitions/meta"));
  const s = data?.stats;
  const counts = Object.fromEntries((data?.subjects || []).map((x) => [x.name, x.count]));
  const stats = [["Tutors", s?.tutors], ["Students", s?.students], ["Live tuitions", s?.tuitions], ["Cities", s?.cities]];

  return (
    <>
      <section className="section-pad bg-base-100">
        <div className="container-x">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="h-section">Popular subjects</h2>
            <p className="mt-3 text-muted">Pick a subject and see the tutors teaching it right now.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {SUBJECTS.slice(0, 8).map((sub) => (
              <Link key={sub.name} href={`/tuitions?subject=${encodeURIComponent(sub.name)}`} className="card-surface hover-lift flex items-center gap-3 p-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-tint text-primary"><sub.icon size={24} strokeWidth={1.75} /></span>
                <span className="min-w-0"><span className="block truncate font-semibold">{sub.name}</span><span className="text-xs text-muted">{counts[sub.name] ? `${counts[sub.name]} tuitions` : "Browse tutors"}</span></span>
              </Link>
            ))}
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-6 rounded-[1.5rem] border border-base-300 bg-base-200 p-8 text-center md:grid-cols-4">
            {stats.map(([label, val]) => (
              <div key={label}><dd className="font-display text-4xl font-bold text-primary">{val == null ? "–" : <Counter to={val} />}</dd><dt className="mt-1 text-sm font-medium text-muted">{label}</dt></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <h2 className="h-section mx-auto mb-10 max-w-2xl text-center">What students, parents and tutors say</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="card-surface flex flex-col p-7">
                <Quote size={28} className="text-primary/40" />
                <div className="mt-3 flex gap-0.5" aria-label="5 out of 5 stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} className="fill-amber text-amber" />)}</div>
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed">{t.text}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-base-300 pt-5"><Avatar name={t.name} size={42} /><span><span className="block text-sm font-semibold">{t.name}</span><span className="text-xs text-muted">{t.role}</span></span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
