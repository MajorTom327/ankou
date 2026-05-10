import { loadConfig, saveConfig } from "@ankou/config";
import { installPackage } from "../packages/install-package";

export async function add(skillName: string, version?: string) {
  const { version: installedVersion } = await installPackage(
    skillName,
    version,
  );

  const config = await loadConfig();
  config.skills[skillName] = `^${installedVersion}`;

  await saveConfig(config);
}
