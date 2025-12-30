const bcrypt = require("bcrypt");
require("dotenv").config();

const passwords = Array.from({ length: 13 }, (_, i) => `password${i + 1}`);
const saltRounds = 10;

async function hashPasswords() {
  const promises = passwords.map(async (pwd, idx) => {
    const start = Date.now();
    const hash = await bcrypt.hash(pwd, saltRounds);
    const end = Date.now();
    console.log(`Пароль ${idx + 1} зашифрован за ${end - start} мс`);
    return { pwd, hash, time: end - start };
  });

  const results = await Promise.all(promises);

  console.log("\nИтоговое время:");
  results.forEach((r, i) => console.log(`Пароль ${i + 1}: ${r.time} мс`));
  console.log(
    "\nКомментарий: время отличается, потому что bcrypt использует асинхронные операции и генерацию соли. " +
      "Каждый пароль шифруется независимо, нагрузка распределяется по потокам, " +
      "поэтому значения могут быть разными."
  );
}

console.log("Текущий режим работы приложения:", process.env.MODE);
hashPasswords();
