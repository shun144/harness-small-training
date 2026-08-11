import { beforeEach, describe, expect, it } from "vitest";
import { TaskNotFoundError } from "@/application/errors/task-not-found-error";
import { CreateTaskUseCase } from "@/application/usecases/create-task-usecase";
import { GetTaskUseCase } from "@/application/usecases/get-task-usecase";
import { InMemoryTaskRepository } from "@/infrastructure/repositories/in-memory-task-repository";

describe("GetTaskUseCase", () => {
  let repository: InMemoryTaskRepository;
  let createUseCase: CreateTaskUseCase;
  let useCase: GetTaskUseCase;

  beforeEach(() => {
    repository = new InMemoryTaskRepository();
    createUseCase = new CreateTaskUseCase(repository);
    useCase = new GetTaskUseCase(repository);
  });

  it("存在するidを指定すると該当タスクを返す", async () => {
    const created = await createUseCase.execute({ title: "買い物" });

    const output = await useCase.execute(created.id);

    expect(output.id).toBe(created.id);
  });

  it("存在しないidを指定するとTaskNotFoundErrorを投げる", async () => {
    await expect(useCase.execute("11111111-1111-1111-1111-111111111111")).rejects.toThrow(
      TaskNotFoundError,
    );
  });
});
