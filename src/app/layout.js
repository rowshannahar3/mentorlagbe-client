import "@fontsource/bona-nova/400.css";
import "@fontsource/bona-nova/700.css";
import "@fontsource-variable/dm-sans/index.css";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata = {
  title: { default: "MentorLagbe: Tuition that finds you", template: "%s | MentorLagbe" },
  description: "Find verified tutors by subject, class level, mode and budget. Join batches or 1-on-1 mentorship, online or at home, across Bangladesh.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
