import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";

const XLogo = (p) => (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>);
const Facebook = (p) => (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21z" /></svg>);
const LinkedIn = (p) => (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d="M6.9 8.9H3.7V20h3.2zM5.3 4a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8zM20.3 20v-6.1c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5.9-2.9 1.6V8.9h-3.2V20h3.2v-6.2c0-1.6.8-2.5 2.1-2.5s2 .9 2 2.5V20z" /></svg>);

const links = [
  { href: "/", label: "Home" },
  { href: "/tuitions", label: "Browse Tuitions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "How It Works" },
];

export default function Footer() {
  return (
    <footer className="bg-midnight text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo onDark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">Tuition that finds you. Verified mentors, clear fees and simple booking for students and guardians across Bangladesh.</p>
          <div className="mt-5 flex gap-2">
            {[[XLogo, "X (formerly Twitter)"], [Facebook, "Facebook"], [LinkedIn, "LinkedIn"]].map(([Icon, label]) => (
              <a key={label} href="#" aria-label={label} className="grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-amber hover:text-[#14142b]"><Icon className="size-[18px]" /></a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-4 font-display text-lg font-semibold">Quick links</h2>
          <ul className="space-y-2.5 text-sm text-white/70">
            {links.map((l) => (<li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>))}
            <li><Link href="/sign-up" className="hover:text-white">Become a Mentor</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 font-display text-lg font-semibold">Contact</h2>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2.5"><Mail size={16} /> hello@mentorlagbe.com</li>
            <li className="flex items-center gap-2.5"><Phone size={16} /> +880 1700-000000</li>
            <li className="flex items-center gap-2.5"><MapPin size={16} /> GEC Circle, Chattogram, Bangladesh</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/60">© {new Date().getFullYear()} MentorLagbe. All rights reserved.</div>
    </footer>
  );
}
