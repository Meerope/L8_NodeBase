require("dotenv").config();

console.log("--- Информация из .env ---");
console.log("Имя:", process.env.NAME);
console.log("Фамилия:", process.env.SURNAME);
console.log("Группа:", process.env.GROUP);
console.log("Номер по списку:", process.env.NUMBER);
console.log("Режим работы приложения:", process.env.MODE);

const osModule = require("./os/index.js");
const fsModule = require("./fs/index.js");

osModule.showOSInfoIfAllowed();

console.log("--- Список файлов проекта ---");
const files = fsModule.listProjectFilesSync(".");
console.log(files);
