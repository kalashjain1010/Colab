'use client'

import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { toast } from "react-hot-toast";
import { LuArrowLeft, LuExternalLink, LuInbox, LuLock, LuMail, LuPhone } from "react-icons/lu";
import { Applicant, Project } from "@/types";
import { db } from "@/utils/firebase";
import { userContext } from "@/app/hooks/useUser";
import getApplicantsById from "@/actions/getApplicantsById";
import Badge from "@/components/ui/Badge";
import Button, { buttonClasses } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Skeleton from "@/components/ui/Skeleton";
import { initials, plural } from "@/lib/format";

const isHttpUrl = (url: string) => /^https?:\/\//i.test(url);

const ApplicantClient = ({ project }: { project: Project | null }) => {
  const context = useContext(userContext);
  const user = context?.user;
  const authLoading = context?.loading ?? true;
  const isOwner = !!user && !!project && user.uid === project.user_id;

  const [applicants, setApplicants] = useState<Applicant[] | null>(null);
  const [fetchError, setFetchError] = useState(false);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    if (!isOwner || !project) return;
    let cancelled = false;
    getApplicantsById(project.id)
      .then((list) => !cancelled && setApplicants(list))
      .catch((error) => {
        console.error(error);
        if (!cancelled) setFetchError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [isOwner, project]);

  const markInterested = async (applicantId: string) => {
    if (!project) return;
    setUpdating(applicantId);
    try {
      await updateDoc(doc(db, "projects", project.id, "applicants", applicantId), { status: "accepted" });
      setApplicants((list) => list?.map((a) => (a.id === applicantId ? { ...a, status: "accepted" } : a)) ?? null);
      toast.success("Marked as interested. Contact details unlocked.");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    } finally {
      setUpdating(null);
    }
  };

  const shell = (children: React.ReactNode) => (
    <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 sm:pt-10">
      <Link
        href="/Dashboard"
        className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-ink-muted transition-colors hover:text-ink"
      >
        <LuArrowLeft className="h-4 w-4" aria-hidden="true" />
        Dashboard
      </Link>
      {children}
    </div>
  );

  if (!project) return shell(<EmptyState className="mt-6" title="Project not found" description="It may have been removed." />);
  if (authLoading || (isOwner && applicants === null && !fetchError)) {
    return shell(
      <div className="mt-6 space-y-3" aria-busy="true">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-24 w-full rounded-card" />
        <Skeleton className="h-24 w-full rounded-card" />
      </div>
    );
  }
  if (!user) {
    return shell(
      <EmptyState
        className="mt-6"
        icon={<LuLock />}
        title="Log in to view applicants"
        description="Only the project owner can see who applied."
        action={
          <Link href={`/login?next=/applicants/${project.id}`} className={buttonClasses()}>
            Log in
          </Link>
        }
      />
    );
  }
  if (!isOwner) {
    return shell(
      <EmptyState className="mt-6" icon={<LuLock />} title="Only the project owner can view applicants" />
    );
  }
  if (fetchError) return shell(<EmptyState className="mt-6" title="Couldn't load applicants" description="Please try again later." />);

  const list = applicants!;
  const interested = list.filter((a) => a.status === "accepted").length;

  return shell(
    <>
      <header className="mt-6">
        <p className="text-sm font-medium text-ink-subtle">Applicants for</p>
        <h1 className="mt-1 text-display-md font-bold">
          <Link href={`/Projects/${project.id}`} className="hover:text-brand-700">
            {project.title}
          </Link>
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          {plural(list.length, "applicant")} · {interested} marked interested. Contact details unlock when you mark someone as
          interested.
        </p>
      </header>

      {list.length === 0 ? (
        <EmptyState
          className="mt-6"
          icon={<LuInbox />}
          title="No applicants yet"
          description="Share your project link to reach more people."
        />
      ) : (
        <ul className="mt-6 grid gap-3">
          {list.map((a) => {
            const accepted = a.status === "accepted";
            return (
              <li key={a.id} className="rounded-card border border-line bg-surface p-5 shadow-card">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-100 text-sm font-semibold text-brand-800" aria-hidden="true">
                      {initials(a.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-ink">{a.name}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        {accepted ? <Badge tone="success">Interested</Badge> : <Badge tone="warning">New</Badge>}
                        {a.linkedin && isHttpUrl(a.linkedin) && (
                          <a
                            href={a.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline"
                          >
                            View profile
                            <LuExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  {!accepted && (
                    <Button size="sm" variant="secondary" loading={updating === a.id} onClick={() => markInterested(a.id)}>
                      Mark as interested
                    </Button>
                  )}
                </div>
                {accepted && (
                  <div className="mt-4 grid gap-2 border-t border-line pt-4 text-sm sm:grid-cols-2">
                    <a href={`mailto:${a.email}`} className="inline-flex min-w-0 items-center gap-2 text-ink hover:text-brand-700">
                      <LuMail className="h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
                      <span className="truncate">{a.email}</span>
                    </a>
                    <a href={`tel:${String(a.phone_number).replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-2 text-ink hover:text-brand-700">
                      <LuPhone className="h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
                      {a.phone_number}
                    </a>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
};

export default ApplicantClient;
