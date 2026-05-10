import { z } from "zod";

export const configSchema = z.object({
  skills: z.record(z.string(), z.string()),
  registry: z
    .object({
      accessKeyId: z.string().min(1),
      secretAccessKey: z.string().min(1),
      bucket: z.string().min(1),
      region: z.string().min(1),
      endpoint: z.string().min(1),
    })
    .optional(),
});

export type Config = z.infer<typeof configSchema>;
