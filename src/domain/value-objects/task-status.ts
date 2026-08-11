import { DomainError } from "@/domain/errors/domain-error";

const TASK_STATUS_VALUES = ["todo", "in_progress", "done"] as const;

type TaskStatusValue = (typeof TASK_STATUS_VALUES)[number];

export class TaskStatus {
  private readonly value: TaskStatusValue;

  private constructor(value: TaskStatusValue) {
    this.value = value;
  }

  static create(value: string): TaskStatus {
    if (!TASK_STATUS_VALUES.includes(value as TaskStatusValue)) {
      throw new DomainError(`status must be one of: ${TASK_STATUS_VALUES.join(", ")}`);
    }
    return new TaskStatus(value as TaskStatusValue);
  }

  toString(): TaskStatusValue {
    return this.value;
  }
}
