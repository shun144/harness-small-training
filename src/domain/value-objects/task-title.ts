import { DomainError } from "@/domain/errors/domain-error";

const MAX_TITLE_LENGTH = 200;

export class TaskTitle {
  private readonly value: string;

  private constructor(value: string) {
    this.value = value;
  }

  static create(value: string): TaskTitle {
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      throw new DomainError("title must not be empty");
    }
    if (trimmed.length > MAX_TITLE_LENGTH) {
      throw new DomainError(`title must be ${MAX_TITLE_LENGTH} characters or fewer`);
    }
    return new TaskTitle(trimmed);
  }

  toString(): string {
    return this.value;
  }
}
