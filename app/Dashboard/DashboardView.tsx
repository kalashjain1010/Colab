"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { LuArrowUpRight, LuBriefcase, LuInbox, LuPlus, LuUsers } from "react-icons/lu";
import { twMerge } from "tailwind-merge";
import { userContext } from "@/app/hooks/useUser";
import { db } from "@/utils/firebase";
import { ApplicantStatus, Project } from "@/types";
import { toProject, workTypeLabel } from "@/lib/projects";
import { plural, timeAgo } from "@/lib/format";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import Skeleton from "@/components/ui/Skeleton";
import { buttonClasses } from "@/components/ui/Button";

type Tab = "posts" | "applications";
type Application = { project: Project; status: ApplicantStatus };

const byNewest = (a: Project, b: Project) =>
  (b.created_at ? Date.parse(b.created_at) : 0) - (a.created_at ? Date.parse(a.created_at) : 0);

const RowSkeleton = () => (
  <div className="flex items-center justify-between gap-4 rounded-card border border-line bg-surface p-5 shadow-card">
    <div className="flex-1 space-y-2">
      <Skeleton className="h-5 w-2/3" />
      <Skeleton className="h-4 w-1/3" />
    </div>
    <Skeleton className="h-9 w-32 rounded-control" />
  </div>
);

const DashboardView = () => {
  const router = useRouter();
  const params = useSearchParams();
  const tab: Tab = params.get("tab") === "applications" ? "applications" : "posts";
  const context = useContext(userContext);
  const user = context?.user;
  const authLoading = context?.loading ?? true;

  const [posts, setPosts] = useState<Project[] | null>(null);
  const [applications, setApplications] = useState<Application[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.replace("/login?next=/Dashboard");
  }, [authLoading, user, router]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;

    getDocs(query(collection(db, "projects"), where("user_id", "==", user.uid)))
      .then((snap) => !cancelled && setPosts(snap.docs.map((d) => toProject(d.id, d.data())).sort(byNewest)))
      .catch((e) => {
        console.error(e);
        if (!cancelled) setError(true);
      });

    (async () => {
      const profile = await getDoc(doc(db, "users", user.uid));
      const ids: string[] = (profile.data()?.applied as string[] | undefined) ?? [];
      const rows = await Promise.all(
        ids.map(async (id) => {
          const [p, a] = await Promise.all([
            getDoc(doc(db, "projects", id)),
            getDoc(doc(db, "projects", id, "applicants", user.uid)).catch(() => null),
          ]);
          if (!p.exists()) return null;
          return { project: toProject(p.id, p.data()), status: (a?.data()?.status as ApplicantStatus) ?? "pending" };
        })
      );
      if (!cancelled) setApplications(rows.filter((r): r is Application => !!r).sort((x, y) => byNewest(x.project, y.project)));
    })().catch((e) => {
      console.error(e);
      if (!cancelled) setError(true);
    });

    return () => {
      cancelled = true;
    };
  }, [user]);

  const tabs: { id: Tab; label: string; count: number | null }[] = [
    { id: "posts", label: "My posts", count: posts?.length ?? null },
    { id: "applications", label: "My applications", count: applications?.length ?? null },
  ];

  const loading = authLoading || !user || (tab === "posts" ? posts === null : applications === null);

  let panel: React.ReactNode;
  if (error) {
    panel = <EmptyState title="Couldn't load your dashboard" description="Check your connection and refresh the page." />;
  } else if (loading) {
    panel = (
      <div className="grid gap-3" aria-busy="true">
        <RowSkeleton />
        <RowSkeleton />
      </div>
    );
  } else if (tab === "posts") {
    panel = posts!.length ? (
      <ul className="grid gap-3">
        {posts!.map((p) => (
          <li
            key={p.id}
            className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5 shadow-card sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <Link href={`/Projects/${p.id}`} className="font-display text-lg font-semibold leading-snug hover:text-brand-700">
                {p.title}
              </Link>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-subtle">
                {p.created_at && <span suppressHydrationWarning>Posted {timeAgo(p.created_at)}</span>}
                {workTypeLabel(p.work_type) && <span>{workTypeLabel(p.work_type)}</span>}
              </p>
            </div>
            <Link
              href={`/applicants/${p.id}`}
              className={buttonClasses({ variant: p.applicants.length ? "primary" : "secondary", size: "sm", className: "shrink-0" })}
            >
              <LuUsers className="h-4 w-4" aria-hidden="true" />
              {p.applicants.length ? `Review ${plural(p.applicants.length, "applicant")}` : "No applicants yet"}
            </Link>
          </li>
        ))}
      </ul>
    ) : (
      <EmptyState
        icon={<LuBriefcase />}
        title="You haven't posted a project yet"
        description="Post what you're building and the people with the right skills can apply."
        action={
          <Link href="/Projects/new" className={buttonClasses()}>
            <LuPlus className="h-4 w-4" aria-hidden="true" />
            Post a project
          </Link>
        }
      />
    );
  } else {
    panel = applications!.length ? (
      <ul className="grid gap-3">
        {applications!.map(({ project: p, status }) => (
          <li key={p.id}>
            <Link
              href={`/Projects/${p.id}`}
              className="group flex items-center justify-between gap-4 rounded-card border border-line bg-surface p-5 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold leading-snug group-hover:text-brand-700">{p.title}</p>
                <p className="mt-1 text-sm text-ink-subtle">
                  {[p.role, workTypeLabel(p.work_type)].filter(Boolean).join(" · ") || "Open project"}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                {status === "accepted" ? <Badge tone="success">Interested</Badge> : <Badge tone="warning">Under review</Badge>}
                <LuArrowUpRight className="hidden h-5 w-5 text-ink-subtle sm:block" aria-hidden="true" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    ) : (
      <EmptyState
        icon={<LuInbox />}
        title="No applications yet"
        description="When you apply to a project, you can follow its status here."
        action={
          <Link href="/Projects" className={buttonClasses()}>
            Browse projects
          </Link>
        }
      />
    );
  }

  return (
    <div className="mt-8">
      <div role="tablist" aria-label="Dashboard sections" className="flex gap-1 border-b border-line">
        {tabs.map((t) => {
          const selected = tab === t.id;
          return (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${t.id}`}
              onClick={() => router.replace(t.id === "posts" ? "/Dashboard" : "/Dashboard?tab=applications", { scroll: false })}
              className={twMerge(
                "-mb-px inline-flex items-center gap-2 border-b-2 px-3 pb-3 pt-1 text-sm font-medium transition-colors",
                selected ? "border-ink text-ink" : "border-transparent text-ink-muted hover:text-ink"
              )}
            >
              {t.label}
              {t.count !== null && (
                <span className={twMerge("rounded-full px-2 py-0.5 text-xs tabular-nums", selected ? "bg-ink text-white" : "bg-ink/[0.06]")}>
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-6">
        {panel}
      </div>
    </div>
  );
};

export default DashboardView;
