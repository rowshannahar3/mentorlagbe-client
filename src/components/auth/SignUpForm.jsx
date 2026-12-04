
"use client";

import { BookOpenCheck, GraduationCap, Mail, User } from "lucide-react";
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

const ROLES = [
  { value: "student", label: "Student", hint: "Find tutors and apply", Icon: GraduationCap },
  { value: "tutor", label: "Tutor", hint: "Post batches and teach", Icon: BookOpenCheck },
];

export default function SignUpForm() {
  const router = useRouter();
  const initialRole = useSearchParams().get("role") === "tutor" ? "tutor" : "student";

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: initialRole,
  });

  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();

    const er = {};

    if (form.name.trim().length < 2) {
      er.name = "Enter your full name.";
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      er.email = "Enter a valid email address.";
    }

    const password = form.password;

    if (password.length < 8) {
      er.password = "Password must be at least 8 characters.";
    } else if (!/[A-Z]/.test(password)) {
      er.password = "Include at least one uppercase letter.";
    } else if (!/[a-z]/.test(password)) {
      er.password = "Include at least one lowercase letter.";
    } else if (!/[0-9]/.test(password)) {
      er.password = "Include at least one number.";
    } else if (!/[^A-Za-z0-9]/.test(password)) {
      er.password = "Include at least one special character.";
    }

    setErrors(er);

    if (Object.keys(er).length) return;

    setBusy(true);

    const { error } = await authClient.signUp.email({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      role: form.role,
    });

    setBusy(false);

    if (error) {
      return toast.error(error.message || "Could not create your account.");
    }

    clearToken();

    toast.success(`Account created. Welcome, ${form.name.split(" ")[0]}!`);

    window.location.assign("/dashboard");
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join as a student or a tutor. It is free to start."
      panelEyebrow="Start in a minute"
      panelTitle="One platform for students, guardians and tutors."
    >
      <form onSubmit={submit} className="space-y-5" noValidate>
        <fieldset>
          <legend className="mb-1.5 text-sm font-semibold">
            I want to join as
          </legend>

          <div className="grid grid-cols-2 gap-3">
            {ROLES.map(({ value, label, hint, Icon }) => (
              <label
                key={value}
                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 transition ${
                  form.role === value
                    ? "border-primary bg-tint ring-1 ring-primary"
                    : "border-base-300 hover:border-primary/50"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={value}
                  checked={form.role === value}
                  onChange={set("role")}
                  className="sr-only"
                />

                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-base-100 text-primary">
                  <Icon size={20} />
                </span>

                <span>
                  <span className="block text-sm font-semibold">{label}</span>
                  <span className="block text-xs text-muted">{hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <Field label="Full name" error={errors.name}>
          <label className="input input-bordered flex w-full items-center gap-2.5">
            <User size={17} className="text-muted" />
            <input
              autoComplete="name"
              value={form.name}
              onChange={set("name")}
              placeholder="Your full name"
              className="grow"
            />
          </label>
        </Field>

        <Field label="Email" error={errors.email}>
          <label className="input input-bordered flex w-full items-center gap-2.5">
            <Mail size={17} className="text-muted" />
            <input
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={set("email")}
              placeholder="you@example.com"
              className="grow"
            />
          </label>
        </Field>

        <Field
          label="Password"
          error={errors.password}
          hint="Atleast 8 characters, including uppercase, lowercase, a number & a special character."
        >
          <PasswordInput
            autoComplete="new-password"
            value={form.password}
            onChange={set("password")}
            placeholder="Create a password"
          />
        </Field>

        <button className="btn btn-primary w-full" disabled={busy}>
          {busy && <Spinner />}
          Create account
        </button>
      </form>

      <GoogleButton />

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-semibold text-primary hover:underline"
        >
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
