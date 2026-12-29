import { Button } from "@/ui/button";
import { Plus } from "lucide-react";
import { useDialogForm } from "../contexts/DialogFormContext";

function TasksPageHeader({ tasksCount }: { tasksCount: number }) {
  const { openCreateDialog } = useDialogForm();

  return (
    <div className="flex items-end justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-ink text-2xl font-bold">Task</h1>
        <p className="text-muted text-sm max-sm:hidden">
          {tasksCount} {tasksCount === 1 ? "task" : "tasks"} across your board
        </p>
      </div>

      <Button size="sm" onClick={() => openCreateDialog("todo")}>
        <Plus className="size-4" />
        <span className="max-sm:hidden">New task</span>
      </Button>
    </div>
  );
}

export default TasksPageHeader;
