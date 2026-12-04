"use client";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

export default function Providers({ children }) {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem value={{ light: "mentorlight", dark: "mentordark" }} disableTransitionOnChange>
      {children}
      <Toaster position="top-right" duration={4000} richColors closeButton />
    </ThemeProvider>
  );
}
