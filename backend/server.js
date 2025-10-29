const express = require("express");
const { MongoClient } = require("mongodb");
const path = require("path");

const app = express();
const port = 3000;

// URL для подключения к твоей локальной MongoDB
// "shotam_db" — это имя базы, которое мы создали в Compass
const mongoUrl = "mongodb://localhost:27017/ShoTam";
const client = new MongoClient(mongoUrl);

let db;

// Асинхронная функция для подключения к базе
async function connectToDb() {
  try {
    await client.connect();
    console.log("MongoDB +");
    db = client.db(); // Выбираем нашу базу shotam_db
  } catch (err) {
    console.error("MongoDB -", err);
  }
}

// 1. Создаем "API endpoint" — специальный URL,
//    по которому наш фронтенд будет просить данные
app.get("/api/restaurant-info", async (req, res) => {
  try {
    // Находим тот самый документ в коллекции "info"
    const info = await db.collection("info").findOne({ _id: "main_info" });
    res.json(info); // Отправляем данные в формате JSON
  } catch (err) {
    res.status(500).json({ error: "Data getting error" });
  }
});

// 2. Настраиваем сервер, чтобы он отдавал твои
//    статические файлы (index.html, style.css, script.js)
// 2. Настраиваем сервер, чтобы он отдавал твои
//    статические файлы (index.html, style.css, script.js)
app.use(express.static(path.join(__dirname, "../frontend")));

// Запускаем подключение к базе, а ПОСЛЕ этого запускаем сервер
connectToDb().then(() => {
  app.listen(port, () => {
    console.log(`http://localhost:${port} +`);
  });
});
