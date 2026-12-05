import { Skeleton } from "@/components/ui/skeleton";

export const LoadingHero = () => {
  return (
    <div className="flex flex-col md:flex-row gap-4 items-center max-w-7xl mx-auto px-6 py-12 h-96 border border-gray-200">
      <Skeleton className="size-50 shrink-0 rounded-full bg-gray-200" />
      <div className="flex flex-col w-full">
        <Skeleton className="h-8 bg-gray-200 mb-3" />
        <Skeleton className="h-8 bg-gray-200 mb-3" />
        <Skeleton className="h-8 bg-gray-200" />
      </div>
    </div>
  );
};
