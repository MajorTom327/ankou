import { readdir as readdirNode } from "node:fs/promises";

export async function readdir(path: string): Promise<string[]> {
  return readdirNode(path);
}

export async function readfile(file: string): Promise<string> {
  return Bun.file(file).text();
}
