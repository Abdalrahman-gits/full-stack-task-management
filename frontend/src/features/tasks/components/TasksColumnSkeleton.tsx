import { Skeleton } from "@/ui/skeleton";
import TaskCardSkeleton from "./TaskCardSkeleton";

function TasksColumnSkeleton() {
  return (
    <section className="flex w-[235px] shrink-0 flex-col gap-3.5">
      <div className="flex h-10 items-center justify-between px-1">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="size-7 rounded-full" />
      </div>

      <div className="flex flex-col gap-3.5">
        <TaskCardSkeleton />
        <TaskCardSkeleton />
        <TaskCardSkeleton />
      </div>
    </section>
  );
}

export default TasksColumnSkeleton;
