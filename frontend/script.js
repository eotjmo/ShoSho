// Ждем, пока весь HTML-документ загрузится
document.addEventListener("DOMContentLoaded", function () {
  // Запускаем функцию, которая получит данные с сервера
  fetchRestaurantInfo();

  // ... (старый код для кнопок меню можно оставить ниже, если хочешь) ...
});

// Новая функция для запроса данных
async function fetchRestaurantInfo() {
  try {
    // Делаем запрос к нашему API-endpoint'у (к "официанту")
    const response = await fetch("/api/restaurant-info");
    const data = await response.json();

    // Теперь "вставляем" данные в наш HTML
    document.getElementById("restaurant-logo").src = data.logo_url;
    document.getElementById("restaurant-name").innerText = data.name;
    document.getElementById("restaurant-address").innerText = data.address;

    document.getElementById(
      "kitchen-hours"
    ).innerText = `Години роботи кухні: ${data.hours.kitchen}`;
    document.getElementById("info-address").innerText = data.address;

    document.getElementById("info-hours-weekdays").innerText =
      data.hours.weekdays;
    document.getElementById("info-hours-weekends").innerText =
      data.hours.weekends;

    document.getElementById("info-phone").innerText = data.phone;
  } catch (err) {
    console.error("Ошибка при загрузке информации о ресторане:", err);
  }
}
