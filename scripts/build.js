// Builds the Windows desktop app and the release zip from docs/index.html.
//   npm install
//   npm run build        → dist/OxiBench-<version>-windows.zip
// Needs Node.js 18+ and an internet connection (the Neutralinojs runtime is downloaded on the first build).
"use strict";
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const version = require(path.join(root, "package.json")).version;
const rel = (...p) => path.join(root, ...p);
const step = (msg) => console.log(`\n▸ ${msg}`);

// 1. The page is the program. Its version must match package.json.
const html = fs.readFileSync(rel("docs", "index.html"), "utf8");
const m = html.match(/const APP=\{[^}]*?version:"([^"]+)"/);
if (!m) throw new Error("could not find APP.version in docs/index.html");
if (m[1] !== version) throw new Error(`version mismatch: docs/index.html says ${m[1]}, package.json says ${version}. Update both.`);

// 2. Desktop project in build/desktop
step(`OxiBench ${version}: preparing the desktop project`);
const B = rel("build", "desktop");
fs.rmSync(rel("build"), { recursive: true, force: true });
fs.mkdirSync(path.join(B, "resources"), { recursive: true });
const cfg = JSON.parse(fs.readFileSync(rel("desktop", "neutralino.config.json"), "utf8"));
cfg.version = version;
fs.writeFileSync(path.join(B, "neutralino.config.json"), JSON.stringify(cfg, null, 2));
const k = html.indexOf("\n<script>");
if (k < 0) throw new Error("could not find the main <script> in docs/index.html");
// the desktop build loads the Neutralinojs client library before the app script
fs.writeFileSync(path.join(B, "resources", "index.html"), html.slice(0, k) + '\n<script src="/neutralino.js"></script>' + html.slice(k));
fs.copyFileSync(rel("icon", "OxiBench-256.png"), path.join(B, "resources", "icon.png"));

// 3. Download the pinned runtime and build
step(`downloading Neutralinojs ${cfg.cli.binaryVersion}`);
execSync("npx neu update", { cwd: B, stdio: "inherit" });
step("building");
execSync("npx neu build --release --embed-resources", { cwd: B, stdio: "inherit" });
const exe = path.join(B, "dist", cfg.cli.binaryName, `${cfg.cli.binaryName}-win_x64.exe`);
if (!fs.existsSync(exe)) throw new Error("the Windows executable was not produced: " + exe);

// 4. Replace the auto-generated icon with the hand-drawn multi-size one (sharper at 16–48 px)
step("setting the icon");
const R = require("resedit");
const pe = R.NtExecutable.from(fs.readFileSync(exe));
const res = R.NtExecutableResource.from(pe);
const group = R.Resource.IconGroupEntry.fromEntries(res.entries)[0];
const ico = R.Data.IconFile.from(fs.readFileSync(rel("icon", "OxiBench.ico")));
R.Resource.IconGroupEntry.replaceIconsForResource(res.entries, group.id, group.lang, ico.icons.map((i) => i.data));
res.outputResource(pe);
fs.writeFileSync(exe, Buffer.from(pe.generate()));

// 5. Release folder and zip
step("packaging");
const name = `OxiBench-${version}`;
const D = rel("dist", name);
fs.rmSync(rel("dist"), { recursive: true, force: true });
fs.mkdirSync(D, { recursive: true });
fs.copyFileSync(exe, path.join(D, "OxiBench.exe"));
fs.copyFileSync(rel("docs", "index.html"), path.join(D, "OxiBench.html"));
fs.copyFileSync(rel("LICENSE"), path.join(D, "LICENSE.txt"));
fs.copyFileSync(rel("THIRD-PARTY-NOTICES.txt"), path.join(D, "THIRD-PARTY-NOTICES.txt"));
fs.writeFileSync(path.join(D, "README.txt"), fs.readFileSync(rel("scripts", "README.release.txt"), "utf8").replace(/\{\{VERSION\}\}/g, version).replace(/\r?\n/g, "\r\n"));
const AdmZip = require("adm-zip");
const zip = new AdmZip();
zip.addLocalFolder(D, name);
const out = rel("dist", `${name}-windows.zip`);
zip.writeZip(out);
console.log(`\n✔ ${path.relative(root, out)} (${(fs.statSync(out).size / 1e6).toFixed(1)} MB)`);
