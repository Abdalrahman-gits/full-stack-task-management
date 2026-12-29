import type { Task } from "@/services/taskService";
import { createContext, useContext, useState, type ReactNode } from "react";

type TaskToDeleteContextType = {
  taskToDelete: Task | null;
  handleTaskToDelete: (task: Task | null) => void;
  handleDeleteOpenChange: (open: boolean) => void;
};

const TaskToDeleteContext = createContext<TaskToDeleteContextType | null>(null);

function TaskToDeleteProvider({ children }: { children: ReactNode }) {
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  function handleTaskToDelete(task: Task | null) {
    setTaskToDelete(task);
  }

  function handleDeleteOpenChange(open: boolean) {
    if (!open) {
      setTaskToDelete(null);
    }
  }

  return (
    <TaskToDeleteContext.Provider
      value={{ taskToDelete, handleTaskToDelete, handleDeleteOpenChange }}
    >
      {children}
    </TaskToDeleteContext.Provider>
  );
}

/* eslint-disable react-refresh/only-export-components */

export function useTaskToDelete() {
  const context = useContext(TaskToDeleteContext);
  if (!context)
    throw new Error("Task to delete is used outside it's own provider");

  return context;
}

export default TaskToDeleteProvider;
