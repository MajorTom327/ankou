import { join } from "node:path";
import { Archive } from "bun";
import { s3 } from "../utils/s3";
import {
  findMatchingVersion,
  listAvailableVersion,
  skillArchiveKey,
} from "../utils/version";

export async function installPackage(skillName: string, version?: string) {
  const availableVersion = await listAvailableVersion(skillName);
  const downloadableVersion = findMatchingVersion(availableVersion, version);

  if (!downloadableVersion) throw new Error("No version available there!");

  console.log(`Installing ${skillName}@${downloadableVersion}`);

  const archiveKey = skillArchiveKey(skillName, downloadableVersion);

  const skillArchive = new Archive(await s3.file(archiveKey).bytes());

  await skillArchive.extract(
    join(process.cwd(), `.claude/skills/${skillName}`),
  );
  return {
    skill: skillName,
    version: downloadableVersion,
  };
}
