const fs = require("fs");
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

function writeFileSync(filePath, data) {
  fs.writeFileSync(filePath, data, "utf8");
}

function readFileSync(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function clearFileSync(filePath) {
  fs.writeFileSync(filePath, "", "utf8");
}

function cleanNoiseSync(filePath) {
  const content = readFileSync(filePath);
  const cleaned = content.replace(/\d+/g, "").toLowerCase();
  writeFileSync(filePath, cleaned);
}

function copyFileSync(srcPath, dstPath) {
  fs.copyFileSync(srcPath, dstPath);
}

function createFolderSync(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function deleteFolderSync(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
}

function listProjectFilesSync(baseDir = ".") {
  const result = [];
  function walk(current) {
    const entries = fs.readdirSync(current, { withFileTypes: true });
    for (const entry of entries) {
      if (isService(entry.name)) continue;
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (hasAllowedExt(fullPath)) {
        result.push(fullPath);
      }
    }
  }
  walk(baseDir);
  return result;
}

function deleteAllExceptServiceSync(baseDir = ".") {
  const entries = fs.readdirSync(baseDir, { withFileTypes: true });
  for (const entry of entries) {
    if (isService(entry.name)) continue;
    const fullPath = path.join(baseDir, entry.name);
    if (entry.isDirectory()) {
      fs.rmSync(fullPath, { recursive: true, force: true });
    } else {
      fs.unlinkSync(fullPath);
    }
  }
}

module.exports = {
  writeFileSync,
  readFileSync,
  clearFileSync,
  cleanNoiseSync,
  copyFileSync,
  createFolderSync,
  deleteFolderSync,
  listProjectFilesSync,
  deleteAllExceptServiceSync,
};
