// script.js

document.addEventListener("DOMContentLoaded", async function () {
  // 1. Запускаємо завантаження і ЧЕКАЄМО (await), поки воно закінчиться
  await fetchRestaurantInfo();

  // 2. Коли дані завантажились і вставились в HTML — знаходимо прелоадер
  const preloader = document.getElementById("preloader");
  
  // 3. Ховаємо його (додаємо клас hide з CSS)
  if (preloader) {
    preloader.classList.add("hide");
  }
});

// ... далі йде ваша функція async function fetchRestaurantInfo() без змін ...

async function fetchRestaurantInfo() {
  try {
    const response = await fetch("/api/about-info");

    if (!response.ok) {
      throw new Error(`Ошибка от сервера: ${response.status}`);
    }

    const data = await response.json();

    // --- ФУНКЦІЇ-ПОМІЧНИКИ (Щоб не писати if кожен раз) ---

    // 1. Безпечне встановлення тексту
    const setText = (id, text) => {
      const element = document.getElementById(id);
      if (element) {
        element.innerText = text;
      }
    };

    // 2. Безпечне встановлення картинки (src)
    const setSrc = (id, url) => {
      const element = document.getElementById(id);
      if (element) {
        element.src = url;
      }
    };

    // --- ЗАПОВНЕННЯ ДАНИХ ---

    // Елементи з index.html (Головна)
    setSrc("restaurant-logo", data.logo_url);
    setText("restaurant-name", data.name);
    setText("restaurant-address", data.address);
    setText("restaurant-address-main", data.address);
    
    setText("info-hours-weekdays", data.hours.weekdays);
    setText("info-hours-weekends", data.hours.weekends);
    setText("info-phone", data.phone);

    // Елементи з menu.html (Меню)
    setSrc("restaurant-logo-header", data.logo_url);
    setText("restaurant-name-header", data.name);
    setSrc("marketing-new-pizza", data.marketing.new_pizza)
    setSrc("marketing-dostavka", data.marketing.dostavka)
    setSrc("marketing-free_drink", data.marketing.free_drink)
    setSrc("marketing-comment", data.marketing.comment)
    
    setText("restaurant-address-header", data.address);

  } catch (err) {
    console.error("Не вдалося завантажити інформацію: ", err);
    
    // Спробуємо показати помилку хоча б там, де це можливо
    const errorMsg = "Помилка";
    const nameMain = document.getElementById("restaurant-name");
    if (nameMain) nameMain.innerText = errorMsg;
    
    const nameHeader = document.getElementById("restaurant-name-header");
    if (nameHeader) nameHeader.innerText = errorMsg;
  }
}