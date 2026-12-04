"use client";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { CLASS_LEVELS, SUBJECTS } from "@/lib/constants";
import { useApi, useDebounced } from "@/lib/hooks";
import TuitionCard from "../TuitionCard";
import { CardSkeleton, EmptyState, Pagination } from "../ui";

const selectCls = "select select-bordered w-full";

export default function BrowseTuitions() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const get = (k, d = "") => params.get(k) || d;

  const [text, setText] = useState(get("search"));
  const debounced = useDebounced(text);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const subject = get("subject", "All");
  const classLevel = get("classLevel", "All");
  const mode = get("mode", "All");
  const sort = get("sort", "latest");
  const page = Number(get("page", 1));
  const search = get("search");

  function update(patch) {
    const p = new URLSearchParams(params.toString());
    Object.entries({ page: 1, ...patch }).forEach(([k, v]) => (!v || v === "All" || (k === "page" && v === 1) || (k === "sort" && v === "latest") ? p.delete(k) : p.set(k, v)));
    router.replace(`${pathname}${p.toString() ? `?${p}` : ""}`, { scroll: false });
  }
  useEffect(() => { if (debounced !== search) update({ search: debounced }); /* eslint-disable-next-line */ }, [debounced]);

  const { data, loading, error, reload } = useApi(() => {
    const q = new URLSearchParams({ page, limit: 9, sort });
    if (search) q.set("search", search);
    if (subject !== "All") q.set("subject", subject);
    if (classLevel !== "All") q.set("classLevel", classLevel);
    if (mode !== "All") q.set("mode", mode);
    return api(`/tuitions?${q}`);
  }, [search, subject, classLevel, mode, sort, page]);

  const active = [subject, classLevel, mode].filter((v) => v !== "All").length + (search ? 1 : 0);
  const clear = () => { setText(""); router.replace(pathname, { scroll: false }); };

  return (
    <>
      <section className="border-b border-base-300 bg-base-100 pb-8 pt-28">
        <div className="container-x">
          <h1 className="h-section">Browse tuitions</h1>
          <p className="mt-2 text-muted">Only approved, active listings are shown. Filters run on the server, so results stay fast as the catalogue grows.</p>
          <div className="mt-6 flex flex-col gap-3 md:flex-row">
            <label className="input input-bordered flex flex-1 items-center gap-2.5">
              <Search size={18} className="text-muted" />
              <span className="sr-only">Search by title or subject</span>
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Search by title or subject" className="grow" />
              {text && <button type="button" onClick={() => setText("")} aria-label="Clear search"><X size={16} /></button>}
            </label>
            <button className="btn btn-outline border-base-300 md:hidden" onClick={() => setFiltersOpen((v) => !v)}><SlidersHorizontal size={17} /> Filters {active > 0 && `(${active})`}</button>
          </div>
          <div className={`mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-4 ${filtersOpen ? "" : "hidden md:grid"}`}>
            <select aria-label="Subject" className={selectCls} value={subject} onChange={(e) => update({ subject: e.target.value })}>
              <option value="All">All subjects</option>{SUBJECTS.map((s) => <option key={s.name}>{s.name}</option>)}
            </select>
            <select aria-label="Class level" className={selectCls} value={classLevel} onChange={(e) => update({ classLevel: e.target.value })}>
              <option value="All">All class levels</option>{CLASS_LEVELS.map((c) => <option key={c}>{c}</option>)}
            </select>
            <select aria-label="Mode" className={selectCls} value={mode} onChange={(e) => update({ mode: e.target.value })}>
              <option value="All">Online and offline</option><option>Online</option><option>Offline</option>
            </select>
            <select aria-label="Sort by" className={selectCls} value={sort} onChange={(e) => update({ sort: e.target.value })}>
              <option value="latest">Newest first</option><option value="fee-asc">Fee: low to high</option><option value="fee-desc">Fee: high to low</option>
            </select>
          </div>
        </div>
      </section>

      <section className="container-x py-10">
        <div className="mb-6 flex min-h-8 items-center justify-between">
          <p className="text-sm text-muted" aria-live="polite">{loading ? "Loading tuitions…" : `${data?.total ?? 0} tuition${data?.total === 1 ? "" : "s"} found`}</p>
          {active > 0 && <button onClick={clear} className="btn btn-ghost btn-sm text-primary"><X size={15} /> Clear filters</button>}
        </div>
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}</div>
        ) : error ? (
          <div className="card-surface p-10 text-center"><p className="mb-4 text-muted">{error}</p><button onClick={reload} className="btn btn-primary">Try again</button></div>
        ) : data.items.length ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((t) => <TuitionCard key={t._id} t={t} />)}</div>
            <Pagination page={data.page} pages={data.pages} onChange={(n) => { update({ page: n }); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
          </>
        ) : (
          <EmptyState title="No tuitions match your filters" text="Try a different subject or clear the filters to see everything." />
        )}
      </section>
    </>
  );
}
