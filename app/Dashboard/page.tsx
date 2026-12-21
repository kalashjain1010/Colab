import type { Metadata } from "next";
import { Suspense } from "react";
import DashboardView from "./DashboardView";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false },
};

const DashboardPage = () => (
  <div className="mx-auto max-w-page px-4 pt-10 sm:px-6 sm:pt-14">
    <h1 className="text-display-lg font-bold">Dashboard</h1>
    <p className="mt-2 text-ink-muted">Your posts and the projects you&apos;ve applied to.</p>
    <Suspense>
      <DashboardView />
    </Suspense>
  </div>
);

export default DashboardPage;
