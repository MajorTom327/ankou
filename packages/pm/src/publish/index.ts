import { s3 } from "../utils/s3";
import { skillArchiveKey } from "../utils/version";
import { buildArchive } from "./build-archive";
import { loadSkillConfig } from "./load-skill-config";

/**
 * Publishing a skill to registry
 * @param path The path to the skill directory
 */
export async function publish(path: string) {
  const config = await loadSkillConfig(path);

  const archive = await buildArchive(config.directory);

  const key = skillArchiveKey(config.name, config.version);
  console.log(`Publishing ${key}`);

  if (await s3.exists(key))
    throw new Error("The version of this skill already exist!");
  await s3.write(key, archive);
}
