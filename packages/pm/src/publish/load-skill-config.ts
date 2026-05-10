import { join } from "node:path";
import { TOML } from "bun";
import { readdir, readfile } from "../utils/fs";
import { skillConfigSchema } from "./skill-config";

export async function loadSkillConfig(path: string) {
  const files = await readdir(path);

  if (!files.includes("skill.toml"))
    throw new Error("No skill.toml config for the skill");
  if (!files.includes("SKILL.md"))
    throw new Error("No SKILL.md in the directory");

  const configString = await readfile(join(path, "skill.toml"));
  const config = skillConfigSchema.parse(TOML.parse(configString));

  return {
    name: config.package.name,
    version: config.package.version,
    directory: path,
  };
}
