import { Settings } from "lucide-react";
import BookIcon from "@/assets/BookOpen.svg?react";
import type { TaskStatus } from "../../services/taskService";

type StatusMeta = {
  label: string;
  dotClass: string;
};

const TASK_STATUS_META: Record<TaskStatus, StatusMeta> = {
  todo: { label: "To Do", dotClass: "bg-data-amber" },
  in_progress: { label: "In Progress", dotClass: "bg-accent-cyan" },
  done: { label: "Done", dotClass: "bg-data-green" },
};

const TASK_STATUS_ORDER: TaskStatus[] = ["todo", "in_progress", "done"];

const TASK_TAG_SUGGESTIONS = ["Design", "Research", "Planning", "Content"];

const DASHBOARD_LINKS = [
  { path: "/dashboard/tasks", icon: BookIcon, label: "tasks" },
  { path: "/settings", icon: Settings, label: "settings" },
];

const TAG_STYLES: Record<string, string> = {
  design: "bg-brand-tint text-brand-primary",
  research: "bg-accent-cyan-tint text-accent-cyan",
  planning: "bg-accent-orange-tint text-data-orange",
  content: "bg-data-green/10 text-data-green",
};

function getTagClass(tag: string) {
  return TAG_STYLES[tag.trim().toLowerCase()] ?? "bg-subtle text-muted";
}

export {
  TASK_STATUS_META,
  TASK_STATUS_ORDER,
  TASK_TAG_SUGGESTIONS,
  DASHBOARD_LINKS,
  getTagClass,
};
