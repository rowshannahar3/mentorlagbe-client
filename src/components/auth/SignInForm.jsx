"use client";
import { Mail } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { clearToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { Field, Spinner } from "../ui";
import AuthShell from "./AuthShell";
import GoogleButton from "./GoogleButton";
import PasswordInput from "./PasswordInput";


export default function SignInForm() {
  const router = useRouter();
  const next = useSearchParams().get("next") || "/dashboard";
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email address.";
    if (!form.password) er.password = "Enter your password.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    const { error } = await authClient.signIn.email({ email: form.email.trim(), password: form.password });
    setBusy(false);
    if (error) return toast.error(error.message || "Incorrect email or password.");
    clearToken();
    toast.success("Welcome back!");
    window.location.assign(next);
  }

  return (
    <AuthShell title="Log in" subtitle="Access your applications, tuitions and dashboard anytime, anywhere." panelEyebrow="Welcome back" panelTitle="Pick up where you left off. Your next class is waiting.">
      <form onSubmit={submit} className="space-y-5" noValidate>
        <Field label="Your email" error={errors.email}>
          <label className="input input-bordered flex w-full items-center gap-2.5"><Mail size={17} className="text-muted" /><input type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="grow" /></label>
        </Field>
        <Field label="Password" error={errors.password}><PasswordInput autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></Field>
        <button className="btn btn-primary w-full" disabled={busy}>{busy && <Spinner />} Log in</button>
      </form>
      <GoogleButton next={next} />
      <p className="mt-6 text-center text-sm text-muted">New to MentorLagbe? <Link href="/sign-up" className="font-semibold text-primary hover:underline">Create an account</Link></p>
    </AuthShell>
  );
}
