import { join } from "node:path";
import { Archive, Glob } from "bun";

export async function buildArchive(path: string) {
  const filter = new Glob("**/*");
  const files = Array.from(filter.scanSync(path));

  console.log("Adding files", files);

  const archiveFiles: Record<string, Uint8Array> = {};

  for (const file of files) {
    archiveFiles[file] = await Bun.file(join(path, file)).bytes();
  }

  const archive = new Archive(archiveFiles);

  return archive;
}
