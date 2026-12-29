import DeleteTaskDialog from "@/features/tasks/components/DeleteTaskDialog";
import TaskFormDialog from "@/features/tasks/components/TaskFormDialog";
import Tasks from "@/features/tasks/components/Tasks";
import TasksPageHeader from "@/features/tasks/components/TasksPageHeader";
import ErrorState from "@/ui/ErrorState";

import { getApiError } from "@/services/apiClient";
import { useTasks } from "../useTasks";

import DialogFormProvider from "@/features/tasks/contexts/DialogFormContext";
import TaskToDeleteProvider from "@/features/tasks/contexts/TaskToDeleteContext";

function TasksPage() {
  const { data: tasks = [], isLoading, isError, error, refetch } = useTasks();

  if (isError)
    return (
      <ErrorState
        message={getApiError(error)?.message ?? "Could not load tasks"}
        refetch={refetch}
        isLoading={isLoading}
      />
    );

  return (
    <DialogFormProvider>
      <TaskToDeleteProvider>
        <div className="flex min-h-0 flex-col gap-7">
          <TasksPageHeader tasksCount={tasks.length} />
          <Tasks tasks={tasks} isLoading={isLoading} />

          {/* Task Dialogs */}
          <TaskFormDialog />
          <DeleteTaskDialog />
        </div>
      </TaskToDeleteProvider>
    </DialogFormProvider>
  );
}

export default TasksPage;
