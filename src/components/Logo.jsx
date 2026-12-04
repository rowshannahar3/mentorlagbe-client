import Link from "next/link";

/** Same lockup, same size, on every page (navbar, footer, auth, dashboard) */
export default function Logo({ onDark = false, href = "/", collapsed = false }) {
  return (
    <Link href={href} className="flex items-center gap-2.5 shrink-0" aria-label="MentorLagbe home">
      <span className={`grid size-10 place-items-center rounded-xl ${onDark ? "bg-white p-1" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" width={40} height={40} className="size-full object-contain" />
      </span>
      {!collapsed && (
        <span className="font-display text-[1.5rem] font-bold leading-none">
          <span className={onDark ? "text-white" : "text-base-content"}>Mentor</span>
          <span className={onDark ? "text-[#b8b0ff]" : "text-primary"}>Lagbe</span>
        </span>
      )}
    </Link>
  );
}
