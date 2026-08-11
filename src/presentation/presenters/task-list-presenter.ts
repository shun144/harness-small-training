import type { ListTasksOutput } from "@/application/dto/list-tasks-output";
import { presentTask } from "@/presentation/presenters/task-presenter";

export function presentTaskList(output: ListTasksOutput) {
  return {
    tasks: output.tasks.map(presentTask),
    total: output.total,
  };
}
