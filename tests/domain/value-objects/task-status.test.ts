import { describe, expect, it } from "vitest";
import { DomainError } from "@/domain/errors/domain-error";
import { TaskStatus } from "@/domain/value-objects/task-status";

describe("TaskStatus", () => {
  it.each(["todo", "in_progress", "done"])("%sは有効な値として生成できる", (value) => {
    const status = TaskStatus.create(value);
    expect(status.toString()).toBe(value);
  });

  it("未定義の値ならDomainErrorを投げる", () => {
    expect(() => TaskStatus.create("unknown")).toThrow(DomainError);
  });
});
