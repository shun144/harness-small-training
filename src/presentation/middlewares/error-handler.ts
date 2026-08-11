import type { ErrorHandler } from "hono";
import { TaskNotFoundError } from "@/application/errors/task-not-found-error";
import { DomainError } from "@/domain/errors/domain-error";

export const errorHandler: ErrorHandler = (err, c) => {
  if (err instanceof DomainError) {
    return c.json({ error: { code: "VALIDATION_ERROR", message: err.message } }, 400);
  }
  if (err instanceof TaskNotFoundError) {
    return c.json({ error: { code: "NOT_FOUND", message: err.message } }, 404);
  }
  return c.json({ error: { code: "INTERNAL_ERROR", message: "internal server error" } }, 500);
};
