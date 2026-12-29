import type { Task, TaskStatus } from "../../../services/taskService";
import TasksColumnBody from "./TasksColumnBody";
import TasksColumnHeader from "./TasksColumnHeader";

type TasksColumnProps = {
  status: TaskStatus;
  tasks: Task[];
};

function TasksColumn({ status, tasks }: TasksColumnProps) {
  return (
    <section className="flex min-h-0 w-[235px] shrink-0 flex-col gap-3.5">
      <TasksColumnHeader status={status} count={tasks.length} />

      <TasksColumnBody tasks={tasks} />
    </section>
  );
}

export default TasksColumn;
