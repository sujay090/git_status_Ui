import { exec } from "node:child_process";

function getLogs(limit = 10) {
  return new Promise((resolve, reject) => {
    // %h = short hash, %an = author name, %ar = time ago, %s = subject (message)
    const format = "--pretty=format:%h||%an||%ar||%s";
    exec(`git log ${format} -${limit}`, (error, stdout, stderr) => {
      if (error) {
        reject("Could not get git log.");
        return;
      }
      const commits = stdout
        .trim()
        .split("\n")
        .filter(Boolean)
        .map((commit) => {
          const [hash, author, time, ...subject] = commit.split("||");
          return { hash, author, time, message: subject.join("||") };
        });
      resolve(commits);
    });
  });
}

export default getLogs;
