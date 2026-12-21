"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useContext, useEffect } from "react";
import { LuCheck } from "react-icons/lu";
import { userContext } from "@/app/hooks/useUser";
import { safeNext } from "@/lib/format";

interface AuthShellProps {
  title: string;
  subtitle: React.ReactNode;
  children: React.ReactNode;
}

const POINTS = [
  "Filter open projects by skill and remote, hybrid or on-site",
  "Apply in a minute with a link to your work",
  "Your contact details only go to the project owner",
];

const AuthShell = ({ title, subtitle, children }: AuthShellProps) => {
  const router = useRouter();
  const params = useSearchParams();
  const user = useContext(userContext)?.user;

  useEffect(() => {
    if (user) router.replace(safeNext(params.get("next")));
  }, [user, router, params]);

  return (
    <div className="mx-auto grid max-w-page gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:items-stretch lg:gap-16">
      <aside className="relative hidden overflow-hidden rounded-card bg-ink p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl"
        />
        <div className="relative">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-lime-300">Cre8Team</p>
          <p className="mt-6 font-display text-display-md font-semibold leading-tight">
            The people you need are looking for a project like yours.
          </p>
        </div>
        <ul className="relative mt-10 space-y-4">
          {POINTS.map((p) => (
            <li key={p} className="flex items-start gap-3 text-white/80">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime-300 text-ink">
                <LuCheck className="h-3 w-3" aria-hidden="true" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </aside>

      <div className="mx-auto w-full max-w-md lg:py-8">
        <h1 className="text-display-md font-bold">{title}</h1>
        <p className="mt-2 text-ink-muted">{subtitle}</p>
        <div className="mt-8">{children}</div>
        <p className="mt-8 text-xs text-ink-subtle">
          By continuing you agree to share the details you enter with project owners you apply to.{" "}
          <Link href="/" className="underline underline-offset-4 hover:text-ink">
            Back to home
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AuthShell;
