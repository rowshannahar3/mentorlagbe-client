import { Suspense } from "react";
import SignInForm from "@/components/auth/SignInForm";

export const metadata = { title: "Sign In" };
export default function Page() { return <Suspense><SignInForm /></Suspense>; }
