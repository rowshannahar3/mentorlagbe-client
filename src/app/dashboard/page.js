import { PageSpinner } from "@/components/ui";

// The dashboard shell redirects to /dashboard/<role> as soon as the user's role is known.
export default function Page() {
  return <PageSpinner label="Opening your dashboard" />;
}
