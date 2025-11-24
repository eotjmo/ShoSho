// Чекаємо, поки завантажиться сторінка menu.html
document.addEventListener("DOMContentLoaded", function () {
  fetchAndRenderMenu(); // Одразу завантажуємо та малюємо меню
  updateBookmarksCounter(); // Обновляем счетчик закладок при загрузке
});

// ============================================
// ФУНКЦИИ ДЛЯ РАБОТЫ С ЗАКЛАДКАМИ
// ============================================

// Получить все закладки из localStorage
function getBookmarks() {
  const bookmarks = localStorage.getItem("menuBookmarks");
  return bookmarks ? JSON.parse(bookmarks) : [];
}

// Сохранить закладки в localStorage
function saveBookmarks(bookmarks) {
  localStorage.setItem("menuBookmarks", JSON.stringify(bookmarks));
}

// Добавить товар в закладки
function addToBookmarks(itemId, itemData) {
  const bookmarks = getBookmarks();
  // Проверяем, нет ли уже этого товара
  if (!bookmarks.find((b) => b._id === itemId)) {
    bookmarks.push({ _id: itemId, ...itemData });
    saveBookmarks(bookmarks);
    updateBookmarksCounter();
    return true;
  }
  return false;
}

// Удалить товар из закладок
function removeFromBookmarks(itemId) {
  const bookmarks = getBookmarks();
  const filtered = bookmarks.filter((b) => b._id !== itemId);
  saveBookmarks(filtered);
  updateBookmarksCounter();
  return filtered.length < bookmarks.length;
}

// Проверить, есть ли товар в закладках
function isInBookmarks(itemId) {
  const bookmarks = getBookmarks();
  return bookmarks.some((b) => b._id === itemId);
}

// Обновить счетчик закладок в header
function updateBookmarksCounter() {
  const bookmarks = getBookmarks();
  const count = bookmarks.length;
  const bookmarksBtn = document.querySelector(".bookmarks-btn");
  const bookmarksBtnText = bookmarksBtn?.querySelector("span");

  if (bookmarksBtn && bookmarksBtnText) {
    // Обновляем текст
    if (count === 0) {
      bookmarksBtnText.textContent = "Закладки порожні";
      bookmarksBtn.classList.remove("has-items");
    } else if (count === 1) {
      bookmarksBtnText.textContent = "1 позиція";
      bookmarksBtn.classList.add("has-items");
    } else if (count >= 2 && count <= 4) {
      bookmarksBtnText.textContent = `${count} позиції`;
      bookmarksBtn.classList.add("has-items");
    } else {
      bookmarksBtnText.textContent = `${count} позицій`;
      bookmarksBtn.classList.add("has-items");
    }
  }
}

async function fetchAndRenderMenu() {
  const menuContainer = document.getElementById("menu-content-list");

  if (!menuContainer) {
    console.error("Контейнер menu-content-list не найден!");
    return;
  }

  try {
    // 1. Стукаємо на наш API-ендпоінт
    const response = await fetch("/api/menu");

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        `Помилка сервера: ${response.status} - ${
          errorData.error || response.statusText
        }`
      );
    }

    const menuItems = await response.json(); // Отримуємо масив страв

    console.log("Завантажено товарів:", menuItems.length);

    // Очищаємо контейнер
    menuContainer.innerHTML = "";

    // Если товаров нет, показываем сообщение
    if (!menuItems || menuItems.length === 0) {
      menuContainer.innerHTML =
        "<p style='text-align: center; color: #888; padding: 40px;'>Меню поки що порожнє</p>";
      return;
    }

    // 2. Малюємо кожну страву
    menuItems.forEach((item) => {
      console.log("Обробка товару:", item.name);
      // Створюємо картку страви
      const itemCard = document.createElement("div");
      itemCard.className = "menu-item-card";

      // Формируємо теги (если есть)
      let tagsHTML = "";
      if (item.tags && item.tags.length > 0) {
        tagsHTML = '<div class="item-tags">';
        item.tags.forEach((tag) => {
          const icon = tag === "New" ? "🔥" : tag === "Алергени" ? "🚨" : "";
          tagsHTML += `<span class="item-tag">${icon} ${tag}</span>`;
        });
        tagsHTML += "</div>";
      }

      // Проверяем, есть ли товар в закладках
      const isBookmarked = isInBookmarks(item._id);
      const bookmarkClass = isBookmarked ? "active" : "";

      // Формируем HTML карточки как на скриншоте
      itemCard.innerHTML = `
        <div class="item-content">
          <div class="item-info">
            <h3 class="item-name">${item.name || ""}</h3>
            ${
              item.subtitle
                ? `<h4 class="item-subtitle">${item.subtitle}</h4>`
                : ""
            }
            <div class="item-price">${item.price || 0} ₴</div>
            ${
              item.description
                ? `<p class="item-description">${item.description}</p>`
                : ""
            }
            ${
              item.weight
                ? `<span class="item-weight">${item.weight}</span>`
                : ""
            }
            ${tagsHTML}
          </div>
          <div class="item-image-wrapper">
            ${
              item.image_url
                ? `<img src="${item.image_url}" alt="${item.name}" class="item-image">`
                : '<div class="item-image-placeholder"></div>'
            }
            <button class="item-bookmark-btn ${bookmarkClass}" 
                    data-item-id="${item._id}" 
                    aria-label="Додати в закладки">
              <i class="fas fa-bookmark"></i>
            </button>
          </div>
        </div>
      `;

      // Додаємо картку на сторінку
      menuContainer.appendChild(itemCard);

      // Добавляем обработчик для кнопки закладки
      const bookmarkBtn = itemCard.querySelector(".item-bookmark-btn");
      if (bookmarkBtn) {
        bookmarkBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const itemId = bookmarkBtn.getAttribute("data-item-id");

          if (bookmarkBtn.classList.contains("active")) {
            // Удаляем из закладок
            removeFromBookmarks(itemId);
            bookmarkBtn.classList.remove("active");
          } else {
            // Добавляем в закладки
            addToBookmarks(itemId, item);
            bookmarkBtn.classList.add("active");
          }
        });
      }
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
