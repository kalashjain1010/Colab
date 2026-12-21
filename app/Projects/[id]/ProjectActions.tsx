"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { arrayUnion, doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { LuCheckCircle2, LuClock, LuLink, LuShare2, LuUsers } from "react-icons/lu";
import { userContext } from "@/app/hooks/useUser";
import { db } from "@/utils/firebase";
import { ApplicantStatus, Project } from "@/types";
import Button, { buttonClasses } from "@/components/ui/Button";
import Dialog from "@/components/ui/Dialog";
import Field, { Input } from "@/components/ui/Field";
import Skeleton from "@/components/ui/Skeleton";
import { plural } from "@/lib/format";

interface ApplyValues {
  name: string;
  email: string;
  phone_number: string;
  linkedin: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9()\s-]{7,20}$/;
const URL_RE = /^https?:\/\/[^\s.]+\.[^\s]+$/i;

const ProjectActions = ({ project }: { project: Project }) => {
  const router = useRouter();
  const pathname = usePathname();
  const context = useContext(userContext);
  const user = context?.user;
  const authLoading = context?.loading ?? true;

  const [open, setOpen] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const [fetched, setFetched] = useState<{ uid: string; status: ApplicantStatus | null }>();
  const isOwner = !!user && user.uid === project.user_id;
  const status = !user || isOwner ? null : fetched?.uid === user.uid ? fetched.status : undefined;
  const setStatus = (next: ApplicantStatus | null) => user && setFetched({ uid: user.uid, status: next });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplyValues>({
    mode: "onTouched",
    defaultValues: { name: "", email: "", phone_number: "", linkedin: "" },
  });

  useEffect(() => {
    if (!user || isOwner) return;
    let cancelled = false;
    const save = (next: ApplicantStatus | null) => !cancelled && setFetched({ uid: user.uid, status: next });
    getDoc(doc(db, "projects", project.id, "applicants", user.uid))
      .then((snap) => save(snap.exists() ? (snap.data().status as ApplicantStatus) : null))
      .catch(() => save(project.applicants.includes(user.uid) ? "pending" : null));
    return () => {
      cancelled = true;
    };
  }, [user, isOwner, project.id, project.applicants]);

  const openApply = async () => {
    if (!user) return;
    setPreparing(true);
    let name = user.displayName ?? "";
    if (!name) {
      const profile = await getDoc(doc(db, "users", user.uid)).catch(() => null);
      name = (profile?.data()?.name as string | undefined) ?? "";
    }
    reset({ name, email: user.email ?? "", phone_number: "", linkedin: "" });
    setPreparing(false);
    setOpen(true);
  };

  const onSubmit = async (values: ApplyValues) => {
    if (!user) return;
    try {
      await setDoc(doc(db, "projects", project.id, "applicants", user.uid), {
        name: values.name.trim(),
        email: values.email.trim(),
        phone_number: values.phone_number.trim(),
        linkedin: values.linkedin.trim(),
        status: "pending",
      });
      await updateDoc(doc(db, "projects", project.id), { applicants: arrayUnion(user.uid) });
      await updateDoc(doc(db, "users", user.uid), { applied: arrayUnion(project.id) }).catch(() => undefined);
      setStatus("pending");
      setOpen(false);
      toast.success("Application sent");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Couldn't send your application. Please try again.");
    }
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: project.title, url });
        return;
      } catch {
        // Fall back to copying when the share sheet is dismissed or unavailable.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied");
    } catch {
      toast.error("Couldn't copy the link");
    }
  };

  const loading = authLoading || (!!user && !isOwner && status === undefined);

  let action: React.ReactNode;
  if (loading) {
    action = <Skeleton className="h-12 w-full rounded-control" />;
  } else if (!user) {
    action = (
      <>
        <Link href={`/login?next=${encodeURIComponent(pathname)}`} className={buttonClasses({ size: "lg", className: "w-full" })}>
          Log in to apply
        </Link>
        <p className="mt-3 text-center text-sm text-ink-muted">
          New here?{" "}
          <Link href={`/signup?next=${encodeURIComponent(pathname)}`} className="font-medium text-brand-700 underline-offset-4 hover:underline">
            Create an account
          </Link>
        </p>
      </>
    );
  } else if (isOwner) {
    action = (
      <>
        <Link href={`/applicants/${project.id}`} className={buttonClasses({ size: "lg", className: "w-full" })}>
          <LuUsers className="h-4 w-4" aria-hidden="true" />
          Review applicants ({project.applicants.length})
        </Link>
        <p className="mt-3 text-center text-sm text-ink-muted">This is your project.</p>
      </>
    );
  } else if (status) {
    action =
      status === "accepted" ? (
        <div className="flex items-start gap-3 rounded-control bg-emerald-50 p-4 text-sm text-emerald-800">
          <LuCheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>
            <span className="font-semibold">The poster is interested.</span> Expect them to reach out using the contact
            details you shared.
          </p>
        </div>
      ) : (
        <div className="flex items-start gap-3 rounded-control bg-brand-50 p-4 text-sm text-brand-800">
          <LuClock className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>
            <span className="font-semibold">Application sent.</span> You&apos;ll see updates in your{" "}
            <Link href="/Dashboard?tab=applications" className="underline underline-offset-4">
              dashboard
            </Link>
            .
          </p>
        </div>
      );
  } else {
    action = (
      <Button size="lg" className="w-full" onClick={openApply} loading={preparing}>
        Apply to this project
      </Button>
    );
  }

  return (
    <>
      <div className="rounded-card border border-line bg-surface p-5 shadow-card sm:p-6">
        <p className="text-sm text-ink-muted">
          <span className="font-display text-2xl font-semibold text-ink">{project.applicants.length}</span>{" "}
          {project.applicants.length === 1 ? "person has" : "people have"} applied
        </p>
        <div className="mt-5">{action}</div>
        <div className="mt-5 flex items-center gap-2 border-t border-line pt-4">
          <Button variant="secondary" size="sm" className="flex-1" onClick={share}>
            <LuShare2 className="h-4 w-4" aria-hidden="true" />
            Share
          </Button>
          <Button
            variant="ghost"
            size="sm"
            aria-label="Copy link"
            onClick={() =>
              navigator.clipboard
                .writeText(window.location.href)
                .then(() => toast.success("Link copied"))
                .catch(() => toast.error("Couldn't copy the link"))
            }
          >
            <LuLink className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Apply to this project"
        description={`Your details go only to the project owner. ${plural(project.applicants.length, "person has", "people have")} applied so far.`}
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-1">
          <Field id="apply-name" label="Full name" error={errors.name?.message}>
            <Input
              id="apply-name"
              autoComplete="name"
              aria-invalid={!!errors.name}
              aria-describedby="apply-name-desc"
              {...register("name", {
                required: "Enter your name",
                validate: (v) => v.trim().length > 1 || "Enter your name",
                maxLength: { value: 80, message: "Keep it under 80 characters" },
              })}
            />
          </Field>
          <Field id="apply-email" label="Contact email" error={errors.email?.message}>
            <Input
              id="apply-email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby="apply-email-desc"
              {...register("email", {
                required: "Enter an email the poster can reach you at",
                pattern: { value: EMAIL, message: "That doesn't look like an email address" },
              })}
            />
          </Field>
          <Field id="apply-phone" label="Phone" hint="Include the country code, e.g. +351 912 345 678" error={errors.phone_number?.message}>
            <Input
              id="apply-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              aria-invalid={!!errors.phone_number}
              aria-describedby="apply-phone-desc"
              {...register("phone_number", {
                required: "Enter a phone number",
                pattern: { value: PHONE, message: "Use digits, spaces, dashes and an optional +" },
              })}
            />
          </Field>
          <Field
            id="apply-link"
            label="Portfolio, LinkedIn or résumé link"
            hint="Something that shows your work"
            error={errors.linkedin?.message}
          >
            <Input
              id="apply-link"
              type="url"
              inputMode="url"
              placeholder="https://"
              aria-invalid={!!errors.linkedin}
              aria-describedby="apply-link-desc"
              {...register("linkedin", {
                required: "Add a link so the poster can see your work",
                pattern: { value: URL_RE, message: "Enter a full URL starting with https://" },
              })}
            />
          </Field>
          <div className="flex flex-col-reverse gap-2 pt-3 sm:flex-row sm:justify-end">
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send application"}
            </Button>
          </div>
        </form>
      </Dialog>
    </>
  );
};

export default ProjectActions;
