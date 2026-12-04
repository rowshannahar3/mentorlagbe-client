import Link from "next/link";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <div className="mb-8 flex justify-center"><Logo /></div>
        <p className="font-display text-8xl font-bold text-primary">404</p>
        <h1 className="h-section mt-2">We could not find that page</h1>
        <p className="mx-auto mt-3 max-w-sm text-muted">The link may be broken or the page may have moved. Head back home and try again.</p>
        <Link href="/" className="btn btn-primary mt-8">Back to Home</Link>
      </div>
    </div>
  );
}
