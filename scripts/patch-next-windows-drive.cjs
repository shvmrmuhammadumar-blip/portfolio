const fs = require("node:fs");
const path = require("node:path");

if (process.platform !== "win32") {
  process.exit(0);
}

const projectRoot = process.cwd();
const nextPackageJson = require.resolve("next/package.json");
const nextRoot = path.dirname(nextPackageJson);
const nextModulesRoot = path.dirname(nextRoot);
const projectDrive = path.parse(projectRoot).root.toLowerCase();
const nextDrive = path.parse(nextRoot).root.toLowerCase();

if (projectDrive === nextDrive) {
  console.log("Next.js drive-path workaround not needed (project and Next are on the same drive).");
  process.exit(0);
}

// When .next is stored on D:, Node resolves server bundle externals from that
// directory. Provide the same dependency tree at the cache root for resolution.
try {
  const realDistDir = fs.realpathSync(path.join(projectRoot, ".next"));
  const cacheRoot = path.dirname(realDistDir);
  const aliasPath = path.join(cacheRoot, "node_modules");

  if (path.parse(realDistDir).root.toLowerCase() === nextDrive) {
    let existingTarget = null;
    try {
      existingTarget = fs.realpathSync(aliasPath);
    } catch {
      // The shared cache-root alias does not exist yet.
    }

    if (!existingTarget) {
      fs.symlinkSync(nextModulesRoot, aliasPath, "junction");
      console.log("Created shared Next.js cache dependency junction: " + aliasPath);
    } else if (existingTarget.toLowerCase() === nextModulesRoot.toLowerCase()) {
      console.log("Shared Next.js cache dependency junction is ready.");
    } else {
      console.warn("Existing cache-root node_modules junction was left unchanged: " + aliasPath);
    }
  }
} catch {
  // A fresh checkout may not have a .next directory yet.
}

const webpackConfig = path.join(nextRoot, "dist", "build", "webpack-config.js");
const backup = webpackConfig + ".portfolio-drive-fix.bak";
let source = fs.readFileSync(webpackConfig, "utf8");

if (source.includes("const getClientRuntimeEntry =")) {
  console.log("Next.js Windows cross-drive entry-path fix is already applied.");
  process.exit(0);
}

const marker = "    const clientEntries = isClient ? {";
if (!source.includes(marker) || !source.includes("app-next-dev.js")) {
  console.warn("Next.js Windows cross-drive patch skipped: this Next version uses a different webpack config.");
  process.exit(0);
}

if (!fs.existsSync(backup)) {
  fs.copyFileSync(webpackConfig, backup);
}

const helper = [
  "    const getClientRuntimeEntry = (fileName) => {",
  "        const target = _path.default.join(_nextdirpaths.NEXT_PROJECT_ROOT_DIST_CLIENT, fileName);",
  "        const relative = _path.default.relative(dir, target);",
  "        // On Windows, path.relative() returns an absolute path across drive letters.",
  "        // Keep absolute targets absolute; prefixing them with './' creates an invalid request.",
  "        return _path.default.isAbsolute(relative)",
  "            ? target.split(_path.default.sep).join('/')",
  "            : './' + relative.split(_path.default.sep).join('/');",
  "    };",
  "",
].join("\n");

source = source.replace(marker, helper + marker);

const tick = String.fromCharCode(96);
const replacements = [
  [
    tick + "./" + tick + " + _path.default.relative(dir, _path.default.join(_nextdirpaths.NEXT_PROJECT_ROOT_DIST_CLIENT, dev ? " + tick + "next-dev.js" + tick + " : 'next.js'))",
    "getClientRuntimeEntry(dev ? 'next-dev.js' : 'next.js')",
  ],
  [
    tick + "./" + tick + " + _path.default.relative(dir, _path.default.join(_nextdirpaths.NEXT_PROJECT_ROOT_DIST_CLIENT, 'app-next-dev.js'))",
    "getClientRuntimeEntry('app-next-dev.js')",
  ],
  [
    tick + "./" + tick + " + _path.default.relative(dir, _path.default.join(_nextdirpaths.NEXT_PROJECT_ROOT_DIST_CLIENT, 'app-next.js'))",
    "getClientRuntimeEntry('app-next.js')",
  ],
];

for (const [from, to] of replacements) {
  const start = source.indexOf(from);
  const replaceStart = start < 0 ? -1 : source.indexOf(".replace(", start);
  const end = replaceStart < 0 ? -1 : source.indexOf(")", replaceStart);

  if (start < 0 || end < 0) {
    console.warn("Next.js Windows cross-drive patch skipped: a runtime entry pattern did not match.");
    process.exit(0);
  }

  source = source.slice(0, start) + to + source.slice(end + 1);
}

fs.writeFileSync(webpackConfig, source, "utf8");
console.log("Applied Next.js Windows cross-drive webpack entry-path fix.");
console.log("Project drive: " + projectDrive + " | Next drive: " + nextDrive);
console.log("Backup: " + backup);
