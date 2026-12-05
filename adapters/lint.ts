/*
node lint.ts
node lint.ts docs/ README.md
npx tsx lint.ts docs/
bun lint.ts docs/
*/

import { readdir, readFile, stat } from "node:fs/promises";
import { join, extname, relative } from "node:path";

const MAX_LINES = 300;
const IGNORED_DIRS = new Set(["node_modules", ".git", "dist", "build"]);

interface Violation {
  file: string;
  lines: number;
}

async function collectMarkdownFiles(target: string): Promise<string[]> {
  const info = await stat(target);

  if (info.isFile()) {
    return extname(target).toLowerCase() === ".md" ? [target] : [];
  }

  const files: string[] = [];
  const entries = await readdir(target, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isDirectory() && IGNORED_DIRS.has(entry.name)) {
      continue;
    }

    const fullPath = join(target, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectMarkdownFiles(fullPath)));
    } else if (entry.isFile() && extname(entry.name).toLowerCase() === ".md") {
      files.push(fullPath);
    }
  }

  return files;
}

function countLines(content: string): number {
  if (content.length === 0) return 0;
  return content.replace(/\r?\n$/, "").split(/\r?\n/).length;
}

async function main(): Promise<void> {
  const targets = process.argv.slice(2);
  const pathsToCheck = targets.length > 0 ? targets : ["."];

  const mdFiles = new Set<string>();
  for (const target of pathsToCheck) {
    for (const file of await collectMarkdownFiles(target)) {
      mdFiles.add(file);
    }
  }

  const violations: Violation[] = [];

  for (const file of mdFiles) {
    const content = await readFile(file, "utf8");
    const lines = countLines(content);

    if (lines > MAX_LINES) {
      violations.push({
        file: relative(process.cwd(), file) || file,
        lines,
      });
    }
  }

  if (violations.length > 0) {
    console.error(`Found ${violations.length} Markdown file(s) exceeding ${MAX_LINES} lines:\n`);
    for (const { file, lines } of violations) {
      console.error(`  ${file}: ${lines} lines (+${lines - MAX_LINES})`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(`All ${mdFiles.size} Markdown file(s) are within the ${MAX_LINES} line limit.`);
}

main().catch((err: unknown) => {
  console.error("Lint failed:", err);
  process.exitCode = 1;
});
