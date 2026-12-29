import { z } from "zod";
import { TASK_STATUSES } from "../../services/taskService";

const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title must be at most 120 characters"),
  tag: z
    .string()
    .trim()
    .min(1, "Tag is required")
    .max(40, "Tag must be at most 40 characters"),
  status: z.enum(TASK_STATUSES),
  description: z
    .string()
    .trim()
    .max(500, "Description must be at most 500 characters")
    .optional(),
  dueDate: z.string().optional(),
});

type TaskFormInput = z.infer<typeof taskSchema>;

export { taskSchema };
export type { TaskFormInput };
