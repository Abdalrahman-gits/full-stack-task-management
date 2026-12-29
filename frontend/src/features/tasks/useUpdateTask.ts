import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiError } from "../../services/apiClient";
import {
  updateTask,
  type Task,
  type TaskPayload,
} from "../../services/taskService";
import { tasksQueryKey } from "./useTasks";

type UpdateTaskVariables = {
  id: string;
  payload: Partial<TaskPayload>;
};

type UpdateTaskContext = {
  previous?: Task[];
};

function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation<Task, unknown, UpdateTaskVariables, UpdateTaskContext>({
    mutationFn: ({ id, payload }) => updateTask(id, payload),
    onMutate: async ({ id, payload }) => {
      await queryClient.cancelQueries({ queryKey: tasksQueryKey });

      const previous = queryClient.getQueryData<Task[]>(tasksQueryKey);

      queryClient.setQueryData<Task[]>(tasksQueryKey, (tasks = []) =>
        tasks.map((task) => (task._id === id ? { ...task, ...payload } : task)),
      );

      return { previous };
    },
    onError: (error, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(tasksQueryKey, context.previous);
      }

      toast.error(getApiError(error)?.message ?? "Could not update task");
    },
    onSuccess: () => {
      toast.success("Task updated");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: tasksQueryKey });
    },
  });
}

export { useUpdateTask };
