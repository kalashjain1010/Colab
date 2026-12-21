import Skeleton from "@/components/ui/Skeleton";

const Loading = () => (
  <div role="status" aria-label="Loading project" className="mx-auto max-w-page px-4 pt-8 sm:px-6 sm:pt-10">
    <Skeleton className="h-5 w-28" />
    <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
      <div>
        <div className="flex gap-2">
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="h-5 w-28 rounded-full" />
        </div>
        <Skeleton className="mt-4 h-12 w-full" />
        <Skeleton className="mt-2 h-12 w-2/3" />
        <Skeleton className="mt-6 h-5 w-1/2" />
        <div className="mt-10 space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </div>
      <Skeleton className="h-56 w-full rounded-card" />
    </div>
  </div>
);

export default Loading;
