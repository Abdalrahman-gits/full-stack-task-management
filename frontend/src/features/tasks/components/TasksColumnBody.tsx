import type { Task } from "../../../services/taskService";
import TaskCard from "./TaskCard";

type TasksColumnBodyProps = {
  tasks: Task[];
};

function TasksColumnBody({ tasks }: TasksColumnBodyProps) {
  if (tasks.length === 0) {
    return (
      <div className="border-subtle text-muted rounded-14 flex min-h-[185px] items-center justify-center border border-dashed p-6 text-center text-xs">
        No tasks yet
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto pr-1 pb-2">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} />
      ))}
    </div>
  );
}

export default TasksColumnBody;
