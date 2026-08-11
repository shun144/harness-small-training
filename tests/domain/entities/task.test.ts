import { describe, expect, it, vi } from "vitest";
import { Task } from "@/domain/entities/task";
import { TaskDescription } from "@/domain/value-objects/task-description";
import { TaskId } from "@/domain/value-objects/task-id";
import { TaskStatus } from "@/domain/value-objects/task-status";
import { TaskTitle } from "@/domain/value-objects/task-title";

function buildTask() {
  const now = new Date("2026-01-01T00:00:00.000Z");
  return Task.create({
    id: TaskId.generate(),
    title: TaskTitle.create("買い物"),
    description: TaskDescription.create(""),
    status: TaskStatus.create("todo"),
    createdAt: now,
    updatedAt: now,
  });
}

describe("Task", () => {
  it("withStatusは新しいインスタンスを返しstatusとupdatedAtが変わる", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-02T00:00:00.000Z"));

    const task = buildTask();
    const updated = task.withStatus(TaskStatus.create("done"));

    expect(updated).not.toBe(task);
    expect(updated.status.toString()).toBe("done");
    expect(updated.updatedAt).toEqual(new Date("2026-01-02T00:00:00.000Z"));
    expect(task.status.toString()).toBe("todo");

    vi.useRealTimers();
  });

  it("withTitleは元インスタンスのtitleを変更しない", () => {
    const task = buildTask();
    const updated = task.withTitle(TaskTitle.create("掃除"));

    expect(updated.title.toString()).toBe("掃除");
    expect(task.title.toString()).toBe("買い物");
  });
});
