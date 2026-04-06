import { exec } from "node:child_process";

function getLogs(limit = 10) {
  return new Promise((resolve, reject) => {
    const safeLimit = Number.isInteger(limit) && limit > 0 ? limit : 10;

    // Use non-printable separators to avoid collisions with commit messages.
    // field sep = \x1f, record sep = \x1e
    const format = "--pretty=format:%h%x1f%an%x1f%ar%x1f%s%x1e";

    exec(`git log ${format} -n ${safeLimit}`, (error, stdout, stderr) => {
      if (error) {
        const msg = (stderr || error.message || "").trim();

        // Unborn branch / no commits yet
        if (
          msg.includes("does not have any commits yet") ||
          msg.includes("your current branch") ||
          msg.includes("unknown revision")
        ) {
          resolve([]);
          return;
        }

        reject(new Error(msg || "Could not get git log."));
        return;
      }

      const commits = stdout
        .split("\x1e")
        .map((row) => row.trim())
        .filter(Boolean)
        .map((row) => {
          const [hash = "", author = "", time = "", message = ""] =
            row.split("\x1f");
          return {
            hash: hash.trim(),
            author: author.trim() || "Unknown",
            time: time.trim() || "Unknown time",
            message: message.trim() || "(no message)",
          };
        });

      resolve(commits);
    });
  });
}

export default getLogs;
