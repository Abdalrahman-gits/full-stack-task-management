import { cn } from "cn";
import { Plus } from "lucide-react";
import { Button } from "@/ui/button";
import type { TaskStatus } from "../../../services/taskService";
import { TASK_STATUS_META } from "../constants";
import { useDialogForm } from "../contexts/DialogFormContext";

type TasksColumnHeaderProps = {
  status: TaskStatus;
  count: number;
};

function TasksColumnHeader({ status, count }: TasksColumnHeaderProps) {
  const { openCreateDialog } = useDialogForm();

  const meta = TASK_STATUS_META[status];

  return (
    <header className="flex h-10 items-center justify-between px-1">
      <div className="flex items-center gap-2">
        <span className={cn("size-2 rounded-full", meta.dotClass)} />
        <h2 className="text-ink text-sm font-semibold">{meta.label}</h2>
        <span className="bg-input text-muted rounded-full px-2 py-0.5 text-[11px] font-semibold">
          {count}
        </span>
      </div>

      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => openCreateDialog(status)}
        aria-label={`Add task to ${meta.label}`}
        className="text-muted hover:text-ink"
      >
        <Plus />
      </Button>
    </header>
  );
}

export default TasksColumnHeader;
