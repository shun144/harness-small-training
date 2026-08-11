import type { TaskOutput } from "@/application/dto/task-output";

export interface ListTasksOutput {
  tasks: TaskOutput[];
  total: number;
}
