import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import process from "node:process";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");
const extraArgs = process.argv.slice(2);
const isWin = process.platform === "win32";

const child = spawn(process.execPath, [nextBin, "dev", ...extraArgs], {
  stdio: ["inherit", "pipe", "pipe"],
});

let opened = false;
let detectedUrl = null;
let alreadyRunning = false;
let readyTimer = null;

function openBrowser(url) {
  if (opened || !url) return;
  opened = true;
  if (readyTimer) clearTimeout(readyTimer);

  if (isWin) {
    spawn("cmd", ["/c", "start", "", url], {
      detached: true,
      stdio: "ignore",
    }).unref();
  } else if (process.platform === "darwin") {
    spawn("open", [url], { detached: true, stdio: "ignore" }).unref();
  } else {
    spawn("xdg-open", [url], { detached: true, stdio: "ignore" }).unref();
  }
}

function handleOutput(chunk, target) {
  const text = chunk.toString();
  target.write(chunk);

  if (!opened) {
    if (text.includes("already running")) {
      alreadyRunning = true;
      if (readyTimer) clearTimeout(readyTimer);
      detectedUrl = null;
    }
    const match = text.match(/https?:\/\/localhost:\d+/);
    if (match) {
      detectedUrl = match[0];
      if (alreadyRunning) {
        openBrowser(detectedUrl);
        return;
      }
    }
    if (!alreadyRunning && text.includes("Ready in") && detectedUrl) {
      readyTimer = setTimeout(() => openBrowser(detectedUrl), 500);
    }
  }
}

child.stdout.on("data", (chunk) => handleOutput(chunk, process.stdout));
child.stderr.on("data", (chunk) => handleOutput(chunk, process.stderr));

child.on("close", (code) => {
  process.exit(code ?? 0);
});

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    if (!child.killed) child.kill(sig);
  });
}
