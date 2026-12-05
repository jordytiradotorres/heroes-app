import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const LoadingHomePage = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 mt-4">
      {Array.from({ length: 6 }).map((_, index) => (
        <Card key={index} className="overflow-hidden">
          <Skeleton className="h-64 w-full rounded-none bg-gray-200" />
          <CardHeader className="space-y-2 bg-gray-100/50">
            <div className="flex justify-between gap-4">
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-32 bg-gray-200" />
                <Skeleton className="h-4 w-24 bg-gray-200" />
              </div>
              <Skeleton className="h-5 w-14 bg-gray-200" />
            </div>
            <Skeleton className="h-5 w-28 bg-gray-200" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-full bg-gray-200" />
              <Skeleton className="h-4 w-4/5 bg-gray-200" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, statIndex) => (
                <div key={statIndex} className="space-y-2">
                  <Skeleton className="h-3 w-20 bg-gray-200" />
                  <Skeleton className="h-2 w-full bg-gray-200" />
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-16 bg-gray-200" />
              <Skeleton className="h-5 w-24 bg-gray-200" />
              <Skeleton className="h-5 w-28 bg-gray-200" />
              <Skeleton className="h-5 w-20 bg-gray-200" />
            </div>
            <Skeleton className="h-4 w-32 border-t pt-2 bg-gray-200" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
