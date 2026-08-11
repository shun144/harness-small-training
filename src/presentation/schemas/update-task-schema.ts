import { z } from "zod";

export const updateTaskSchema = z
  .object({
    title: z.string().optional(),
    description: z.string().optional(),
    status: z.string().optional(),
  })
  .strict();
