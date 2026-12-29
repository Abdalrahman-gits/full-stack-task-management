import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../../services/taskService";

const tasksQueryKey = ["tasks"] as const;

function useTasks() {
  return useQuery({
    queryKey: tasksQueryKey,
    queryFn: getTasks,
  });
}

export { tasksQueryKey, useTasks };
