import type { CreateTaskInput } from "@/application/dto/create-task-input";
import type { TaskOutput } from "@/application/dto/task-output";
import { Task } from "@/domain/entities/task";
import type { TaskRepository } from "@/domain/repositories/task-repository";
import { TaskDescription } from "@/domain/value-objects/task-description";
import { TaskId } from "@/domain/value-objects/task-id";
import { TaskStatus } from "@/domain/value-objects/task-status";
import { TaskTitle } from "@/domain/value-objects/task-title";

export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: CreateTaskInput): Promise<TaskOutput> {
    const now = new Date();
    const task = Task.create({
      id: TaskId.generate(),
      title: TaskTitle.create(input.title),
      description: TaskDescription.create(input.description ?? ""),
      status: TaskStatus.create(input.status ?? "todo"),
      createdAt: now,
      updatedAt: now,
    });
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
