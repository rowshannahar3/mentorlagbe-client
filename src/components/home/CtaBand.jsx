import Link from "next/link";

export default function CtaBand() {
  return (
    <section className="container-x pb-[clamp(48px,7vw,96px)]">
      <div className="brand-gradient relative overflow-hidden rounded-[2rem] px-6 py-14 text-center text-white md:py-16">
        <span aria-hidden="true" className="absolute -right-10 -top-10 size-44 rounded-full bg-amber" />
        <span aria-hidden="true" className="absolute -bottom-16 -left-10 size-52 rounded-full bg-white/10" />
        <div className="relative">
          <h2 className="h-section mx-auto max-w-2xl">Ready to find your mentor, or become one?</h2>
          <p className="mx-auto mt-3 max-w-lg text-white/85">Join MentorLagbe for free. Students apply in minutes, tutors reach new batches every week.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/tuitions" className="btn border-white bg-white text-primary hover:bg-white/90">Browse Tuitions</Link>
            <Link href="/sign-up?role=tutor" className="btn btn-amber">Become a Mentor</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
