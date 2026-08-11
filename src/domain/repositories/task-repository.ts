import type { Task } from "@/domain/entities/task";
import type { TaskId } from "@/domain/value-objects/task-id";
import type { TaskStatus } from "@/domain/value-objects/task-status";

export interface TaskRepository {
  save(task: Task): Promise<void>;
  findById(id: TaskId): Promise<Task | undefined>;
  findAll(filter?: { status?: TaskStatus }): Promise<Task[]>;
  delete(id: TaskId): Promise<void>;
}
