import { ArrowRight, CalendarDays, GraduationCap } from "lucide-react";
import Link from "next/link";
import { bannerColors, fee, subjectIcon } from "@/lib/constants";
import { Avatar, ModeTag, Rating, VerifiedMark } from "./ui";

/** Uploaded banner, or a generated brand-colour banner when the tutor has not uploaded one */
export function TuitionBanner({ tuition, className = "" }) {
  const [from, to] = bannerColors(tuition.subject);
  const Icon = subjectIcon(tuition.subject);
  if (tuition.bannerImage) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={tuition.bannerImage} alt={`${tuition.title} banner`} className={`size-full object-cover ${className}`} />;
  }
  return (
    <div className={`relative size-full overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${from}, ${to})` }} role="img" aria-label={`${tuition.subject} tuition banner`}>
      <span className="absolute -right-8 -top-10 size-40 rounded-full bg-white/15" />
      <span className="absolute -bottom-12 left-6 size-32 rounded-full bg-black/10" />
      <span className="absolute bottom-5 right-6 size-3 rounded-full bg-amber" />
      <Icon className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 text-white/90" strokeWidth={1.4} />
    </div>
  );
}

export default function TuitionCard({ t }) {
  return (
    <article className="card-surface hover-lift flex h-full flex-col overflow-hidden">
      <div className="relative aspect-video">
        <TuitionBanner tuition={t} />
        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-primary shadow-sm">{t.subject}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <ModeTag mode={t.mode} />
          <span className="text-xs font-semibold text-muted">{t.format || "Batch"}</span>
        </div>
        <h3 className="h-card mt-3 line-clamp-2 min-h-[3.15rem]">{t.title}</h3>
        <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5"><GraduationCap size={15} /> {t.classLevel}</span>
          <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} /> {t.daysPerWeek} days/week</span>
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-base-300 pt-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <Avatar name={t.tutorName} src={t.tutorImage} size={34} />
            <div className="min-w-0">
              <p className="flex items-center gap-1 truncate text-sm font-semibold">{t.tutorName} {t.tutorVerified && <VerifiedMark />}</p>
              <Rating value={t.rating} count={t.reviewCount} />
            </div>
          </div>
          <p className="shrink-0 text-right"><span className="text-lg font-bold">{fee(t.monthlyFee)}</span><span className="block text-xs text-muted">per month</span></p>
        </div>
        <Link href={`/tuitions/${t._id}`} className="btn btn-primary mt-5 w-full">View Details <ArrowRight size={17} /></Link>
      </div>
    </article>
  );
}
