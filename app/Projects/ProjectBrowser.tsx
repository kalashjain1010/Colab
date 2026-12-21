"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { LuPlus, LuSearch, LuFileSearch, LuX } from "react-icons/lu";
import { twMerge } from "tailwind-merge";
import { Project, WorkType } from "@/types";
import ProjectCard from "@/components/ProjectCard";
import EmptyState from "@/components/ui/EmptyState";
import Button, { buttonClasses } from "@/components/ui/Button";
import { controlClasses } from "@/components/ui/Field";
import { WORK_TYPES } from "@/lib/projects";
import { plural } from "@/lib/format";

type Sort = "newest" | "most" | "fewest";

const SORTS: { value: Sort; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "most", label: "Most applicants" },
  { value: "fewest", label: "Fewest applicants" },
];

const TOP_SKILLS = 10;

const ProjectBrowser = ({ projects }: { projects: Project[] }) => {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const type = (WORK_TYPES.find((w) => w.value === params.get("type"))?.value ?? "") as WorkType | "";
  const sort = (SORTS.find((s) => s.value === params.get("sort"))?.value ?? "newest") as Sort;
  const skills = useMemo(() => (params.get("skills") ?? "").split(",").filter(Boolean), [params]);
  const [query, setQuery] = useState(params.get("q") ?? "");

  const update = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  useEffect(() => {
    if (query === (params.get("q") ?? "")) return;
    const t = setTimeout(() => update({ q: query.trim() || null }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const skillOptions = useMemo(() => {
    const counts = new Map<string, { label: string; count: number }>();
    for (const p of projects)
      for (const s of p.skills) {
        const key = s.toLowerCase();
        const entry = counts.get(key) ?? { label: s, count: 0 };
        entry.count += 1;
        counts.set(key, entry);
      }
    const top = Array.from(counts.values())
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
      .slice(0, TOP_SKILLS)
      .map((e) => e.label);
    const selectedMissing = skills.filter((s) => !top.some((t) => t.toLowerCase() === s.toLowerCase()));
    return [...selectedMissing, ...top];
  }, [projects, skills]);

  const results = useMemo(() => {
    const q = (params.get("q") ?? "").toLowerCase();
    const wanted = skills.map((s) => s.toLowerCase());
    const filtered = projects.filter((p) => {
      if (type && p.work_type !== type) return false;
      const own = p.skills.map((s) => s.toLowerCase());
      if (!wanted.every((s) => own.includes(s))) return false;
      if (!q) return true;
      return [p.title, p.description, p.role ?? "", ...p.skills].join(" ").toLowerCase().includes(q);
    });
    const time = (p: Project) => (p.created_at ? new Date(p.created_at).getTime() : 0);
    return filtered.sort((a, b) =>
      sort === "most"
        ? b.applicants.length - a.applicants.length || time(b) - time(a)
        : sort === "fewest"
          ? a.applicants.length - b.applicants.length || time(b) - time(a)
          : time(b) - time(a)
    );
  }, [projects, params, skills, type, sort]);

  const toggleSkill = (skill: string) => {
    const has = skills.some((s) => s.toLowerCase() === skill.toLowerCase());
    const next = has ? skills.filter((s) => s.toLowerCase() !== skill.toLowerCase()) : [...skills, skill];
    update({ skills: next.join(",") || null });
  };

  const hasFilters = !!(params.get("q") || type || skills.length);
  const clearAll = () => {
    setQuery("");
    update({ q: null, type: null, skills: null });
  };

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-display-lg font-bold">Open projects</h1>
          <p className="mt-2 text-ink-muted">
            {plural(projects.length, "project")} looking for collaborators. Filter by what you&apos;re good at.
          </p>
        </div>
        <Link href="/Projects/new" className={buttonClasses({ className: "self-start sm:self-auto" })}>
          <LuPlus className="h-4 w-4" aria-hidden="true" />
          Post a project
        </Link>
      </div>

      <section aria-label="Search and filters" className="mt-8 rounded-card border border-line bg-surface p-3 shadow-card sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <LuSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, roles, skills…"
              aria-label="Search projects"
              className={twMerge(controlClasses, "h-11 pl-10 shadow-none")}
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div role="radiogroup" aria-label="Work type" className="grid grid-cols-4 rounded-control bg-ink/[0.05] p-1 text-sm">
              {[{ value: "", label: "Any" }, ...WORK_TYPES].map((w) => {
                const active = type === w.value;
                return (
                  <button
                    key={w.value || "any"}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => update({ type: w.value || null })}
                    className={twMerge(
                      "h-9 whitespace-nowrap rounded-[0.55rem] px-3 font-medium transition-colors",
                      active ? "bg-surface text-ink shadow-card" : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {w.label}
                  </button>
                );
              })}
            </div>

            <label className="sr-only" htmlFor="sort">
              Sort projects
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => update({ sort: e.target.value === "newest" ? null : e.target.value })}
              className={twMerge(controlClasses, "h-11 w-full cursor-pointer pr-8 shadow-none sm:w-auto")}
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {skillOptions.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-line pt-3" role="group" aria-label="Filter by skill">
            <span className="mr-1 text-xs font-medium uppercase tracking-[0.1em] text-ink-subtle">Skills</span>
            {skillOptions.map((skill) => {
              const active = skills.some((s) => s.toLowerCase() === skill.toLowerCase());
              return (
                <button
                  key={skill}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleSkill(skill)}
                  className={twMerge(
                    "inline-flex h-8 items-center gap-1 rounded-full px-3 text-[13px] font-medium ring-1 ring-inset transition-colors",
                    active ? "bg-ink text-white ring-ink" : "bg-paper text-ink-muted ring-line-strong hover:text-ink hover:ring-ink/30"
                  )}
                >
                  {skill}
                  {active && <LuX className="h-3 w-3" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        )}
      </section>

      <div className="mt-6 flex min-h-[2rem] items-center justify-between gap-4">
        <p className="text-sm text-ink-muted" aria-live="polite">
          {hasFilters ? `${plural(results.length, "result")}` : `Showing all ${plural(results.length, "project")}`}
        </p>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearAll}>
            Clear filters
          </Button>
        )}
      </div>

      {results.length > 0 ? (
        <ul className="mt-3 grid gap-4 lg:grid-cols-2">
          {results.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} activeSkills={skills} />
            </li>
          ))}
        </ul>
      ) : projects.length === 0 ? (
        <EmptyState
          className="mt-3"
          icon={<LuPlus />}
          title="No projects yet"
          description="Be the first to post what you're building and who you need."
          action={
            <Link href="/Projects/new" className={buttonClasses()}>
              Post a project
            </Link>
          }
        />
      ) : (
        <EmptyState
          className="mt-3"
          icon={<LuFileSearch />}
          title="No projects match"
          description="Try a different search, or remove a skill or work-type filter."
          action={
            <Button variant="secondary" onClick={clearAll}>
              Clear filters
            </Button>
          }
        />
      )}
    </>
  );
};

export default ProjectBrowser;
