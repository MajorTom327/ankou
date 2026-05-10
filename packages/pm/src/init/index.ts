import { join } from "node:path";
import { file, JSON5, write } from "bun";

/**
 * Initialize the project config for skill registry
 */
export async function init() {
  const basePath = process.cwd();
  const configPath = join(basePath, "ankou.json5");
  const haveConfig = await file(configPath).exists();

  if (haveConfig) {
    console.log("Config already exist!");
  }

  const content = JSON5.stringify(
    {
      skills: {},
    },
    null,
    2,
  );

  if (content) {
    await write(configPath, content);
  }
}
