"use client";
import { ArrowLeft, Bookmark, CalendarDays, CheckCircle2, Clock, GraduationCap, Info, Lock, MapPin, Star } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { fee, shortDate } from "@/lib/constants";
import { useSession } from "@/lib/auth-client";
import { useApi } from "@/lib/hooks";
import { TuitionBanner } from "../TuitionCard";
import { Avatar, Field, Modal, ModeTag, Rating, Spinner, VerifiedMark } from "../ui";

function ApplyModal({ open, onClose, tuition, onDone }) {
  const [form, setForm] = useState({ studentPhone: "", preferredSchedule: "", studentNote: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (!/^[+\d][\d\s-]{6,17}$/.test(form.studentPhone.trim())) er.studentPhone = "Enter a valid phone number, e.g. 01711000000.";
    if (form.preferredSchedule.trim().length < 3) er.preferredSchedule = "Tell the tutor when you are free.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    try {
      await api("/applications", { method: "POST", auth: true, body: { tuitionId: tuition._id, ...form } });
      toast.success("Application sent. The tutor will review it soon.");
      onDone();
    } catch (err) {
      toast.error(err.message);
      if (err.status === 409) onDone();
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Apply for this tuition">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <p className="rounded-xl bg-tint p-3 text-sm"><strong>{tuition.title}</strong><br />{fee(tuition.monthlyFee)} per month with {tuition.tutorName}</p>
        <Field label="Phone number" error={errors.studentPhone}><input className="input input-bordered w-full" value={form.studentPhone} onChange={set("studentPhone")} placeholder="01711000000" inputMode="tel" /></Field>
        <Field label="Preferred schedule" error={errors.preferredSchedule}><input className="input input-bordered w-full" value={form.preferredSchedule} onChange={set("preferredSchedule")} placeholder="e.g. Evenings after 6 PM" /></Field>
        <Field label="Learning note (optional)" hint="Goals, weak topics or exam dates help the tutor prepare."><textarea className="textarea textarea-bordered w-full" rows={3} maxLength={500} value={form.studentNote} onChange={set("studentNote")} /></Field>
        <div className="modal-action"><button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={busy}>{busy && <Spinner />} Send application</button></div>
      </form>
    </Modal>
  );
}

export default function TuitionDetails() {
  const { id } = useParams();
  const { data: session, isPending } = useSession();
  const role = session?.user?.role || "student";
  const { data: t, loading, error } = useApi(() => api(`/tuitions/${id}`), [id]);
  const [applied, setApplied] = useState(false);
  const [modal, setModal] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!session || role !== "student") return;
    api(`/applications/status/${id}`, { auth: true }).then((r) => setApplied(r.applied)).catch(() => {});
    api("/users/me", { auth: true }).then((m) => setSaved((m.bookmarks || []).includes(id))).catch(() => {});
  }, [session, role, id]);

  async function toggleSave() {
    try {
      const r = await api(`/users/me/bookmarks/${id}`, { method: "POST", auth: true });
      setSaved(r.bookmarked);
      toast.success(r.message);
    } catch (e) { toast.error(e.message); }
  }

  if (loading) return <div className="container-x pt-32"><div className="skeleton h-72 w-full" /><div className="skeleton mt-6 h-10 w-1/2" /><div className="skeleton mt-4 h-40 w-full" /></div>;
  if (error) return (
    <div className="container-x grid min-h-[70vh] place-items-center pt-24 text-center">
      <div><h1 className="h-section">This tuition is not available</h1><p className="mt-2 text-muted">{error}</p><Link href="/tuitions" className="btn btn-primary mt-6">Browse tuitions</Link></div>
    </div>
  );

  const facts = [
    { Icon: GraduationCap, l: "Class level", v: t.classLevel },
    { Icon: CalendarDays, l: "Days per week", v: `${t.daysPerWeek} days` },
    { Icon: Clock, l: "Schedule", v: t.schedule || "Agreed with tutor" },
    { Icon: MapPin, l: "Location", v: t.mode === "Online" ? "Online (live classes)" : t.location },
  ];

  let action;
  if (isPending) action = <div className="skeleton h-12 w-full" />;
  else if (!session) action = <Link href={`/sign-in?next=/tuitions/${id}`} className="btn btn-primary w-full">Sign in as a student to apply</Link>;
  else if (role !== "student") action = (<><button className="btn w-full" disabled>Apply for Tuition</button><p className="mt-3 flex items-start gap-2 text-sm text-muted"><Info size={16} className="mt-0.5 shrink-0" /> Only student accounts can apply. You are signed in as a {role}.</p></>);
  else if (applied) action = <button className="btn w-full" disabled><CheckCircle2 size={18} className="text-mint" /> Already applied</button>;
  else action = <button className="btn btn-primary w-full" onClick={() => setModal(true)}>Apply for Tuition</button>;

  return (
    <div className="container-x pb-20 pt-28">
      <Link href="/tuitions" className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-primary"><ArrowLeft size={16} /> Back to tuitions</Link>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="aspect-[16/7] overflow-hidden rounded-3xl"><TuitionBanner tuition={t} /></div>
          <div className="mt-6 flex flex-wrap items-center gap-2"><span className="rounded-full bg-tint px-3 py-1 text-xs font-bold text-primary">{t.subject}</span><ModeTag mode={t.mode} /><span className="rounded-full bg-base-300 px-3 py-1 text-xs font-semibold">{t.format || "Batch"}</span></div>
          <h1 className="h-section mt-3">{t.title}</h1>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {facts.map(({ Icon, l, v }) => (<div key={l} className="card-surface p-4"><Icon size={18} className="text-primary" /><p className="mt-2 text-xs text-muted">{l}</p><p className="text-sm font-semibold">{v}</p></div>))}
          </div>
          <h2 className="h-card mt-10 text-xl">About this tuition</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-muted">{t.description}</p>

          <h2 className="h-card mt-10 text-xl">Reviews</h2>
          {t.reviews?.length ? (
            <ul className="mt-4 space-y-3">{t.reviews.map((r, i) => (<li key={i} className="card-surface p-5"><div className="flex items-center justify-between"><span className="font-semibold">{r.studentName}</span><span className="flex gap-0.5">{Array.from({ length: r.rating }).map((_, k) => <Star key={k} size={14} className="fill-amber text-amber" />)}</span></div>{r.comment && <p className="mt-2 text-sm text-muted">{r.comment}</p>}</li>))}</ul>
          ) : <p className="mt-3 text-sm text-muted">No reviews yet. Accepted students can leave one from their dashboard.</p>}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="card-surface p-6">
            <p className="text-sm text-muted">Monthly fee</p>
            <p className="font-display text-4xl font-bold">{fee(t.monthlyFee)}</p>
            <div className="mt-5">{action}</div>
            {session && role === "student" && (
              <button onClick={toggleSave} className="btn btn-ghost mt-2 w-full"><Bookmark size={17} className={saved ? "fill-primary text-primary" : ""} /> {saved ? "Saved" : "Save for later"}</button>
            )}
            {!session && !isPending && <p className="mt-3 flex items-center gap-2 text-xs text-muted"><Lock size={13} /> Your details are shared only with this tutor.</p>}
          </div>
          <div className="card-surface p-6">
            <h2 className="font-semibold">Your tutor</h2>
            <div className="mt-4 flex items-center gap-3">
              <Avatar name={t.tutor.name} src={t.tutor.image} size={56} />
              <div><p className="flex items-center gap-1.5 font-semibold">{t.tutor.name} {t.tutor.verified && <VerifiedMark />}</p><Rating value={t.rating} count={t.reviewCount} /></div>
            </div>
            {t.tutor.bio && <p className="mt-4 text-sm leading-relaxed text-muted">{t.tutor.bio}</p>}
            <p className="mt-4 text-xs text-muted">{t.tutor.activeListings} active listing{t.tutor.activeListings === 1 ? "" : "s"}{t.tutor.since ? ` · Member since ${shortDate(t.tutor.since)}` : ""}</p>
          </div>
        </aside>
      </div>
      <ApplyModal open={modal} onClose={() => setModal(false)} tuition={t} onDone={() => { setModal(false); setApplied(true); }} />
    </div>
  );
}
