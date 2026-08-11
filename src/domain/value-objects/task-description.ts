import { DomainError } from "@/domain/errors/domain-error";

const MAX_DESCRIPTION_LENGTH = 2000;

export class TaskDescription {
  private readonly value: string;

  private constructor(value: string) {
    this.value = value;
  }

  static create(value: string): TaskDescription {
    if (value.length > MAX_DESCRIPTION_LENGTH) {
      throw new DomainError(`description must be ${MAX_DESCRIPTION_LENGTH} characters or fewer`);
    }
    return new TaskDescription(value);
  }

  toString(): string {
    return this.value;
  }
}
