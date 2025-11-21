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

document.addEventListener("DOMContentLoaded", () => {
  const headers = document.querySelectorAll(".category-title-main");
  const allListItems = document.querySelectorAll(".category-list li");

  // 1. Функция подсветки
  function highlightFirstItem(navBlock) {
    allListItems.forEach((li) => li.classList.remove("highlight"));
    const firstItem = navBlock.querySelector(".category-list li");
    if (firstItem) {
      firstItem.classList.add("highlight");
    }
  }

  // 2. Клик по ЗАГОЛОВКАМ (Открываем меню + Меняем URL)
  headers.forEach((header) => {
    header.addEventListener("click", () => {
      const currentNav = header.parentNode;

      // Если уже открыто — ничего не делаем
      if (currentNav.classList.contains("active")) return;

      // Закрываем остальные
      document.querySelectorAll(".category-nav").forEach((nav) => {
        nav.classList.remove("active");
      });

      // Открываем текущее
      currentNav.classList.add("active");
      highlightFirstItem(currentNav);

      // 🔥 ГЛАВНОЕ ИЗМЕНЕНИЕ ЗДЕСЬ:
      // Если у блока есть ID (например, nav-drinks), мы пишем его в адресную строку
      if (currentNav.id) {
        // history.pushState меняет URL тихо (без прыжка страницы)
        history.pushState(null, null, "#" + currentNav.id);
      }
    });
  });

  // 3. Клик по пунктам
  allListItems.forEach((item) => {
    item.addEventListener("click", () => {
      allListItems.forEach((li) => li.classList.remove("highlight"));
      item.classList.add("highlight");
    });
  });

  // 4. Проверка URL при загрузке (чтобы открылось нужное меню)
  const hash = window.location.hash; // Получаем #nav-drinks
  if (hash) {
    const targetNav = document.querySelector(hash);
    if (targetNav) {
      const headerBtn = targetNav.querySelector(".category-title-main");
      // Имитируем клик, чтобы запустить логику выше
      headerBtn.click();

      // Плавный скролл к этому меню
      setTimeout(() => {
        targetNav.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  } else {
    // Если хэша нет, подсвечиваем то, что открыто по умолчанию
    const defaultActive = document.querySelector(".category-nav.active");
    if (defaultActive) {
      highlightFirstItem(defaultActive);
    }
  }

  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const btnRight = document.querySelector(".next-btn");
  const btnLeft = document.querySelector(".prev-btn");

  if (slides.length > 0) {
    // Проверка, что слайдер вообще есть на странице
    let currentSlide = 0;
    let slideInterval;

    // Функция переключения
    const goToSlide = (slideIndex) => {
      // Зацикливание
      if (slideIndex >= slides.length) slideIndex = 0;
      if (slideIndex < 0) slideIndex = slides.length - 1;

      currentSlide = slideIndex;

      // Убираем класс active
      slides.forEach((s) => s.classList.remove("active"));
      dots.forEach((d) => d.classList.remove("active"));

      // Добавляем класс active
      slides[currentSlide].classList.add("active");
      dots[currentSlide].classList.add("active");
    };

    // Автоплей
    const startSlideShow = () => {
      slideInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, 5000); // 5 секунд
    };

    const stopSlideShow = () => {
      clearInterval(slideInterval);
    };

    // События кнопок
    btnRight.addEventListener("click", () => {
      stopSlideShow();
      goToSlide(currentSlide + 1);
      startSlideShow();
    });

    btnLeft.addEventListener("click", () => {
      stopSlideShow();
      goToSlide(currentSlide - 1);
      startSlideShow();
    });

    // События точек
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        stopSlideShow();
        goToSlide(index);
        startSlideShow();
      });
    });

    // Запуск
    startSlideShow();
  }
});
