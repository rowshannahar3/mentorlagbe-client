"use client";
import { useState } from "react";
import { toast } from "sonner";
import ImageUploader from "@/components/dashboard/ImageUploader";
import { useMe } from "@/components/dashboard/DashboardShell";
import { PageHeader } from "@/components/dashboard/parts";
import { Field, PlanBadge, RoleBadge, Spinner } from "@/components/ui";
import { api } from "@/lib/api";

export default function Page() {
  const { me, reloadMe } = useMe();
  const [f, setF] = useState({ name: me.name || "", phone: me.phone || "", bio: me.bio || "", image: me.image || "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = "Name must be at least 2 characters.";
    if (f.phone && !/^[+\d][\d\s-]{6,17}$/.test(f.phone.trim())) er.phone = "Enter a valid phone number.";
    if (f.bio.length > 300) er.bio = "Bio must be 300 characters or fewer.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    try { await api("/users/me", { method: "PATCH", auth: true, body: f }); toast.success("Profile updated"); reloadMe(); }
    catch (err) { toast.error(err.message); } finally { setBusy(false); }
  }

  return (
    <div className="max-w-3xl">
      <PageHeader title="Update profile" text="Your name, photo and bio are shown to tutors and students you interact with." />
      <form onSubmit={submit} className="card-surface space-y-6 p-6 sm:p-8" noValidate>
        <div className="flex flex-wrap items-center gap-6">
          <ImageUploader round value={f.image} onChange={(url) => setF((p) => ({ ...p, image: url }))} label="Photo" />
          <div><div className="flex gap-2"><RoleBadge role={me.role} /><PlanBadge plan={me.plan} /></div><p className="mt-2 text-sm text-muted">Upload a square photo up to 5 MB.</p></div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" error={errors.name}><input className="input input-bordered w-full" value={f.name} onChange={set("name")} /></Field>
          <Field label="Phone" error={errors.phone}><input className="input input-bordered w-full" value={f.phone} onChange={set("phone")} placeholder="01711000000" inputMode="tel" /></Field>
        </div>
        <Field label="Email" hint="Email cannot be changed."><input className="input input-bordered w-full" value={me.email} readOnly disabled /></Field>
        <Field label="Bio" error={errors.bio} hint={`${f.bio.length}/300`}><textarea className="textarea textarea-bordered w-full" rows={4} value={f.bio} onChange={set("bio")} /></Field>
        <div className="flex justify-end"><button className="btn btn-primary" disabled={busy}>{busy && <Spinner />} Save changes</button></div>
      </form>
    </div>
  );
}
