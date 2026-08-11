import { beforeEach, describe, expect, it } from "vitest";
import { CreateTaskUseCase } from "@/application/usecases/create-task-usecase";
import { ListTasksUseCase } from "@/application/usecases/list-tasks-usecase";
import { InMemoryTaskRepository } from "@/infrastructure/repositories/in-memory-task-repository";

describe("ListTasksUseCase", () => {
  let repository: InMemoryTaskRepository;
  let createUseCase: CreateTaskUseCase;
  let useCase: ListTasksUseCase;

  beforeEach(() => {
    repository = new InMemoryTaskRepository();
    createUseCase = new CreateTaskUseCase(repository);
    useCase = new ListTasksUseCase(repository);
  });

  it("絞り込みなしの場合、登録順で全件返す", async () => {
    await createUseCase.execute({ title: "1件目" });
    await createUseCase.execute({ title: "2件目" });

    const output = await useCase.execute({});

    expect(output.total).toBe(2);
    expect(output.tasks.map((t) => t.title)).toEqual(["1件目", "2件目"]);
  });

  it("statusで絞り込むと該当statusのみ返す", async () => {
    await createUseCase.execute({ title: "todoのまま" });
    await createUseCase.execute({ title: "完了済み", status: "done" });

    const output = await useCase.execute({ status: "done" });

    expect(output.total).toBe(1);
    expect(output.tasks[0]?.title).toBe("完了済み");
  });
});
