"use client";
import { Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";

export default function PasswordInput({ value, onChange, placeholder = "Enter your password", autoComplete }) {
  const [show, setShow] = useState(false);
  return (
    <div className="input input-bordered flex w-full items-center gap-2.5">
      <Lock size={17} className="text-muted" />
      <input type={show ? "text" : "password"} value={value} onChange={onChange} placeholder={placeholder} autoComplete={autoComplete} className="grow" />
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="text-muted hover:text-base-content">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
    </div>
  );
}
