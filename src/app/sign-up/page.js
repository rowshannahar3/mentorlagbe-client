import { Suspense } from "react";
import SignUpForm from "@/components/auth/SignUpForm";

export const metadata = { title: "Sign Up" };
export default function Page() { return <Suspense><SignUpForm /></Suspense>; }
