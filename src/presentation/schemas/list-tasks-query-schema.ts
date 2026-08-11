import { z } from "zod";

export const listTasksQuerySchema = z
  .object({
    status: z.string().optional(),
  })
  .strict();
