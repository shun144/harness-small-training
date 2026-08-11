import type { TaskOutput } from "@/application/dto/task-output";

export function presentTask(task: TaskOutput) {
  return {
    id: task.id,
    title: task.title,
    description: task.description,
    status: task.status,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  };
}
