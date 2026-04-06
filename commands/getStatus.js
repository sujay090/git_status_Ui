import { exec } from "node:child_process";

function getStatus() {
  return new Promise((resolve, reject) => {
    exec("git status --short", (error, stdout, stderr) => {
      if (error) {
        reject("Not a git repository or git is not installed");
        return;
      }
      const lines = stdout.trim().split("\n").filter(Boolean);

      const modified = lines.filter(
        (l) => l.startsWith(" M") || l.startsWith("M "),
      ).length;
      const untracked = lines.filter((l) => l.startsWith("??")).length;
      const added = lines.filter(
        (l) => l.startsWith(" A") || l.startsWith("A "),
      ).length;
      const deleted = lines.filter(
        (l) => l.startsWith(" D") || l.startsWith("D "),
      ).length;

      resolve({ modified, untracked, added, deleted, raw: stdout.trim() });
    });
  });
}

export default getStatus;
