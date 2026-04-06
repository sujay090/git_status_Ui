import { exec } from "node:child_process";

function getBranch() {
  return new Promise((resolve, reject) => {
    exec("git branch --show-current", (error, stdout, stderr) => {
      if (error) {
        reject("Not a git repository or git is not installed");
        return;
      }
      resolve(stdout.trim());
    });
  });
}

export default getBranch;
