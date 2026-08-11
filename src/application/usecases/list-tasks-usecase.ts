import type { ListTasksInput } from "@/application/dto/list-tasks-input";
import type { ListTasksOutput } from "@/application/dto/list-tasks-output";
import type { TaskRepository } from "@/domain/repositories/task-repository";
import { TaskStatus } from "@/domain/value-objects/task-status";

export class ListTasksUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: ListTasksInput): Promise<ListTasksOutput> {
    const status = input.status === undefined ? undefined : TaskStatus.create(input.status);
    const tasks = await this.taskRepository.findAll(status ? { status } : undefined);

    return {
      tasks: tasks.map((task) => ({
        id: task.id.toString(),
        title: task.title.toString(),
        description: task.description.toString(),
        status: task.status.toString(),
        createdAt: task.createdAt.toISOString(),
        updatedAt: task.updatedAt.toISOString(),
      })),
      total: tasks.length,
    };
  }
}
