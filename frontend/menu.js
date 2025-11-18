// Чекаємо, поки завантажиться сторінка menu.html
document.addEventListener("DOMContentLoaded", function () {
  fetchAndRenderMenu(); // Одразу завантажуємо та малюємо меню
});

async function fetchAndRenderMenu() {
  const menuContainer = document.getElementById("menu-list");

  try {
    // 1. Стукаємо на наш API-ендпоінт
    const response = await fetch("/api/menu"); // (цей ендпоінт ми створили раніше)
    if (!response.ok) throw new Error(`Помилка сервера: ${response.status}`);

    const menuItems = await response.json(); // Отримуємо масив страв

    // Очищаємо напис "Завантаження..."
    menuContainer.innerHTML = "<h2>Наше Меню</h2>";

    // 2. Малюємо кожну страву
    menuItems.forEach((item) => {
      // Створюємо картку страви
      const itemCard = document.createElement("div");
      itemCard.className = "menu-item-card"; // Використовуємо стилі з style.css

      itemCard.innerHTML = `
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="price">${item.price} грн</div>
            `;

      // Додаємо картку на сторінку
      menuContainer.appendChild(itemCard);
    });
  } catch (err) {
    console.error("Не вдалося завантажити меню:", err);
    menuContainer.innerHTML = "<h2>Не вдалося завантажити меню...</h2>";
  }
}
