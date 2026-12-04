"use client";
import { useState, useEffect } from "react";
import { CLASS_LEVELS, FORMATS, MODES, SUBJECTS } from "@/lib/constants";
import { Field, Spinner } from "../ui";
import ImageUploader from "./ImageUploader";

export const EMPTY_TUITION = { title: "", subject: "Mathematics", classLevel: "HSC", mode: "Online", format: "Batch", location: "", schedule: "", monthlyFee: "", daysPerWeek: 3, description: "", bannerImage: "" };

export function validateTuition(f) {
  const e = {};
  if (f.title.trim().length < 5) e.title = "Title must be at least 5 characters.";
  if (f.mode === "Offline" && !f.location.trim()) e.location = "Location is required for offline tuition.";
  if (!(Number(f.monthlyFee) >= 100)) e.monthlyFee = "Enter a monthly fee of at least ৳100.";
  if (!(Number(f.daysPerWeek) >= 1 && Number(f.daysPerWeek) <= 7)) e.daysPerWeek = "Choose 1 to 7 days.";
  if (f.description.trim().length < 30) e.description = "Describe the tuition in at least 30 characters.";
  return e;
}

/** Shared by "Post a Tuition" and "Edit tuition" */
export default function TuitionForm({ initial = EMPTY_TUITION, onSubmit, submitLabel, onChange, onCancel }) {
  const [f, setF] = useState({ ...EMPTY_TUITION, ...initial });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => update({ [k]: e.target.value });
    const update = (patch) => setF((prev) => ({ ...prev, ...patch }));
  // Tell the parent (live preview) about changes after render, never during it.
  useEffect(() => { onChange?.(f); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [f]);
  async function submit(e) {
    e.preventDefault();
    const er = validateTuition(f);
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    try { await onSubmit({ ...f, monthlyFee: Number(f.monthlyFee), daysPerWeek: Number(f.daysPerWeek) }); } finally { setBusy(false); }
  }
  const input = "input input-bordered w-full";

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <Field label="Title" error={errors.title}><input className={input} value={f.title} onChange={set("title")} placeholder="e.g. HSC Physics Complete Batch" maxLength={120} /></Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Subject"><select className="select select-bordered w-full" value={f.subject} onChange={set("subject")}>{SUBJECTS.map((s) => <option key={s.name}>{s.name}</option>)}</select></Field>
        <Field label="Class level"><select className="select select-bordered w-full" value={f.classLevel} onChange={set("classLevel")}>{CLASS_LEVELS.map((c) => <option key={c}>{c}</option>)}</select></Field>
        <Field label="Mode"><select className="select select-bordered w-full" value={f.mode} onChange={set("mode")}>{MODES.map((m) => <option key={m}>{m}</option>)}</select></Field>
        <Field label="Format"><select className="select select-bordered w-full" value={f.format} onChange={set("format")}>{FORMATS.map((m) => <option key={m}>{m}</option>)}</select></Field>
        <Field label={f.mode === "Online" ? "Location (optional)" : "Location"} error={errors.location}><input className={input} value={f.location} onChange={set("location")} placeholder={f.mode === "Online" ? "Online" : "e.g. Khulshi, Chattogram"} /></Field>
        <Field label="Schedule" hint="Days and time students should expect."><input className={input} value={f.schedule} onChange={set("schedule")} placeholder="Sat, Mon, Wed · 8:00 PM" /></Field>
        <Field label="Monthly fee (৳)" error={errors.monthlyFee}><input className={input} type="number" min="100" value={f.monthlyFee} onChange={set("monthlyFee")} placeholder="2000" /></Field>
        <Field label="Days per week" error={errors.daysPerWeek}><input className={input} type="number" min="1" max="7" value={f.daysPerWeek} onChange={set("daysPerWeek")} /></Field>
      </div>
      <Field label="Description" error={errors.description} hint="What will students learn, and how are classes run?"><textarea className="textarea textarea-bordered w-full" rows={5} value={f.description} onChange={set("description")} /></Field>
      <div><p className="mb-1.5 text-sm font-semibold">Banner image</p><ImageUploader value={f.bannerImage} onChange={(url) => update({ bannerImage: url })} label="Upload banner" /></div>
      <div className="flex justify-end gap-3">
        {onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>}
        <button className="btn btn-primary" disabled={busy}>{busy && <Spinner />} {submitLabel}</button>
      </div>
    </form>
  );
}
