import Link from "next/link";
import { SUBJECTS } from "@/lib/constants";

/** Muted icon + name strip with faded edges, in the "trusted by" logo-strip format */
export default function SubjectMarquee() {
  const loop = [...SUBJECTS, ...SUBJECTS];
  return (
    <section className="border-y border-base-300/70 bg-base-100 py-10" aria-label="Subjects taught on MentorLagbe">
      <p className="mb-7 text-center text-sm font-medium text-muted">Mentors teach everything from school curriculum to Quran, IELTS and coding</p>
      <div className="marquee-mask overflow-hidden">
        <ul className="marquee-track flex items-center gap-14 pr-14">
          {loop.map((s, i) => (
            <li key={`${s.name}-${i}`} aria-hidden={i >= SUBJECTS.length ? "true" : undefined}>
              <Link href={`/tuitions?subject=${encodeURIComponent(s.name)}`} tabIndex={i >= SUBJECTS.length ? -1 : 0} className="flex items-center gap-2.5 whitespace-nowrap text-[1.2rem] font-bold text-muted/70 transition-colors hover:text-primary">
                <s.icon size={24} strokeWidth={1.9} /> {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
