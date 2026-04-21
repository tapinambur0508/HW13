// app.js — Express сервер
const express = require("express");

const PORT = 3000;

const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Hello from Express!", status: "OK" });
});

app.listen(PORT, (error) => {
  if (error) {
    console.error("Помилка при запуску сервера:", error);
  } else {
    console.log(`Сервер запущено: http://localhost:${PORT}`);
  }
});
