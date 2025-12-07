// Скрипт для імпорту даних в MongoDB
const { MongoClient } = require("mongodb");
const fs = require("fs");
const path = require("path");

const mongoUrl = "mongodb://localhost:27017/ShoSho";
const client = new MongoClient(mongoUrl);

async function importData() {
  try {
    await client.connect();
    console.log("Подключились к MongoDB");
    const db = client.db();

    // Імпортуємо дані About
    const aboutPath = path.join(__dirname, "ShoSho.About.json");
    if (fs.existsSync(aboutPath)) {
      const aboutData = JSON.parse(fs.readFileSync(aboutPath, "utf8"));
      const aboutCollection = db.collection("About");
      
      for (const doc of aboutData) {
        // Перевіряємо, чи існує документ
        const existing = await aboutCollection.findOne({ _id: doc._id });
        if (existing) {
          console.log(`Документ ${doc._id} уже существует, обновляем...`);
          await aboutCollection.replaceOne({ _id: doc._id }, doc);
        } else {
          console.log(`Создаем документ ${doc._id}...`);
          await aboutCollection.insertOne(doc);
        }
      }
      console.log("Данные About успешно импортированы!");
    } else {
      console.log("Файл ShoSho.About.json не найден");
    }

    // Імпортуємо дані Menu
    const menuPath = path.join(__dirname, "ShoSho.Menu.json");
    if (fs.existsSync(menuPath)) {
      const menuData = JSON.parse(fs.readFileSync(menuPath, "utf8"));
      const menuCollection = db.collection("Menu");
      
      // Очищаємо колекцію перед імпортом (опціонально)
      // await menuCollection.deleteMany({});
      
      // Імпортуємо товари
      if (menuData.length > 0) {
        // Перетворюємо _id з рядка в ObjectId, якщо потрібно
        const formattedData = menuData.map(item => {
          if (typeof item._id === 'string' && item._id.length === 24) {
            // Якщо _id - це рядок, який виглядає як ObjectId, конвертуємо
            const { ObjectId } = require("mongodb");
            item._id = new ObjectId(item._id);
          }
          return item;
        });
        
        // Використовуємо insertMany з опцією ordered: false для ігнорування дублікатів
        try {
          await menuCollection.insertMany(formattedData, { ordered: false });
          console.log(`Импортировано ${formattedData.length} товаров в Menu!`);
        } catch (err) {
          // Якщо є дублікати, імпортуємо по одному
          if (err.code === 11000) {
            console.log("Обнаружены дубликаты, импортируем по одному...");
            let imported = 0;
            let skipped = 0;
            for (const item of formattedData) {
              try {
                await menuCollection.insertOne(item);
                imported++;
              } catch (e) {
                if (e.code === 11000) {
                  skipped++;
                } else {
                  console.error(`Ошибка при импорте товара:`, e.message);
                }
              }
            }
            console.log(`Импортировано: ${imported}, пропущено (дубликаты): ${skipped}`);
          } else {
            throw err;
          }
        }
      }
    } else {
      console.log("Файл ShoSho.Menu.json не найден");
    }

    console.log("Импорт данных завершен!");
  } catch (err) {
    console.error("Ошибка при импорте:", err);
  } finally {
    await client.close();
    console.log("Соединение закрыто");
  }
}

importData();

