import { exec } from "node:child_process";

function getDiff() {
  return new Promise((resolve, reject) => {
    exec("git diff --stat HEAD~1 HEAD", (error, stdout, stderr) => {
      if (error) {
        resolve([]);
        return;
      }
      console.log(stdout.trim());
      const lines = stdout
        .trim()
        .split("\n")
        .filter(Boolean)
        .slice(0, -1)
        .map((line) => {
          const match = line.match(/(.+?)\s+\|\s+(\d+)\s+([+\-]+)/);
          if (match) {
            const additions = (match[3].match(/\+/g) || []).length;
            const deletions = (match[3].match(/-/g) || []).length;
            return {
              file: match[1].trim(),
              changes: parseInt(match[2]),
              additions,
              deletions,
            };
          }
          return null;
        })
        .filter(Boolean);
      resolve(lines);
    });
  });
}

export default getDiff;
