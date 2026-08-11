import { beforeEach, describe, expect, it } from "vitest";
import { TaskNotFoundError } from "@/application/errors/task-not-found-error";
import { CreateTaskUseCase } from "@/application/usecases/create-task-usecase";
import { UpdateTaskUseCase } from "@/application/usecases/update-task-usecase";
import { InMemoryTaskRepository } from "@/infrastructure/repositories/in-memory-task-repository";

describe("UpdateTaskUseCase", () => {
  let repository: InMemoryTaskRepository;
  let createUseCase: CreateTaskUseCase;
  let useCase: UpdateTaskUseCase;

  beforeEach(() => {
    repository = new InMemoryTaskRepository();
    createUseCase = new CreateTaskUseCase(repository);
    useCase = new UpdateTaskUseCase(repository);
  });

  it("statusのみ指定すると他フィールドは変更されない", async () => {
    const created = await createUseCase.execute({ title: "買い物", description: "牛乳" });

    const output = await useCase.execute(created.id, { status: "done" });

    expect(output.status).toBe("done");
    expect(output.title).toBe("買い物");
    expect(output.description).toBe("牛乳");
  });

  it("存在しないidを指定するとTaskNotFoundErrorを投げる", async () => {
    await expect(
      useCase.execute("11111111-1111-1111-1111-111111111111", { status: "done" }),
    ).rejects.toThrow(TaskNotFoundError);
  });
});
