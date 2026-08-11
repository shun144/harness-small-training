import type { Task } from "@/domain/entities/task";
import type { TaskRepository } from "@/domain/repositories/task-repository";
import type { TaskId } from "@/domain/value-objects/task-id";
import type { TaskStatus } from "@/domain/value-objects/task-status";

export class InMemoryTaskRepository implements TaskRepository {
  private readonly tasks = new Map<string, Task>();

  async save(task: Task): Promise<void> {
    this.tasks.set(task.id.toString(), task);
  }

  async findById(id: TaskId): Promise<Task | undefined> {
    return this.tasks.get(id.toString());
  }

  async findAll(filter?: { status?: TaskStatus }): Promise<Task[]> {
    const all = Array.from(this.tasks.values());
    if (!filter?.status) {
      return all;
    }
    const targetStatus = filter.status.toString();
    return all.filter((task) => task.status.toString() === targetStatus);
  }

  async delete(id: TaskId): Promise<void> {
    this.tasks.delete(id.toString());
  }
}
