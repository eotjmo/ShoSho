const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const path = require("path");
const fs = require("fs");

const app = express();
const port = 3000;

// Додаємо CORS для роботи з VPS
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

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

    // Перевіряємо і створюємо документ main_info, якщо його немає
    await ensureAboutInfoExists();

    // Перевіряємо і імпортуємо меню, якщо його немає
    await ensureMenuExists();
  } catch (err) {
    console.error("Ошибка подключения к MongoDB:", err);
  }
}

// Функція для перевірки та створення документа main_info
async function ensureAboutInfoExists() {
  try {
    if (!db) return;

    const info = await db.collection("About").findOne({ _id: "main_info" });

    if (!info) {
      console.log("Документ main_info не найден, создаем дефолтный...");
      const defaultInfo = {
        _id: "main_info",
        name: "ШО ШО?",
        logo_url: "images/logo-shosho.png",
        address: "Черкаси, бул. Шевченка, 365",
        phone: "+380 93 32 79 963",
        hours: {
          kitchen: "09:00-21:00",
          weekdays: "Пн-Пт: 07:30 – 22:00",
          weekends: "Сб-Нд: 09:00 – 22:00",
        },
        marketing: {
          new_pizza: "images/marketing/new-pizza.png",
          dostavka: "images/marketing/dostavka.png",
          free_drink: "images/marketing/free-drink.png",
          comment: "images/marketing/comment.png",
        },
      };

      await db.collection("About").insertOne(defaultInfo);
      console.log("Документ main_info успешно создан!");
    } else {
      console.log("Документ main_info найден в базе данных");
    }
  } catch (err) {
    console.error("Ошибка при проверке/создании main_info:", err);
  }
}

// Функція для перевірки та імпорту меню
async function ensureMenuExists() {
  try {
    if (!db) return;

    // Перевіряємо, чи існує колекція Menu і чи є в ній дані
    const collections = await db.listCollections().toArray();
    const menuCollectionExists = collections.some((col) => col.name === "Menu");

    if (menuCollectionExists) {
      const menuCount = await db.collection("Menu").countDocuments();
      if (menuCount > 0) {
        console.log(`Колекція Menu знайдена, товарів: ${menuCount}`);
        return;
      }
    }

    // Якщо колекції немає або вона порожня, імпортуємо дані
    console.log("Колекція Menu порожня або не існує, імпортуємо дані...");

    const menuFilePath = path.join(__dirname, "ShoSho.Menu.json");

    if (fs.existsSync(menuFilePath)) {
      const menuData = JSON.parse(fs.readFileSync(menuFilePath, "utf8"));

      if (Array.isArray(menuData) && menuData.length > 0) {
        // Конвертуємо _id з різних форматів в ObjectId
        const formattedData = menuData.map((item) => {
          const formattedItem = { ...item };

          // Обробляємо різні формати _id
          if (formattedItem._id) {
            // Якщо _id має формат {"$oid": "..."} (MongoDB export format)
            if (formattedItem._id.$oid) {
              try {
                formattedItem._id = new ObjectId(formattedItem._id.$oid);
              } catch (e) {
                delete formattedItem._id; // MongoDB створить новий
              }
            }
            // Якщо _id - це рядок, який виглядає як ObjectId
            else if (
              typeof formattedItem._id === "string" &&
              formattedItem._id.length === 24
            ) {
              try {
                formattedItem._id = new ObjectId(formattedItem._id);
              } catch (e) {
                delete formattedItem._id; // MongoDB створить новий
              }
            }
            // Якщо _id вже ObjectId, залишаємо як є
            else if (!(formattedItem._id instanceof ObjectId)) {
              // Якщо це не ObjectId і не рядок, видаляємо - MongoDB створить новий
              delete formattedItem._id;
            }
          } else {
            // Якщо _id немає, MongoDB створить його автоматично
            delete formattedItem._id;
          }

          return formattedItem;
        });

        // Використовуємо insertMany з опцією ordered: false для ігнорування дублікатів
        try {
          const result = await db
            .collection("Menu")
            .insertMany(formattedData, { ordered: false });
          console.log(
            `Успішно імпортовано ${result.insertedCount} товарів в Menu!`
          );
        } catch (err) {
          // Якщо є дублікати, імпортуємо по одному
          if (err.code === 11000 || err.writeErrors) {
            console.log("Обнаружены дубликаты, импортируем по одному...");
            let imported = 0;
            let skipped = 0;

            for (const item of formattedData) {
              try {
                await db.collection("Menu").insertOne(item);
                imported++;
              } catch (e) {
                if (e.code === 11000) {
                  skipped++;
                } else {
                  console.error(`Ошибка при импорте товара:`, e.message);
                }
              }
            }

            console.log(
              `Импортировано: ${imported}, пропущено (дубликаты): ${skipped}`
            );
          } else {
            throw err;
          }
        }
      } else {
        console.warn("Файл ShoSho.Menu.json порожній або не містить масив");
      }
    } else {
      console.warn(
        "Файл ShoSho.Menu.json не знайдено, колекція Menu залишиться порожньою"
      );
    }
  } catch (err) {
    console.error("Ошибка при проверке/импорте Menu:", err);
  }
}

