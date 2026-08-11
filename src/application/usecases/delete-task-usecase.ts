import { TaskNotFoundError } from "@/application/errors/task-not-found-error";
import type { TaskRepository } from "@/domain/repositories/task-repository";
import { TaskId } from "@/domain/value-objects/task-id";

export class DeleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string): Promise<void> {
    const taskId = TaskId.create(id);
    const existing = await this.taskRepository.findById(taskId);
    if (!existing) {
      throw new TaskNotFoundError(id);
    }
    await this.taskRepository.delete(taskId);
  }
}
