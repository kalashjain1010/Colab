import { twMerge } from "tailwind-merge";

const Skeleton = ({ className }: { className?: string }) => (
  <div aria-hidden="true" className={twMerge("rounded-md bg-ink/[0.07] motion-safe:animate-pulse", className)} />
);

export const ProjectCardSkeleton = () => (
  <div className="rounded-card border border-line bg-surface p-5 shadow-card sm:p-6">
    <div className="flex gap-2">
      <Skeleton className="h-5 w-16 rounded-full" />
      <Skeleton className="h-5 w-12 rounded-full" />
    </div>
    <Skeleton className="mt-4 h-6 w-4/5" />
    <Skeleton className="mt-2 h-4 w-1/3" />
    <Skeleton className="mt-4 h-4 w-full" />
    <Skeleton className="mt-2 h-4 w-2/3" />
    <div className="mt-5 flex gap-2">
      <Skeleton className="h-6 w-16 rounded-full" />
      <Skeleton className="h-6 w-20 rounded-full" />
      <Skeleton className="h-6 w-14 rounded-full" />
    </div>
  </div>
);

export default Skeleton;
