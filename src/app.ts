import { Hono } from "hono";
import { createTaskDependencies } from "@/infrastructure/di/create-task-dependencies";
import { errorHandler } from "@/presentation/middlewares/error-handler";
import { createHealthRoutes } from "@/presentation/routes/health-routes";
import { createTaskRoutes } from "@/presentation/routes/task-routes";

export function createApp() {
  const app = new Hono();
  const deps = createTaskDependencies();

  app.route("/health", createHealthRoutes());
  app.route("/api/tasks", createTaskRoutes(deps));

  app.onError(errorHandler);

  return app;
}
