"use client";
import { authClient } from "@/lib/auth-client";

/** Rendered only when NEXT_PUBLIC_GOOGLE_ENABLED=true (server must have Google keys) */
export default function GoogleButton({ next = "/dashboard" }) {
  if (process.env.NEXT_PUBLIC_GOOGLE_ENABLED !== "true") return null;
  return (
    <>
      <div className="my-6 flex items-center gap-3 text-sm text-muted"><span className="h-px flex-1 bg-base-300" />or continue with<span className="h-px flex-1 bg-base-300" /></div>
      <button type="button" className="btn btn-outline w-full border-base-300" onClick={() => authClient.signIn.social({ provider: "google", callbackURL: next })}>
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true"><path fill="#4285F4" d="M23 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h6.2a5.3 5.3 0 01-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.4z" /><path fill="#34A853" d="M12 23.5c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3A11.5 11.5 0 0012 23.5z" /><path fill="#FBBC05" d="M5.6 14.2a6.9 6.9 0 010-4.4v-3H1.8a11.5 11.5 0 000 10.4z" /><path fill="#EA4335" d="M12 5.4c1.7 0 3.2.6 4.4 1.7l3.3-3.3A11.5 11.5 0 001.8 6.8l3.8 3C6.5 7.4 9 5.4 12 5.4z" /></svg>
        Continue with Google
      </button>
    </>
  );
}
