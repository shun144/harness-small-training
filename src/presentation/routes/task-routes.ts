import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import type { createTaskDependencies } from "@/infrastructure/di/create-task-dependencies";
import { presentTaskList } from "@/presentation/presenters/task-list-presenter";
import { presentTask } from "@/presentation/presenters/task-presenter";
import { createTaskSchema } from "@/presentation/schemas/create-task-schema";
import { listTasksQuerySchema } from "@/presentation/schemas/list-tasks-query-schema";
import { updateTaskSchema } from "@/presentation/schemas/update-task-schema";

type TaskDependencies = ReturnType<typeof createTaskDependencies>;

export function createTaskRoutes(deps: TaskDependencies) {
  const app = new Hono();

  app.post(
    "/",
    zValidator("json", createTaskSchema, (result, c) => {
      if (!result.success) {
        const message = result.error.issues[0]?.message ?? "invalid request";
        return c.json({ error: { code: "VALIDATION_ERROR", message } }, 400);
      }
    }),
    async (c) => {
      const input = c.req.valid("json");
      const output = await deps.createTaskUseCase.execute(input);
      return c.json(presentTask(output), 201);
    },
  );

  app.get(
    "/",
    zValidator("query", listTasksQuerySchema, (result, c) => {
      if (!result.success) {
        const message = result.error.issues[0]?.message ?? "invalid request";
        return c.json({ error: { code: "VALIDATION_ERROR", message } }, 400);
      }
    }),
    async (c) => {
      const query = c.req.valid("query");
      const output = await deps.listTasksUseCase.execute(query);
      return c.json(presentTaskList(output), 200);
    },
  );

  app.get("/:id", async (c) => {
    const id = c.req.param("id");
    const output = await deps.getTaskUseCase.execute(id);
    return c.json(presentTask(output), 200);
  });

  app.patch(
    "/:id",
    zValidator("json", updateTaskSchema, (result, c) => {
      if (!result.success) {
        const message = result.error.issues[0]?.message ?? "invalid request";
        return c.json({ error: { code: "VALIDATION_ERROR", message } }, 400);
      }
    }),
    async (c) => {
      const id = c.req.param("id");
      const input = c.req.valid("json");
      const output = await deps.updateTaskUseCase.execute(id, input);
      return c.json(presentTask(output), 200);
    },
  );

  app.delete("/:id", async (c) => {
    const id = c.req.param("id");
    await deps.deleteTaskUseCase.execute(id);
    return c.body(null, 204);
  });

  return app;
}
