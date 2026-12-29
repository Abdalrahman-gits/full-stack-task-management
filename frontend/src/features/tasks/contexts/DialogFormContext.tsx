import type { Task, TaskStatus } from "@/services/taskService";
import { createContext, useContext, useState, type ReactNode } from "react";

type DialogFormContextType = {
  formOpen: boolean;
  editingTask: Task | null;
  defaultStatus: TaskStatus;
  openCreateDialog: (status: TaskStatus) => void;
  openEditDialog: (task: Task) => void;
  handleFormOpenChange: (open: boolean) => void;
};

const DialogFormContext = createContext<DialogFormContextType | null>(null);

function DialogFormProvider({ children }: { children: ReactNode }) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>("todo");

  function openCreateDialog(status: TaskStatus) {
    setEditingTask(null);
    setDefaultStatus(status);
    setFormOpen(true);
  }

  function openEditDialog(task: Task) {
    setEditingTask(task);
    setFormOpen(true);
  }

  function handleFormOpenChange(open: boolean) {
    setFormOpen(open);

    if (!open) {
      setEditingTask(null);
    }
  }

  return (
    <DialogFormContext.Provider
      value={{
        formOpen,
        editingTask,
        defaultStatus,
        openCreateDialog,
        openEditDialog,
        handleFormOpenChange,
      }}
    >
      {children}
    </DialogFormContext.Provider>
  );
}

/* eslint-disable react-refresh/only-export-components */

export function useDialogForm() {
  const context = useContext(DialogFormContext);
  if (!context)
    throw new Error(
      "Dialog form context has been used outside it's own provider",
    );

  return context;
}

export default DialogFormProvider;
