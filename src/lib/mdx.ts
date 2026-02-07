import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";

export async function loadMdxFile(mdxPath: string) {
  const fullPath = path.join(process.cwd(), mdxPath);
  const raw = await fs.readFile(fullPath, "utf8");
  const parsed = matter(raw);
  return {
    content: parsed.content,
    data: parsed.data as Record<string, unknown>,
  };
}
