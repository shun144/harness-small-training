import type { TaskOutput } from "@/application/dto/task-output";
import { TaskNotFoundError } from "@/application/errors/task-not-found-error";
import type { TaskRepository } from "@/domain/repositories/task-repository";
import { TaskId } from "@/domain/value-objects/task-id";

export class GetTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string): Promise<TaskOutput> {
    const taskId = TaskId.create(id);
    const task = await this.taskRepository.findById(taskId);
    if (!task) {
      throw new TaskNotFoundError(id);
    }

    return {
      id: task.id.toString(),
      title: task.title.toString(),
      description: task.description.toString(),
      status: task.status.toString(),
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString(),
    };
  }
}
