import { describe, expect, it } from "vitest";
import { DomainError } from "@/domain/errors/domain-error";
import { TaskId } from "@/domain/value-objects/task-id";

describe("TaskId", () => {
  it("generateはUUID形式の値を生成する", () => {
    const id = TaskId.generate();
    expect(id.toString()).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    );
  });

  it("UUID形式でない文字列を指定するとDomainErrorを投げる", () => {
    expect(() => TaskId.create("not-a-uuid")).toThrow(DomainError);
  });

  it("同じ値のTaskId同士はequalsでtrueを返す", () => {
    const id = TaskId.generate();
    const same = TaskId.create(id.toString());
    expect(id.equals(same)).toBe(true);
  });
});
