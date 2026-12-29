import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/ui/dialog";
import TaskForm from "./TaskForm";
import { useDialogForm } from "../contexts/DialogFormContext";

function TaskFormDialog() {
  const { formOpen, editingTask, defaultStatus, handleFormOpenChange } =
    useDialogForm();

  const isEditing = Boolean(editingTask);

  return (
    <Dialog open={formOpen} onOpenChange={handleFormOpenChange}>
      <DialogContent className="flex flex-col overflow-hidden max-sm:max-h-[90dvh] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-ink text-lg font-semibold">
            {isEditing ? "Edit task" : "New task"}
          </DialogTitle>
          <DialogDescription className="text-muted text-sm">
            {isEditing
              ? "Update the details of this task."
              : "Add a task to your board."}
          </DialogDescription>
        </DialogHeader>
        <TaskForm
          defaultStatus={defaultStatus}
          onOpenChange={handleFormOpenChange}
          task={editingTask}
        />
      </DialogContent>
    </Dialog>
  );
}

export default TaskFormDialog;
