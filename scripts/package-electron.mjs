// Package the static export as a portable Windows Electron app and zip it.
import { execFileSync, execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";

if (!existsSync("out/index.html")) {
  console.error("package-electron: build out/ first (npm run build:export)");
  process.exit(1);
}

rmSync("packaging/electron/app", { recursive: true, force: true });
rmSync("artifacts/electron", { recursive: true, force: true });
cpSync("out", "packaging/electron/app", { recursive: true });
mkdirSync("artifacts", { recursive: true });

execFileSync(
  process.platform === "win32" ? "npx.cmd" : "npx",
  [
    "@electron/packager",
    "packaging/electron",
    "Knowledge Universe",
    "--platform=win32",
    "--arch=x64",
    "--electron-version=33.2.0",
    "--out=artifacts/electron",
    "--overwrite",
    "--asar",
    "--app-copyright=Knowledge Universe",
  ],
  { stdio: "inherit", env: process.env },
);

const zip = "artifacts/KnowledgeUniverse-1.0.0-windows-x64-portable.zip";
rmSync(zip, { force: true });
execSync(`cd artifacts/electron && zip -qr "../${zip.split("/").pop()}" "Knowledge Universe-win32-x64"`, {
  stdio: "inherit",
  shell: "/bin/bash",
});
console.log(`package-electron: ${zip}`);
