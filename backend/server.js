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

// 3. СОЗДАЕМ ЭНДПОИНТ /api/menu (все товары или по категории)
app.get("/api/menu", async (req, res) => {
  console.log("Запрос к /api/menu получен");
  try {
    // Проверяем, что база данных подключена
    if (!db) {
      console.error("База данных не подключена!");
      return res.status(500).json({ error: "База данных не подключена" });
    }

    // Получаем параметр category из query string
    const category = req.query.category;

    // Формируем запрос: если есть category, фильтруем по ней
    const query = category ? { category: category } : {};

    console.log(
      `Получаем товары из коллекции Menu${
        category ? ` (категория: ${category})` : ""
      }...`
    );
    // Получаем товары из коллекции 'Menu'
    const menuItems = await db.collection("Menu").find(query).toArray();

    console.log(`Найдено товаров: ${menuItems.length}`);

    // Преобразуем _id в строку для корректной сериализации
    const formattedItems = menuItems.map((item) => ({
      ...item,
      _id: item._id.toString(),
    }));

    // Возвращаем массив (даже если он пустой)
    res.json(formattedItems);
  } catch (err) {
    console.error("Ошибка при получении меню:", err);
    res
      .status(500)
      .json({ error: "Ошибка при получении меню", details: err.message });
  }
});

// Отдаем статические файлы из папки 'frontend'
// (Этот код у тебя уже должен быть)
app.use(express.static(path.join(__dirname, "../frontend")));

// Запускаем все
connectToDb().then(() => {
  app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
    console.log("Доступные эндпоинты:");
    console.log("  - GET /api/about-info");
    console.log("  - GET /api/menu");
  });
});
