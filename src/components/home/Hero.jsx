"use client";
import { ArrowRight, BadgeCheck, CalendarDays, FlaskConical, Languages, Calculator, Atom, BookOpenText, Globe, MapPin, Search, Star, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { fee } from "@/lib/constants";

/* Five real-looking listings. Each card shows different, accurate detail:
   mode chip + format chip, subject, level, schedule, fee and tutor rating. */
const CARDS = [
  { subject: "Chemistry", title: "Organic & Physical", level: "HSC", mode: "Online", format: "Batch", schedule: "Sun, Tue, Thu · 9 PM", fee: 2200, tutor: "Nusrat J.", rating: 4.9, Icon: FlaskConical, tint: "bg-[#e7ecff] dark:bg-[#232a5c]", rot: "md:-rotate-[9deg] md:translate-y-14" },
  { subject: "English", title: "Spoken English", level: "Class 9–10", mode: "Offline", format: "Batch", schedule: "Khulshi · Sat, Mon, Wed", fee: 1400, tutor: "Farhana A.", rating: 4.8, Icon: Languages, tint: "bg-[#ffe9e2] dark:bg-[#4a2a2a]", rot: "md:-rotate-[4.5deg] md:translate-y-5" },
  { subject: "Mathematics", title: "Class 9 Math Foundation", level: "Class 9", mode: "Online", format: "Batch", schedule: "Sat, Mon, Wed · 8 PM", fee: 1800, tutor: "Imran H.", rating: 4.9, Icon: Calculator, tint: "bg-[#ece9ff] dark:bg-[#2e2a66]", rot: "md:z-10", center: true },
  { subject: "Physics", title: "HSC 1st Paper", level: "HSC", mode: "Online", format: "Batch", schedule: "Sat, Mon, Wed · 8 PM", fee: 2500, tutor: "Tanvir H.", rating: 5.0, Icon: Atom, tint: "bg-[#dcf6ec] dark:bg-[#12392f]", rot: "md:rotate-[4.5deg] md:translate-y-5" },
  { subject: "Quran", title: "Tajweed for Beginners", level: "Any level", mode: "Online", format: "1-on-1", schedule: "Daily · After Asr", fee: 1500, tutor: "Hafez A.", rating: 4.9, Icon: BookOpenText, tint: "bg-[#fff1d6] dark:bg-[#4a3a14]", rot: "md:rotate-[9deg] md:translate-y-14" },
];

/* Flips `shown` to true once the element scrolls into view (instantly if the user prefers reduced motion). */
function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, shown];
}

