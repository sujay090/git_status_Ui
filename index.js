import path from "path";
import getStatus from "./commands/getStatus.js";
import getBranch from "./commands/getBranch.js";
import getLogs from "./commands/getLogs.js";
import getDiff from "./commands/getDiff.js";
import {
  drawBranchAndStatus,
  drawCommits,
  drawContributors,
  drawDiff,
  drawHeader,
} from "./renderer/display.js";

async function run() {
  try {
    const repoName = path.basename(process.cwd());

    // run all child processes in parallel
    const [status, branch, commits, diff] = await Promise.all([
      getStatus(),
      getBranch(),
      getLogs(10),
      getDiff(),
    ]);

    // render
    drawHeader(repoName);
    drawBranchAndStatus(branch, status);
    drawCommits(commits);
    drawContributors(commits);
    drawDiff(diff);
  } catch (err) {
    console.error("Error:", err);
  }
}

run();
