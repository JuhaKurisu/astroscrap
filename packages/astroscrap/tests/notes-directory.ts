import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll } from "vite-plus/test";

export function createNotesDirectory() {
  const root = mkdtempSync(join(tmpdir(), "astroscrap-test-"));
  const scraps = join(root, "scraps");
  mkdirSync(scraps);
  for (const name of ["start", "astro"]) writeFileSync(join(scraps, `${name}.md`), "");
  afterAll(() => rmSync(root, { recursive: true, force: true }));
  return root;
}
