import type { Metadata } from "next";
import { Suspense } from "react";
import getProjects from "@/actions/getProjects";
import ProjectBrowser from "./ProjectBrowser";
import { isFirebaseConfigured } from "@/utils/firebase";
import EmptyState from "@/components/ui/EmptyState";
import { LuPlugZap } from "react-icons/lu";
import { ProjectCardSkeleton } from "@/components/ui/Skeleton";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "Browse open projects",
  description: "Find projects that need your skills. Filter by skill and remote, hybrid or on-site work.",
  alternates: { canonical: "/Projects" },
};

const Projects = async () => {
  const projects = await getProjects();

  return (
    <div className="mx-auto max-w-page px-4 pt-10 sm:px-6 sm:pt-14">
      {isFirebaseConfigured ? (
        <Suspense
          fallback={
            <div className="grid gap-4 lg:grid-cols-2">
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
            </div>
          }
        >
          <ProjectBrowser projects={projects} />
        </Suspense>
      ) : (
        <EmptyState
          icon={<LuPlugZap />}
          title="Backend not configured"
          description="Set the Firebase environment variables (see README) or run the local emulators to load projects."
        />
      )}
    </div>
  );
};

export default Projects;
