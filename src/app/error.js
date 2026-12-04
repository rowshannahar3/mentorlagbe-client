"use client";
import Link from "next/link";

export default function Error({ error, reset }) {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-display text-7xl font-bold text-rose">Oops</p>
        <h1 className="h-section mt-2">Something went wrong</h1>
        <p className="mx-auto mt-3 max-w-sm text-muted">{error?.message || "An unexpected error occurred."} You can try again or go back home.</p>
        <div className="mt-8 flex justify-center gap-3"><button onClick={reset} className="btn btn-primary">Try again</button><Link href="/" className="btn btn-outline">Back to Home</Link></div>
      </div>
    </div>
  );
}
