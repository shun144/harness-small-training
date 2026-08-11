import { beforeEach, describe, expect, it } from "vitest";
import { TaskNotFoundError } from "@/application/errors/task-not-found-error";
import { CreateTaskUseCase } from "@/application/usecases/create-task-usecase";
import { DeleteTaskUseCase } from "@/application/usecases/delete-task-usecase";
import { GetTaskUseCase } from "@/application/usecases/get-task-usecase";
import { InMemoryTaskRepository } from "@/infrastructure/repositories/in-memory-task-repository";

describe("DeleteTaskUseCase", () => {
  let repository: InMemoryTaskRepository;
  let createUseCase: CreateTaskUseCase;
  let getUseCase: GetTaskUseCase;
  let useCase: DeleteTaskUseCase;

  beforeEach(() => {
    repository = new InMemoryTaskRepository();
    createUseCase = new CreateTaskUseCase(repository);
    getUseCase = new GetTaskUseCase(repository);
    useCase = new DeleteTaskUseCase(repository);
  });

  it("存在するタスクを削除すると以降取得できなくなる", async () => {
    const created = await createUseCase.execute({ title: "買い物" });

    await useCase.execute(created.id);

    await expect(getUseCase.execute(created.id)).rejects.toThrow(TaskNotFoundError);
  });

  it("存在しないidを指定するとTaskNotFoundErrorを投げる", async () => {
    await expect(useCase.execute("11111111-1111-1111-1111-111111111111")).rejects.toThrow(
      TaskNotFoundError,
    );
  });
});
