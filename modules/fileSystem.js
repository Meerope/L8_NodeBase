const fs = require("fs");

function writeFile(filePath, data) {
  fs.writeFileSync(filePath, data, "utf8");
}

function readFile(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function createFolder(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function deleteFolder(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
}

module.exports = {
  writeFile,
  readFile,
  createFolder,
  deleteFolder,
};
