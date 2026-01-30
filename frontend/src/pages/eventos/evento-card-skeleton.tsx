import clsx from "clsx";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type TamanhoCardEvento = "sm" | "md" | "lg";

interface EventoCardSkeletonProps {
  size?: TamanhoCardEvento;
}

const sizeStyles = {
  sm: {
    card: "w-[280px] h-[320px]",
    banner: "h-[120px]",
    title: "h-4",
    description: "h-3",
    month: "h-4 w-10",
    day: "h-6 w-8",
  },
  md: {
    card: "w-[360px] h-[420px]",
    banner: "h-[210px]",
    title: "h-5",
    description: "h-4",
    month: "h-5 w-12",
    day: "h-8 w-10",
  },
  lg: {
    card: "w-[420px] h-[520px]",
    banner: "h-[270px]",
    title: "h-6",
    description: "h-5",
    month: "h-6 w-14",
    day: "h-10 w-12",
  },
};

export function EventoCardSkeleton({ size = "md" }: EventoCardSkeletonProps) {
  const styles = sizeStyles[size];

  return (
    <Card
      className={clsx(
        "overflow-hidden rounded-2xl p-0 pb-4 gap-0",
        styles.card
      )}
    >
      <CardHeader className="p-0">
        <Skeleton className={clsx("w-full", styles.banner)} />
      </CardHeader>

      <CardDescription>
        <div className="flex items-center justify-between px-3 mt-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-7 w-7 rounded-md" />
            <Skeleton className="w-24 h-4" />
          </div>

          <Skeleton className="w-16 h-4" />
        </div>
      </CardDescription>

      <CardContent className="flex gap-4 px-4 pb-5 mt-4">
        <div className="flex flex-col items-center gap-1">
          <Skeleton className={clsx(styles.month)} />
          <Skeleton className={clsx(styles.day)} />
        </div>

        <div className="flex-1 space-y-2">
          <Skeleton className={clsx("w-3/4", styles.title)} />
          <Skeleton className={clsx("w-full", styles.description)} />
          <Skeleton className={clsx("w-5/6", styles.description)} />
        </div>
      </CardContent>
    </Card>
  );
}
