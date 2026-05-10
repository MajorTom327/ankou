import { join } from "node:path";
import { file, JSON5, write } from "bun";
import { type Config, configSchema } from "./schema";

export async function loadConfig(path?: string) {
  const basePath = path ?? process.cwd();
  const content = await file(join(basePath, "ankou.json5")).text();

  return parseConfig(content);
}

export async function saveConfig(config: Config) {
  const basePath = process.cwd();

  const content = JSON5.stringify(config, null, 2);

  if (content) await write(join(basePath, "ankou.json5"), content);
}

export function parseConfig(content: string) {
  const config = configSchema.parse(JSON5.parse(content));

  return config;
}
