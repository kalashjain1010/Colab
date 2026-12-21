import Skeleton, { ProjectCardSkeleton } from "@/components/ui/Skeleton";

const Loading = () => (
  <div role="status" aria-label="Loading projects" className="mx-auto max-w-page px-4 pt-10 sm:px-6 sm:pt-14">
    <Skeleton className="h-11 w-64" />
    <Skeleton className="mt-3 h-5 w-80 max-w-full" />
    <Skeleton className="mt-8 h-[7.5rem] w-full rounded-card" />
    <div className="mt-9 grid gap-4 lg:grid-cols-2">
      {Array.from({ length: 4 }, (_, i) => (
        <ProjectCardSkeleton key={i} />
      ))}
    </div>
  </div>
);

export default Loading;
