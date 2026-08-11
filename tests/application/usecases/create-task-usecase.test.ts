import { beforeEach, describe, expect, it } from "vitest";
import { CreateTaskUseCase } from "@/application/usecases/create-task-usecase";
import { DomainError } from "@/domain/errors/domain-error";
import { InMemoryTaskRepository } from "@/infrastructure/repositories/in-memory-task-repository";

describe("CreateTaskUseCase", () => {
  let repository: InMemoryTaskRepository;
  let useCase: CreateTaskUseCase;

  beforeEach(() => {
    repository = new InMemoryTaskRepository();
    useCase = new CreateTaskUseCase(repository);
  });

  it("titleのみ指定した場合、description空文字・status todoで作成する", async () => {
    const output = await useCase.execute({ title: "買い物" });

    expect(output.title).toBe("買い物");
    expect(output.description).toBe("");
    expect(output.status).toBe("todo");
    expect(output.id).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("titleが空文字ならDomainErrorを投げる", async () => {
    await expect(useCase.execute({ title: "" })).rejects.toThrow(DomainError);
  });
});
