import { randomUUID } from "node:crypto";
import { DomainError } from "@/domain/errors/domain-error";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export class TaskId {
  private readonly value: string;

  private constructor(value: string) {
    this.value = value;
  }

  static generate(): TaskId {
    return new TaskId(randomUUID());
  }

  static create(value: string): TaskId {
    if (!UUID_PATTERN.test(value)) {
      throw new DomainError("task id must be a valid UUID");
    }
    return new TaskId(value);
  }

  toString(): string {
    return this.value;
  }

  equals(other: TaskId): boolean {
    return this.value === other.value;
  }
}
