import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function PaginaEventoUnicoSkeleton() {
  return (
    <div className="max-w-7xl container px-4 py-8 mx-auto">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="w-12 h-12 rounded-lg" />
            <div className="space-y-2">
              <Skeleton className="w-20 h-3" />
              <Skeleton className="w-32 h-4" />
            </div>
          </div>

          <div className="flex gap-2">
            <Skeleton className="w-24 h-8 rounded-md" />
            <Skeleton className="w-24 h-8 rounded-md" />
          </div>
        </div>

        <Skeleton className="h-72 md:h-96 rounded-xl w-full" />

        <div className="lg:grid-cols-3 grid grid-cols-1 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="space-y-3">
                <Skeleton className="w-3/4 h-8" />
                <Skeleton className="w-1/3 h-4" />
              </CardHeader>
              <CardContent className="space-y-2">
                <Skeleton className="w-full h-4" />
                <Skeleton className="w-full h-4" />
                <Skeleton className="w-5/6 h-4" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Skeleton className="w-48 h-6" />
              </CardHeader>
              <CardContent className="md:grid-cols-2 grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <Skeleton className="w-20 h-3" />
                  <Skeleton className="w-32 h-4" />
                  <Skeleton className="w-24 h-4" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="w-20 h-3" />
                  <Skeleton className="w-32 h-4" />
                  <Skeleton className="w-24 h-4" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <Skeleton className="w-32 h-6" />
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="w-40 h-4" />
                <Skeleton className="w-32 h-4" />
                <Skeleton className="w-36 h-4" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Skeleton className="w-40 h-6" />
                <Skeleton className="w-52 h-4" />
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="w-48 h-4" />
                <Skeleton className="w-56 h-4" />
                <Skeleton className="w-44 h-4" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
