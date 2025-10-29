// Ждем, пока вся страница (HTML) загрузится
document.addEventListener("DOMContentLoaded", function () {
  // Запускаем функцию загрузки информации
  fetchRestaurantInfo();

  // Сюда можно вернуть код для кликов по кнопкам меню, если он был
});

// Асинхронная функция для запроса данных с сервера
async function fetchRestaurantInfo() {
  try {
    // 1. Делаем запрос к нашему новому API эндпоинту
    const response = await fetch("/api/about-info");

    if (!response.ok) {
      throw new Error(`Ошибка от сервера: ${response.status}`);
    }

    const data = await response.json();

    // 2. Вставляем данные в HTML, используя ID

    // Верхняя карточка
    document.getElementById("restaurant-logo").src = data.logo_url;
    document.getElementById("restaurant-name").innerText = data.name;
    document.getElementById("restaurant-address").innerText = data.address;
    document.getElementById("restaurant-address-main").innerText = data.address;
    // Карточка "Про заклад"
    // document.getElementById(
    //   "kitchen-hours"
    // ).innerText = `Години роботи кухні: ${data.hours.kitchen}`;
    // document.getElementById("info-address").innerText = data.address;

    document.getElementById("info-hours-weekdays").innerText =
      data.hours.weekdays;
    document.getElementById("info-hours-weekends").innerText =
      data.hours.weekends;
    document.getElementById("info-phone").innerText = data.phone;
  } catch (err) {
    console.error("Не удалось загрузить информацию о ресторане:", err);
    // Можно вывести ошибку пользователю
    document.getElementById("restaurant-name").innerText =
      "Не вдалося завантажити дані";
  }
}
