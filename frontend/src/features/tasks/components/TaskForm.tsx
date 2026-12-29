import type { Task, TaskPayload, TaskStatus } from "@/services/taskService";

import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema, type TaskFormInput } from "../schema";

import {
  TASK_STATUS_META,
  TASK_STATUS_ORDER,
  TASK_TAG_SUGGESTIONS,
} from "../constants";

import { useCreateTask } from "../useCreateTask";
import { useUpdateTask } from "../useUpdateTask";

import { DialogClose, DialogFooter } from "@/ui/dialog";
import { Button } from "@/ui/button";
import FormField from "@/features/auth/components/FormField";
import Select from "@/features/auth/components/Select";
import TextArea from "@/features/auth/components/TextArea";

type TaskFormProps = {
  defaultStatus: TaskStatus;
  onOpenChange: (open: boolean) => void;
  task: Task | null;
};

function TaskForm({
  defaultStatus = "todo",
  onOpenChange,
  task,
}: TaskFormProps) {
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();

  const isPending = createTask.isPending || updateTask.isPending;
  const isEditing = Boolean(task);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormInput>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task?.title ?? "",
      tag: task?.tag ?? "",
      status: task?.status ?? defaultStatus,
      description: task?.description ?? "",
      dueDate: task?.dueDate ?? "",
    },
  });

  const onSubmit = handleSubmit((values) => {
    const payload: TaskPayload = {
      title: values.title,
      tag: values.tag,
      status: values.status,
      ...(values.description ? { description: values.description } : {}),
      ...(values.dueDate
        ? { dueDate: new Date(`${values.dueDate}T00:00:00`).toISOString() }
        : {}),
    };

    const onSuccess = () => onOpenChange(false);

    if (task) {
      updateTask.mutate({ id: task._id, payload }, { onSuccess });
      return;
    }

    createTask.mutate(payload, { onSuccess });
  });

  return (
    <form
      id="task-form"
      className="flex min-h-0 flex-1 flex-col gap-4"
      onSubmit={onSubmit}
      noValidate
    >
      <div className="flex-1 space-y-4 overflow-y-auto">
        <FormField
          id="task-title"
          label="Title"
          placeholder="what needs to be done?"
          aria-invalid={errors.title ? true : undefined}
          {...register("title")}
          error={errors.title?.message}
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <FormField
            id="task-tag"
            label="Tag"
            list="task-tag-options"
            placeholder="Design"
            aria-invalid={errors.tag ? true : undefined}
            {...register("tag")}
            error={errors.tag?.message}
          />
          <datalist id="task-tag-options">
            {TASK_TAG_SUGGESTIONS.map((tag) => (
              <option key={tag} value={tag} />
            ))}
          </datalist>

          <Select
            id="task-status"
            label="Status"
            aria-invalid={errors.status ? true : undefined}
            {...register("status")}
            error={errors.status?.message}
          >
            {TASK_STATUS_ORDER.map((status) => (
              <option key={status} value={status}>
                {TASK_STATUS_META[status].label}
              </option>
            ))}
          </Select>
        </div>

        <FormField
          type="date"
          label="Due date"
          id="task-due-date"
          {...register("dueDate")}
        />

        <TextArea
          id="task-description"
          label="Description"
          rows={3}
          placeholder="Add more detail (optional)"
          aria-invalid={errors.description ? true : undefined}
          {...register("description")}
          error={errors.description?.message}
        />
      </div>

      <DialogFooter className="mt-2">
        <DialogClose render={<Button variant="outline" type="button" />}>
          Cancel
        </DialogClose>
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="size-4.5 animate-spin" />}
          {isEditing ? "Save changes" : "Create task"}
        </Button>
      </DialogFooter>
    </form>
  );
}

export default TaskForm;
