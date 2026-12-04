import { Atom, FlaskConical, BookOpenText, Calculator, Sigma, Dna, Languages, Mic, Cpu, Code, BookA, ScrollText, Banknote, TrendingUp } from "lucide-react";

export const SUBJECTS = [
  { name: "Physics", icon: Atom },
  { name: "Chemistry", icon: FlaskConical },
  { name: "Quran", icon: BookOpenText },
  { name: "Mathematics", icon: Calculator },
  { name: "Higher Math", icon: Sigma },
  { name: "Biology", icon: Dna },
  { name: "English", icon: Languages },
  { name: "IELTS", icon: Mic },
  { name: "ICT", icon: Cpu },
  { name: "Programming", icon: Code },
  { name: "Bangla", icon: BookA },
  { name: "Arabic", icon: ScrollText },
  { name: "Accounting", icon: Banknote },
  { name: "Economics", icon: TrendingUp },
];
export const subjectIcon = (name) => SUBJECTS.find((s) => s.name === name)?.icon || BookOpenText;

export const CLASS_LEVELS = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "SSC", "HSC", "Admission", "University", "Adult", "Any level"];
export const MODES = ["Online", "Offline"];
export const FORMATS = ["Batch", "1-on-1"];

export const fee = (n) => `৳${Number(n || 0).toLocaleString("en-US")}`;
export const shortDate = (d) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "-");
export const initials = (name = "") => name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "U";

/** Banner colour pairs per subject, built only from the brand palette */
const PALETTE = [
  ["#5b4dff", "#8b5cf6"],
  ["#2b2570", "#5b4dff"],
  ["#0a7d5c", "#14b88a"],
  ["#ff6b5e", "#ffb020"],
  ["#4c3fe0", "#ff6b5e"],
];
export const bannerColors = (subject = "") => PALETTE[[...subject].reduce((a, c) => a + c.charCodeAt(0), 0) % PALETTE.length];
