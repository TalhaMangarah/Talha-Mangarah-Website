import { execFileSync } from "node:child_process";
import path from "node:path";

export interface Revision {
  hash: string;
  shortHash: string;
  date: Date;
  subject: string;
}

const cache = new Map<string, Revision[]>();

/**
 * Commits that touched a file (following renames), newest first.
 * Needs full git history at build time (CI checks out with fetch-depth: 0).
 * Add "[skip history]" to a commit message to hide it from a post's history.
 */
export function getRevisions(filePath: string): Revision[] {
  const rel = path.relative(process.cwd(), path.resolve(filePath));
  if (cache.has(rel)) return cache.get(rel)!;
  let revisions: Revision[] = [];
  try {
    const out = execFileSync("git", ["log", "--follow", "--format=%H%x1f%h%x1f%aI%x1f%s", "--", rel], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    revisions = out
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((line) => {
        const [hash, shortHash, date, subject] = line.split("\x1f");
        return { hash, shortHash, date: new Date(date), subject };
      })
      .filter((r) => !/\[skip history\]/i.test(r.subject));
  } catch {
    // not a git checkout, or git missing - just render no history
  }
  cache.set(rel, revisions);
  return revisions;
}
