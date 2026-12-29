import { Skeleton } from "@/ui/skeleton";

function TaskCardSkeleton() {
  return (
    <div className="bg-card border-subtle rounded-14 flex min-h-[185px] flex-col gap-4 border p-4">
      <Skeleton className="h-5 w-16 rounded-full" />

      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </div>

      <div className="mt-auto flex items-center justify-between">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="size-6 rounded-full" />
      </div>
    </div>
  );
}

export default TaskCardSkeleton;
