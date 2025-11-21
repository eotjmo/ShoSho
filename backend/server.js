const express = require("express");
const { MongoClient } = require("mongodb");
const path = require("path");

const app = express();
const port = 3000;

// 1. УКАЗЫВАЕМ ПРАВИЛЬНУЮ БАЗУ ДАННЫХ 'ShoTam'
const mongoUrl = "mongodb://localhost:27017/ShoSho";
const client = new MongoClient(mongoUrl);

let db;

// Функция подключения к базе
async function connectToDb() {
  try {
    await client.connect();
    console.log("Успешно подключились к MongoDB (база ShoSho)");
    db = client.db(); // Выбираем базу, указанную в mongoUrl
  } catch (err) {
    console.error("Ошибка подключения к MongoDB:", err);
  }
}

// 2. СОЗДАЕМ НОВЫЙ ЭНДПОИНТ /api/about-info
app.get("/api/about-info", async (req, res) => {
  try {
    // 3. ИЩЕМ В КОЛЛЕКЦИИ 'About' ДОКУМЕНТ С _id: 'main_info'
    const info = await db.collection("About").findOne({ _id: "main_info" });

    if (info) {
      res.json(info); // Отправляем данные, если они найдены
    } else {
      res.status(404).json({ error: 'Документ "main_info" не найден' });
    }
  } catch (err) {
    res.status(500).json({ error: "Ошибка при получении данных" });
  }
});


// Отдаем статические файлы из папки 'frontend'
// (Этот код у тебя уже должен быть)
app.use(express.static(path.join(__dirname, "../frontend")));

// Запускаем все
connectToDb().then(() => {
  app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
  });
});
