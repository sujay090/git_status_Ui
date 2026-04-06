import chalk from "chalk";

function drawLine() {
  console.log(chalk.yellow.bold("─".repeat(80)));
}
function drawHeader(repoName) {
  console.log("");
  console.log(chalk.bgBlue.white.bold("  Git Activity Dashboard  "));
  console.log(chalk.gray(`  📁 Repo: ${repoName}`));
  console.log("");
}

function drawBranchAndStatus(branch, status) {
  drawLine();
  console.log(chalk.cyan.bold("  BRANCH & STATUS"));
  drawLine();
  console.log(`  🌿 Branch    : ${chalk.green.bold(branch)}`);
  console.log(`  ✏️  Modified  : ${chalk.yellow(status.modified)}`);
  console.log(`  ➕ Added     : ${chalk.green(status.added)}`);
  console.log(`  ❌ Deleted   : ${chalk.red(status.deleted)}`);
  console.log(`  ❓ Untracked : ${chalk.gray(status.untracked)}`);
  console.log("");
}

function drawCommits(commits) {
  drawLine();
  console.log(chalk.cyan.bold("  RECENT COMMITS"));
  drawLine();

  if (!Array.isArray(commits) || commits.length === 0) {
    console.log(chalk.gray("  No commits found."));
    console.log("");
    return;
  }

  commits.forEach((commit) => {
    const hash = chalk.yellow(String(commit?.hash ?? "--------"));
    const author = chalk.green(String(commit?.author ?? "Unknown").padEnd(15));
    const time = chalk.gray(String(commit?.time ?? "Unknown time").padEnd(18));
    const message = chalk.white(String(commit?.message ?? "(no message)"));
    console.log(`  ● ${hash}  ${author}  ${time}  ${message}`);
  });

  console.log("");
}

function drawContributors(commits) {
  drawLine();
  console.log(chalk.cyan.bold("  TOP CONTRIBUTORS"));
  drawLine();

  if (!Array.isArray(commits) || commits.length === 0) {
    console.log(chalk.gray("  No contributor data."));
    console.log("");
    return;
  }

  const counts = {};
  commits.forEach((c) => {
    const author = String(c?.author ?? "Unknown");
    counts[author] = (counts[author] || 0) + 1;
  });

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max = sorted.length ? sorted[0][1] : 1;

  sorted.forEach(([author, count], index) => {
    const bar = "█".repeat(Math.round((count / max) * 20));
    const medal = index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉";
    console.log(
      `  ${medal} ${chalk.green(author.padEnd(15))} ${chalk.blue(bar)} ${chalk.white(count + " commits")}`,
    );
  });

  console.log("");
}

function drawDiff(files) {
  drawLine();
  console.log(chalk.cyan.bold("  CHANGED FILES (last commit)"));
  drawLine();

  if (files.length === 0) {
    console.log(chalk.gray("  No changes found or only one commit exists."));
  } else {
    files.forEach((f) => {
      const additions = chalk.green(`+${f.additions}`);
      const deletions = chalk.red(`-${f.deletions}`);
      console.log(
        `  ✏️  ${chalk.white(f.file.padEnd(35))} ${additions}  ${deletions}`,
      );
    });
  }

  console.log("");
}

export {
  drawHeader,
  drawBranchAndStatus,
  drawCommits,
  drawContributors,
  drawDiff,
};
