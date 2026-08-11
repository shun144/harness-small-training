import { Hono } from "hono";

export function createHealthRoutes() {
  const app = new Hono();
  app.get("/", (c) => c.json({ status: "ok" }, 200));
  return app;
}
