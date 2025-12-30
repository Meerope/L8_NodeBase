const os = require("os");
require("dotenv").config();

function getOSInfo() {
  return {
    platform: os.platform(),
    freeMemory: (os.freemem() / 1024 ** 3).toFixed(2) + " GB",
    homeDir: os.homedir(),
    hostname: os.hostname(),
    networkInterfaces: os.networkInterfaces(),
  };
}

function checkMemory() {
  const freeGB = os.freemem() / 1024 ** 3;
  return freeGB > 4;
}

function showOSInfoIfAllowed() {
  const mode = process.env.MODE;
  if (mode === "admin") {
    console.log("Информация о системе:", getOSInfo());
  } else {
    console.log("Доступ запрещён. Текущий режим:", mode);
  }
}

console.log("Свободной памяти больше 4GB?", checkMemory());

module.exports = { showOSInfoIfAllowed };
