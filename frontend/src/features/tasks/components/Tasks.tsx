import { useMemo } from "react";
import type { Task, TaskStatus } from "../../../services/taskService";
import { TASK_STATUS_ORDER } from "../constants";
import TasksColumnSkeleton from "./TasksColumnSkeleton";
import TasksColumn from "./TasksColumn";
import { useSearchParams } from "react-router";

type TasksProps = {
  tasks: Task[];
  isLoading: boolean;
};

function normalize(value: string) {
  return value?.toLowerCase().replace(/[\s_-]/g, "");
}

function taskFilter(query: string) {
  const normalizedQuery = normalize(query);

  return (task: Task) => {
    return [task.title, task.description ?? "", task.status, task.tag].some(
      (val) => normalize(val).includes(normalizedQuery),
    );
  };
}

function Tasks({ tasks, isLoading }: TasksProps) {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") ?? "";

  const groupedTasks = useMemo(() => {
    const filteredTasks = tasks.filter(taskFilter(query));
    const groups: Record<TaskStatus, Task[]> = {
      todo: [],
      in_progress: [],
      done: [],
    };

    filteredTasks.forEach((task) => {
      groups[task.status].push(task);
    });

    return groups;
  }, [tasks, query]);

  return (
    <div className="flex min-h-0 flex-1 gap-3 overflow-x-auto pb-2">
      {isLoading
        ? TASK_STATUS_ORDER.map((status) => (
            <TasksColumnSkeleton key={status} />
          ))
        : TASK_STATUS_ORDER.map((status) => (
            <TasksColumn
              key={status}
              status={status}
              tasks={groupedTasks[status]}
            />
          ))}
    </div>
  );
}

export default Tasks;
