import type { ApiSuccess } from "../types/api";
import { api } from "./apiClient";

export const TASK_STATUSES = ["todo", "in_progress", "done"] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number];

export type Task = {
  _id: string;
  tag: string;
  title: string;
  status: TaskStatus;
  description?: string;
  dueDate?: string;
};

export type TaskPayload = {
  tag: string;
  title: string;
  status?: TaskStatus;
  description?: string;
  dueDate?: string;
};

type TasksResponse = ApiSuccess<{ tasks: Task[] }>;
type TaskResponse = ApiSuccess<{ task: Task }>;

export async function getTasks(): Promise<Task[]> {
  const { data } = await api.get<TasksResponse>("/tasks");
  return data.data.tasks;
}

export async function createTask(payload: TaskPayload): Promise<Task> {
  const { data } = await api.post<TaskResponse>("/tasks", payload);
  return data.data.task;
}

export async function updateTask(
  id: string,
  payload: Partial<TaskPayload>,
): Promise<Task> {
  const { data } = await api.patch<TaskResponse>(`/tasks/${id}`, payload);
  return data.data.task;
}

export async function deleteTask(id: string): Promise<void> {
  await api.delete(`/tasks/${id}`);
}
