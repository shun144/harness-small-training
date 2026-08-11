import type { TaskOutput } from "@/application/dto/task-output";
import type { UpdateTaskInput } from "@/application/dto/update-task-input";
import { TaskNotFoundError } from "@/application/errors/task-not-found-error";
import type { TaskRepository } from "@/domain/repositories/task-repository";
import { TaskDescription } from "@/domain/value-objects/task-description";
import { TaskId } from "@/domain/value-objects/task-id";
import { TaskStatus } from "@/domain/value-objects/task-status";
import { TaskTitle } from "@/domain/value-objects/task-title";

export class UpdateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string, input: UpdateTaskInput): Promise<TaskOutput> {
    const taskId = TaskId.create(id);
    const existing = await this.taskRepository.findById(taskId);
    if (!existing) {
      throw new TaskNotFoundError(id);
    }

    let task = existing;
    if (input.title !== undefined) {
      task = task.withTitle(TaskTitle.create(input.title));
    }
    if (input.description !== undefined) {
      task = task.withDescription(TaskDescription.create(input.description));
    }
    if (input.status !== undefined) {
      task = task.withStatus(TaskStatus.create(input.status));
    }

    await this.taskRepository.save(task);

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
