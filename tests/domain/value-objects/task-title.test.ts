import { describe, expect, it } from "vitest";
import { DomainError } from "@/domain/errors/domain-error";
import { TaskTitle } from "@/domain/value-objects/task-title";

describe("TaskTitle", () => {
  it("空文字ならDomainErrorを投げる", () => {
    expect(() => TaskTitle.create("")).toThrow(DomainError);
  });

  it("空白のみならDomainErrorを投げる", () => {
    expect(() => TaskTitle.create("   ")).toThrow(DomainError);
  });

  it("201文字以上ならDomainErrorを投げる", () => {
    expect(() => TaskTitle.create("a".repeat(201))).toThrow(DomainError);
  });

  it("200文字ちょうどなら生成できる", () => {
    const title = TaskTitle.create("a".repeat(200));
    expect(title.toString()).toBe("a".repeat(200));
  });

  it("前後の空白をトリムする", () => {
    const title = TaskTitle.create("  買い物  ");
    expect(title.toString()).toBe("買い物");
  });
});
