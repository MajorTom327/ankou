import { semver } from "bun";
import { s3 } from "./s3";

export function skillArchivePrefix(skillName: string) {
  return `skills/${skillName}/`;
}

export function skillArchiveKey(skillName: string, version: string) {
  return `${skillArchivePrefix(skillName)}${version}.zip`;
}

export async function listAvailableVersion(skillName: string) {
  const prefix = skillArchivePrefix(skillName);

  const upload = await s3.list({ prefix });

  return (
    upload.contents?.map((e) =>
      e.key.replace(".zip", "").replace(prefix, ""),
    ) ?? []
  ).sort((a, b) => semver.order(b, a));
}

export function findMatchingVersion(
  availableVersion: string[],
  version?: string,
): string | null {
  const versions = orderVersion(availableVersion);
  if (versions.length === 0) return null;

  if (!version) return versions.at(0) ?? null;

  return versions.find((v) => semver.satisfies(v, version)) ?? null;
}

export function orderVersion(versions: string[]): string[] {
  return versions.sort((a, b) => semver.order(b, a));
}