// 2. СОЗДАЕМ НОВЫЙ ЭНДПОИНТ /api/about-info
app.get("/api/about-info", async (req, res) => {
  try {
    // Перевіряємо підключення до БД
    if (!db) {
      console.error("База данных не подключена!");
      return res.status(500).json({ error: "База данных не подключена" });
    }

    // 3. ИЩЕМ В КОЛЛЕКЦИИ 'About' ДОКУМЕНТ С _id: 'main_info'
    const info = await db.collection("About").findOne({ _id: "main_info" });

    if (info) {
      res.json(info); // Отправляем данные, если они найдены
    } else {
      res.status(404).json({ error: 'Документ "main_info" не найден' });
    }
  } catch (err) {
    console.error("Ошибка при получении about-info:", err);
    res.status(500).json({
      error: "Ошибка при получении данных",
      details: err.message,
    });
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

    // Перевіряємо, чи існує колекція Menu
    const collections = await db.listCollections().toArray();
    const menuCollectionExists = collections.some((col) => col.name === "Menu");

    if (!menuCollectionExists) {
      console.warn("Колекція Menu не знайдена в базі даних");
      return res.json([]); // Повертаємо порожній масив, якщо колекції немає
    }

    // Получаем товары из коллекции 'Menu'
    const menuItems = await db.collection("Menu").find(query).toArray();

    console.log(`Найдено товаров: ${menuItems.length}`);

    // Преобразуем _id в строку для корректной сериализации
    const formattedItems = menuItems.map((item) => {
      try {
        return {
          ...item,
          _id: item._id ? item._id.toString() : null,
        };
      } catch (e) {
        console.error("Помилка при обробці товару:", e, item);
        return {
          ...item,
          _id: null,
        };
      }
    });

    // Возвращаем массив (даже если он пустой)
    res.json(formattedItems);
  } catch (err) {
    console.error("Ошибка при получении меню:", err);
    res.status(500).json({
      error: "Ошибка при получении меню",
      details: err.message,
      stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    });
  }
});

// Отдаем статические файлы из папки 'frontend'
// (Этот код у тебя уже должен быть)
app.use(express.static(path.join(__dirname, "../frontend")));

// Запускаем все
connectToDb().then(() => {
  // Слухаємо на всіх інтерфейсах (0.0.0.0) для роботи на VPS
  app.listen(port, "0.0.0.0", () => {
    console.log(`Сервер запущен на http://0.0.0.0:${port}`);
    console.log(`Доступний також на http://localhost:${port}`);
    console.log("Доступные эндпоинты:");
    console.log("  - GET /api/about-info");
    console.log("  - GET /api/menu");
  });
});
