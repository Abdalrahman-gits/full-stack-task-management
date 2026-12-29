import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiError } from "../../services/apiClient";
import { deleteTask, type Task } from "../../services/taskService";
import { tasksQueryKey } from "./useTasks";

type DeleteTaskContext = {
  previous?: Task[];
};

function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation<void, unknown, string, DeleteTaskContext>({
    mutationFn: deleteTask,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: tasksQueryKey });

      const previous = queryClient.getQueryData<Task[]>(tasksQueryKey);

      queryClient.setQueryData<Task[]>(tasksQueryKey, (tasks = []) =>
        tasks.filter((task) => task._id !== id),
      );

      return { previous };
    },
    onError: (error, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(tasksQueryKey, context.previous);
      }

      toast.error(getApiError(error)?.message ?? "Could not delete task");
    },
    onSuccess: () => {
      toast.success("Task deleted");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: tasksQueryKey });
    },
  });
}

export { useDeleteTask };
