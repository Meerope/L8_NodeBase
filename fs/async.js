const fs = require("fs");
const fsp = fs.promises;
const path = require("path");

const SERVICE_NAMES = new Set([
  ".git",
  "__pycache__",
  ".DS_Store",
  "node_modules",
]);
const ALLOWED_EXTS = new Set([".txt", ".json", ".rtf"]);

const isService = (name) => SERVICE_NAMES.has(name);
const hasAllowedExt = (filePath) =>
  ALLOWED_EXTS.has(path.extname(filePath).toLowerCase());

async function writeFileAsync(filePath, data) {
  await fsp.writeFile(filePath, data, "utf8");
}

async function readFileAsync(filePath) {
  return fsp.readFile(filePath, "utf8");
}

async function clearFileAsync(filePath) {
  await fsp.writeFile(filePath, "", "utf8");
}

async function cleanNoiseAsync(filePath) {
  const content = await readFileAsync(filePath);
  const cleaned = content.replace(/\d+/g, "").toLowerCase();
  await writeFileAsync(filePath, cleaned);
}

async function copyFileAsync(srcPath, dstPath) {
  await fsp.copyFile(srcPath, dstPath);
}

async function createFolderAsync(dirPath) {
  await fsp.mkdir(dirPath, { recursive: true });
}

async function deleteFolderAsync(dirPath) {
  await fsp.rm(dirPath, { recursive: true, force: true });
}

async function listProjectFilesAsync(baseDir = ".") {
  const result = [];
  async function walk(current) {
    const entries = await fsp.readdir(current, { withFileTypes: true });
    for (const entry of entries) {
      if (isService(entry.name)) continue;
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else if (hasAllowedExt(fullPath)) {
        result.push(fullPath);
      }
    }
  }
  await walk(baseDir);
  return result;
}

async function deleteAllExceptServiceAsync(baseDir = ".") {
  const entries = await fsp.readdir(baseDir, { withFileTypes: true });
  for (const entry of entries) {
    if (isService(entry.name)) continue;
    const fullPath = path.join(baseDir, entry.name);
    if (entry.isDirectory()) {
      await fsp.rm(fullPath, { recursive: true, force: true });
    } else {
      await fsp.unlink(fullPath);
    }
  }
}

module.exports = {
  writeFileAsync,
  readFileAsync,
  clearFileAsync,
  cleanNoiseAsync,
  copyFileAsync,
  createFolderAsync,
  deleteFolderAsync,
  listProjectFilesAsync,
  deleteAllExceptServiceAsync,
};
