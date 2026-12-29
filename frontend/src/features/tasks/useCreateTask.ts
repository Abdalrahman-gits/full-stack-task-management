import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getApiError } from "../../services/apiClient";
import {
  createTask,
  type Task,
  type TaskPayload,
} from "../../services/taskService";
import { tasksQueryKey } from "./useTasks";

function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation<Task, unknown, TaskPayload>({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tasksQueryKey });
      toast.success("Task created");
    },
    onError: (error) => {
      toast.error(getApiError(error)?.message ?? "Could not create task");
    },
  });
}

export { useCreateTask };
