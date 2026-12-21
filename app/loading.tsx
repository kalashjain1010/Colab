import Skeleton from "@/components/ui/Skeleton";

const Loading = () => (
  <div role="status" aria-label="Loading" className="mx-auto max-w-page px-4 pt-14 sm:px-6">
    <Skeleton className="h-10 w-2/3 max-w-md" />
    <Skeleton className="mt-4 h-5 w-1/2 max-w-sm" />
    <Skeleton className="mt-10 h-40 w-full rounded-card" />
  </div>
);

export default Loading;
