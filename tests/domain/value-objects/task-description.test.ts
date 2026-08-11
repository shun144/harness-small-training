import { describe, expect, it } from "vitest";
import { DomainError } from "@/domain/errors/domain-error";
import { TaskDescription } from "@/domain/value-objects/task-description";

describe("TaskDescription", () => {
  it("空文字でも生成できる", () => {
    const description = TaskDescription.create("");
    expect(description.toString()).toBe("");
  });

  it("2001文字以上ならDomainErrorを投げる", () => {
    expect(() => TaskDescription.create("a".repeat(2001))).toThrow(DomainError);
  });

  it("2000文字ちょうどなら生成できる", () => {
    const description = TaskDescription.create("a".repeat(2000));
    expect(description.toString()).toBe("a".repeat(2000));
  });
});
