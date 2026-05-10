import { z } from "zod";

export const skillConfigSchema = z.object({
  package: z.object({
    name: z.string().min(1),
    version: z.string().min(1),
  }),
});

export type SkillConfig = z.infer<typeof skillConfigSchema>;
