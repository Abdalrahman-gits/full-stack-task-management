import { cn } from "cn";
import { CalendarDays, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/ui/dropdown-menu";
import type { Task, TaskStatus } from "../../../services/taskService";
import { getTagClass, TASK_STATUS_META, TASK_STATUS_ORDER } from "../constants";
import { useDialogForm } from "../contexts/DialogFormContext";
import { useTaskToDelete } from "../contexts/TaskToDeleteContext";
import { useUpdateTask } from "../useUpdateTask";

type TaskCardProps = {
  task: Task;
};

function formatDueDate(value?: string) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isOverdue(value?: string, status?: TaskStatus) {
  if (!value || status === "done") return false;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return date < today;
}

function TaskCard({ task }: TaskCardProps) {
  const updateTask = useUpdateTask();
  const { openEditDialog } = useDialogForm();
  const { handleTaskToDelete } = useTaskToDelete();

  const dueLabel = formatDueDate(task.dueDate);
  const overdue = isOverdue(task.dueDate, task.status);
  const statusMeta = TASK_STATUS_META[task.status];

  function handleStatusChange(task: Task, status: TaskStatus) {
    updateTask.mutate({ id: task._id, payload: { status } });
  }

  return (
    <article className="bg-card border-subtle shadow-card group rounded-14 flex min-h-[185px] flex-col gap-4 border p-4 transition-shadow duration-200 hover:shadow-lg">
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-semibold",
            getTagClass(task.tag),
          )}
        >
          {task.tag}
        </span>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="text-muted hover:text-ink -mt-1 -mr-1 opacity-100 focus-visible:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
                aria-label="Task actions"
              />
            }
          >
            <MoreHorizontal />
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem onClick={() => openEditDialog(task)}>
              <Pencil />
              Edit
            </DropdownMenuItem>

            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                {TASK_STATUS_ORDER.filter(
                  (status) => status !== task.status,
                ).map((status) => (
                  <DropdownMenuItem
                    key={status}
                    onClick={() => handleStatusChange(task, status)}
                  >
                    {TASK_STATUS_META[status].label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              variant="destructive"
              onClick={() => handleTaskToDelete(task)}
            >
              <Trash2 />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-ink text-sm leading-snug font-semibold">
          {task.title}
        </h3>

        {task.description ? (
          <p className="text-muted line-clamp-2 text-xs leading-relaxed">
            {task.description}
          </p>
        ) : null}
      </div>

      <div className="mt-auto flex items-center justify-between gap-2">
        {dueLabel ? (
          <span
            className={cn(
              "flex items-center gap-1.5 text-xs",
              overdue ? "text-presence-busy" : "text-muted",
            )}
          >
            <CalendarDays className="size-3.5" />
            {dueLabel}
          </span>
        ) : (
          <span />
        )}

        <span
          className={cn("size-2 rounded-full", statusMeta.dotClass)}
          aria-hidden
        />
      </div>
    </article>
  );
}

export default TaskCard;
