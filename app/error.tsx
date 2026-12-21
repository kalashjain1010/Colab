"use client";

import { useEffect } from "react";
import Link from "next/link";
import { LuAlertTriangle } from "react-icons/lu";
import Button, { buttonClasses } from "@/components/ui/Button";

const RouteError = ({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-amber-50 text-amber-700">
        <LuAlertTriangle className="h-6 w-6" aria-hidden="true" />
      </span>
      <h1 className="mt-5 text-display-md font-bold">Something went wrong</h1>
      <p className="mt-2 text-ink-muted">We couldn&apos;t load this page. It might be a connection problem.</p>
      <div className="mt-8 flex gap-3">
        <Button onClick={reset}>Try again</Button>
        <Link href="/" className={buttonClasses({ variant: "secondary" })}>
          Go home
        </Link>
      </div>
    </div>
  );
};

export default RouteError;
