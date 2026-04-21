// modules_demo.js
const fs = require("fs");
const path = require("path");
const os = require("os");

// Модуль os — інформація про систему
console.log("ОС:", os.type());
console.log("Вільна RAM:", Math.round(os.freemem() / 1024 / 1024), "MB");

// Модуль path — робота з шляхами
const filePath = path.join(__dirname, "data", "file.txt");
console.log("Шлях:", filePath);

// Модуль fs — запис та читання файлу
fs.writeFileSync("test.txt", "Привіт з Node.js!", "utf8");
const content = fs.readFileSync("test.txt", "utf8");
console.log("Вміст файлу:", content);
