// server.js
const http = require("http");

const HOST = "localhost";
const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });

  if (req.url === "/") {
    res.end("<h1>Головна сторінка</h1><p>Ласкаво просимо!</p>");
  } else if (req.url === "/about") {
    res.end("<h1>Про нас</h1><p>Цей сервер написаний на Node.js</p>");
  } else {
    res.writeHead(404);
    res.end("<h1>404 - Сторінку не знайдено</h1>");
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Сервер запущено: http://${HOST}:${PORT}`);
});