function HeroCard({ c, shown, delay = 0 }) {
  return (
    <div
      className={`reveal-card relative shrink-0 snap-center hover:z-20 ${c.center ? "md:z-10" : ""}`}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(120px)",
        transitionDelay: shown ? `${delay}ms` : "0ms",
      }}
    >
      <Link
        href={`/tuitions?subject=${encodeURIComponent(c.subject)}`}
        className={`group relative flex w-[240px] flex-col rounded-[28px] border border-white/70 p-4 shadow-lift transition-transform duration-300 md:w-[212px] md:mx-1.5 md:hover:!rotate-0 md:hover:-translate-y-2 dark:border-white/10 ${c.tint} ${c.rot} ${c.center ? "md:w-[244px]" : ""}`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-[#14142b] dark:bg-white/15 dark:text-white">
            {c.mode === "Online" ? <Globe size={12} /> : <MapPin size={12} />} {c.mode}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-[#14142b] dark:bg-white/15 dark:text-white">
            <Users size={12} /> {c.format}
          </span>
        </div>
        <div className="my-5 grid place-items-center">
          <span className="grid size-20 place-items-center rounded-3xl bg-white shadow-card dark:bg-[#1a1833]">
            <c.Icon size={38} strokeWidth={1.6} className="text-primary" />
          </span>
        </div>
        <p className="text-xs font-semibold text-muted">{c.subject} · {c.level}</p>
        <h3 className="font-display text-[1.15rem] font-bold leading-snug text-[#14142b] dark:text-white">{c.title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted"><CalendarDays size={13} /> {c.schedule}</p>
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/85 py-2 pl-3.5 pr-2 dark:bg-[#1a1833]/90">
          <div>
            <p className="text-[15px] font-bold leading-tight text-[#14142b] dark:text-white">{fee(c.fee)}<span className="text-xs font-medium text-muted">/mo</span></p>
            <p className="flex items-center gap-1 text-[11px] text-muted"><Star size={11} className="fill-amber text-amber" /> {c.rating} · {c.tutor}</p>
          </div>
          <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-content transition group-hover:translate-x-0.5"><ArrowRight size={17} /></span>
        </div>
      </Link>
    </div>
  );
}

export default function Hero() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [mode, setMode] = useState("All");
  const [fanRef, shown] = useReveal();

  function submit(e) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (q.trim()) p.set("search", q.trim());
    if (mode !== "All") p.set("mode", mode);
    router.push(`/tuitions${p.toString() ? `?${p}` : ""}`);
  }

  return (
    <section className="relative isolate overflow-hidden pt-[72px]">
      {/* Concentric rings + roaming balls: pure shapes, no images */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-base-100 via-base-200 to-base-200 dark:from-base-200 dark:via-base-200 dark:to-base-200" />
        {[1500, 1120, 760].map((s, i) => (
          <div key={s} className="absolute left-1/2 rounded-full border border-primary/10" style={{ width: s, height: s, top: 360 + i * 130, transform: "translateX(-50%)", background: `radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--color-primary) ${7 + i * 4}%, transparent), transparent 70%)` }} />
        ))}
        <div className="roam-a absolute right-[8%] top-[150px] hidden size-14 rounded-full bg-amber/90 blur-[1px] md:block" />
        <div className="roam-d absolute right-[15%] top-[250px] hidden size-9 rounded-full bg-mint/80 md:block" />
        <div className="roam-b absolute left-[6%] top-[230px] hidden size-10 rounded-full bg-coral/80 md:block" />
        <div className="roam-c absolute left-[11%] top-[120px] hidden size-5 rounded-full bg-primary/60 md:block" />
      </div>

      <div className="container-x pt-14 text-center md:pt-20">
        <span className="rise inline-flex items-center gap-2 rounded-full border border-base-300 bg-base-100/80 px-4 py-1.5 text-sm font-semibold backdrop-blur">
          <BadgeCheck size={16} className="text-primary" /> Verified mentors · Online and in-person
        </span>
        <h1 className="h-display rise mx-auto mt-6 max-w-3xl" style={{ animationDelay: "60ms" }}>
          Better learning starts with the <span className="text-primary">right mentors</span>
        </h1>
        <p className="rise mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg" style={{ animationDelay: "120ms" }}>
          Find a tutor by subject, class level and budget. Join a batch or book 1-on-1 mentorship, with fees and tutor profiles shown up front.
        </p>

        <div className="rise mx-auto mt-9 flex max-w-3xl flex-col gap-3 sm:flex-row" style={{ animationDelay: "180ms" }}>
          <form onSubmit={submit} className="card-surface flex flex-1 flex-col gap-2 p-2 sm:flex-row sm:items-center" role="search">
            <label className="flex flex-1 items-center gap-2.5 px-3">
              <Search size={19} className="text-muted" />
              <span className="sr-only">Search subject or tuition title</span>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Physics, IELTS, Quran…" className="h-11 w-full bg-transparent text-[15px] outline-none placeholder:text-muted" />
            </label>
            <label className="sm:border-l sm:border-base-300 sm:pl-2">
              <span className="sr-only">Mode</span>
              <select value={mode} onChange={(e) => setMode(e.target.value)} className="h-11 w-full cursor-pointer rounded-xl bg-transparent px-3 text-[15px] font-medium outline-none sm:w-36">
                <option value="All">Any mode</option><option>Online</option><option>Offline</option>
              </select>
            </label>
            <button type="submit" className="btn btn-primary">Find a Mentor <ArrowRight size={18} /></button>
          </form>
          <Link href="/sign-up?role=tutor" className="btn btn-amber h-[62px] rounded-2xl px-6">Become a Mentor <ArrowRight size={18} /></Link>
        </div>
      </div>

      {/* Fan of listing cards: scrolls sideways on phones, fans out on desktop and is cropped by the section edge */}
      <div ref={fanRef} className="relative mx-auto mt-14 max-w-[1200px]">
        <span className="absolute left-[14%] top-0 z-20 hidden -rotate-6 rounded-xl rounded-bl-sm bg-primary px-3 py-1.5 text-xs font-bold text-primary-content shadow-lift md:block">10k+ Tuitions</span>
        <span className="absolute right-[14%] top-0 z-20 hidden rotate-6 rounded-xl rounded-br-sm bg-mint px-3 py-1.5 text-xs font-bold text-[#14142b] shadow-lift md:block">5k+ Mentors</span>
        <div className="flex snap-x gap-4 overflow-x-auto px-6 pb-10 pt-6 md:h-[430px] md:snap-none md:justify-center md:gap-0 md:overflow-visible md:px-0 md:pb-0 md:pt-10" style={{ scrollbarWidth: "none" }}>
          {CARDS.map((c, i) => (
            <HeroCard key={c.subject} c={c} shown={shown} delay={120 + Math.abs(i - 2) * 140} />
          ))}
        </div>
      </div>
    </section>
  );
}