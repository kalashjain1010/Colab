"use client";

import { useEffect } from "react";
import Link from "next/link";

const RouteError = ({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="flex flex-col items-center justify-center gap-y-4 h-[60vh] text-center px-6">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-neutral-500">We couldn&apos;t load this page. Please try again.</p>
      <div className="flex gap-x-4">
        <button
          type="button"
          onClick={reset}
          className="px-6 py-2 rounded-3xl bg-blue-700 text-white font-semibold hover:opacity-70 transition"
        >
          Try again
        </button>
        <Link href="/" className="px-6 py-2 rounded-3xl border border-blue-700 text-blue-700 font-semibold">
          Go home
        </Link>
      </div>
    </div>
  );
};
export default RouteError;
