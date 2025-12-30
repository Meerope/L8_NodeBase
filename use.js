const { sortStrings } = require("./modules/sortStrings");
const { fetchData } = require("./modules/fetchData");
const { writeFile, createFolder } = require("./modules/fileSystem");
const path = require("path");

async function main() {
  const result = await fetchData("https://jsonplaceholder.typicode.com/users");

  if (result.error) {
    console.error("Ошибка загрузки:", result.error);
    return;
  }

  const users = result.data;

  const names = users.map((u) => u.name);
  const emails = users.map((u) => u.email);
  const sortedNames = sortStrings(names);

  const usersDir = path.join(__dirname, "users");
  createFolder(usersDir);

  writeFile(path.join(usersDir, "names.txt"), sortedNames.join("\n"));
  writeFile(path.join(usersDir, "emails.txt"), emails.join("\n"));

  console.log("Файлы users/names.txt и users/emails.txt успешно созданы!");
}

main();
