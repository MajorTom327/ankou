import { loadConfig } from "@ankou/config";
import { installPackage } from "../packages/install-package";
/**
 * Installing all the skills present in the config
 */
export async function install() {
  const config = await loadConfig();

  const skills = Object.entries(config.skills);

  const result = (
    await Promise.all(
      skills.map(([skillName, version]) => {
        return installPackage(skillName, version)
          .then(() => null)
          .catch(() => skillName);
      }),
    )
  ).filter((el): el is NonNullable<string> => !!el);

  if (result.length > 0) {
    console.warn("Somes skills cannot be installed");
    for (const skill of result) {
      console.warn(`- ${skill}`);
    }
  }
}
