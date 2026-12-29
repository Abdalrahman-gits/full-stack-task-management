import { Loader2, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/ui/alert-dialog";
import { useDeleteTask } from "../useDeleteTask";
import { useTaskToDelete } from "../contexts/TaskToDeleteContext";

function DeleteTaskDialog() {
  const { taskToDelete: task, handleDeleteOpenChange } = useTaskToDelete();
  const deleteTask = useDeleteTask();

  const open = Boolean(task);

  function handleDeleteTask() {
    if (!task) return;

    deleteTask.mutate(task._id, {
      onSuccess: () => handleDeleteOpenChange(false),
    });
  }

  return (
    <AlertDialog open={open} onOpenChange={handleDeleteOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete task?</AlertDialogTitle>
          <AlertDialogDescription>
            {task
              ? `"${task.title}" will be permanently removed.`
              : "This task will be permanently removed."}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteTask.isPending}>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            variant="destructive"
            onClick={handleDeleteTask}
            disabled={deleteTask.isPending}
          >
            {deleteTask.isPending ? (
              <Loader2 className="size-4.5 animate-spin" />
            ) : (
              <Trash2 />
            )}
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default DeleteTaskDialog;
