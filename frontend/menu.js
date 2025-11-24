// ============================================
// ФУНКЦИИ ДЛЯ МОДАЛЬНОГО ОКНА ТОВАРА
// ============================================

// Открыть модальное окно с информацией о товаре
function openProductModal(item) {
  const modal = document.getElementById("product-modal");
  if (!modal) return;

  // Заполняем данные товара
  document.getElementById("modal-product-name").textContent = item.name || "";
  document.getElementById("modal-product-subtitle").textContent =
    item.subtitle || "";
  document.getElementById("modal-product-price").textContent = `${
    item.price || 0
  } ₴`;
  document.getElementById("modal-product-weight").textContent =
    item.weight || "";
  document.getElementById("modal-product-description").textContent =
    item.description || "";

  // Устанавливаем изображение
  const modalImage = document.getElementById("modal-product-image");
  if (item.image_url) {
    modalImage.src = item.image_url;
    modalImage.alt = item.name || "";
  } else {
    modalImage.src = "";
    modalImage.alt = "";
  }

  // Добавляем теги
  const tagsContainer = document.getElementById("modal-product-tags");
  tagsContainer.innerHTML = "";
  if (item.tags && item.tags.length > 0) {
    item.tags.forEach((tag) => {
      const icon =
        tag === "New"
          ? "🔥"
          : tag === "Алергени"
          ? "🚨"
          : tag === "Українське"
          ? "🍽️"
          : tag === "Бестселер"
          ? "👑"
          : "";
      const tagElement = document.createElement("span");
      tagElement.className = "item-tag";
      tagElement.textContent = `${icon} ${tag}`;
      tagsContainer.appendChild(tagElement);
    });
  }

  // Обновляем кнопку закладки
  updateModalBookmarkButton(item._id);

  // Сохраняем ID товара для кнопки закладки
  const modalBookmarkBtn = document.getElementById("modal-bookmark-btn");
  modalBookmarkBtn.setAttribute("data-item-id", item._id);

  // Сохраняем данные товара для использования в кнопке закладки
  window.currentModalItem = item;

  // Открываем модальное окно
  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // Блокируем скролл страницы
}

// Закрыть модальное окно
function closeProductModal() {
  const modal = document.getElementById("product-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = ""; // Восстанавливаем скролл
  }
}

// Обновить состояние кнопки закладки в модальном окне
function updateModalBookmarkButton(itemId) {
  const modalBookmarkBtn = document.getElementById("modal-bookmark-btn");
  if (!modalBookmarkBtn) return;

  const isBookmarked = isInBookmarks(itemId);
  if (isBookmarked) {
    modalBookmarkBtn.classList.add("active");
    modalBookmarkBtn.querySelector("span").textContent = "Видалити з закладок";
  } else {
    modalBookmarkBtn.classList.remove("active");
    modalBookmarkBtn.querySelector("span").textContent = "Додати в закладки";
  }
}

// Чекаємо, поки завантажиться сторінка menu.html
document.addEventListener("DOMContentLoaded", function () {
  updateBookmarksCounter(); // Обновляем счетчик закладок при загрузке

  // Загружаем товары для первой подсвеченной категории или все товары
  const highlightedCategory = document.querySelector(
    ".category-list li.highlight"
  );
  if (highlightedCategory) {
    const categoryName = highlightedCategory.textContent.trim();
    fetchAndRenderMenu(categoryName);
  } else {
    fetchAndRenderMenu(); // Загружаем все товары, если нет подсвеченной категории
  }

  // Обработчики для модального окна
  const modal = document.getElementById("product-modal");
  const closeBtn = document.querySelector(".modal-close-btn");
  const overlay = document.querySelector(".modal-overlay");
  const modalBookmarkBtn = document.getElementById("modal-bookmark-btn");

  // Закрытие по клику на крестик
  if (closeBtn) {
    closeBtn.addEventListener("click", closeProductModal);
  }

  // Закрытие по клику на overlay
  if (overlay) {
    overlay.addEventListener("click", closeProductModal);
  }

  // Закрытие по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("active")) {
      closeProductModal();
    }
  });

  // Обработчик кнопки закладки в модальном окне
  if (modalBookmarkBtn) {
    modalBookmarkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const itemId = modalBookmarkBtn.getAttribute("data-item-id");
      if (!itemId) return;

      if (modalBookmarkBtn.classList.contains("active")) {
        // Удаляем из закладок
        removeFromBookmarks(itemId);
        updateModalBookmarkButton(itemId);
        // Обновляем кнопку на карточке
        const cardBookmarkBtn = document.querySelector(
          `.item-bookmark-btn[data-item-id="${itemId}"]`
        );
        if (cardBookmarkBtn) {
          cardBookmarkBtn.classList.remove("active");
        }
      } else {
        // Добавляем в закладки - нужно получить данные товара из localStorage или из текущего списка
        // Для этого сохраним данные товара при открытии модального окна
        const itemData = window.currentModalItem || {};
        addToBookmarks(itemId, itemData);
        updateModalBookmarkButton(itemId);
        // Обновляем кнопку на карточке
        const cardBookmarkBtn = document.querySelector(
          `.item-bookmark-btn[data-item-id="${itemId}"]`
        );
        if (cardBookmarkBtn) {
          cardBookmarkBtn.classList.add("active");
        }
      }
    });
  }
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

// Функция для загрузки и отображения меню по категории
async function fetchAndRenderMenu(category = null) {
  const menuContainer = document.getElementById("menu-content-list");

  if (!menuContainer) {
    console.error("Контейнер menu-content-list не найден!");
    return;
  }

  try {
    // 1. Формируем URL с параметром category, если он указан
    const url = category
      ? `/api/menu?category=${encodeURIComponent(category)}`
      : "/api/menu";
    const response = await fetch(url);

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

    // Добавляем заголовок категории
    if (category) {
      const categoryTitle = document.createElement("h2");
      categoryTitle.className = "menu-category-title";
      categoryTitle.textContent = category;
      menuContainer.appendChild(categoryTitle);
    }

    // Если товаров нет, показываем сообщение
    if (!menuItems || menuItems.length === 0) {
      const emptyMsg = document.createElement("p");
      emptyMsg.style.cssText =
        "text-align: center; color: #888; padding: 40px;";
      emptyMsg.textContent = category
        ? `Товарів у категорії "${category}" поки що немає`
        : "Меню поки що порожнє";
      menuContainer.appendChild(emptyMsg);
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
          const icon =
            tag === "New"
              ? "🔥"
              : tag === "Алергени"
              ? "🚨"
              : tag === "Українське"
              ? "🍽️"
              : tag === "Бестселер"
              ? "👑"
              : "";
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

      // Добавляем обработчик клика на карточку товара
      itemCard.addEventListener("click", (e) => {
        // Не открываем модальное окно при клике на кнопку закладки
        if (!e.target.closest(".item-bookmark-btn")) {
          openProductModal(item);
        }
      });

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
            // Обновляем кнопку в модальном окне, если оно открыто
            updateModalBookmarkButton(itemId);
          } else {
            // Добавляем в закладки
            addToBookmarks(itemId, item);
            bookmarkBtn.classList.add("active");
            // Обновляем кнопку в модальном окне, если оно открыто
            updateModalBookmarkButton(itemId);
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

  // 3. Клик по пунктам категорий - загружаем товары по категории
  allListItems.forEach((item) => {
    item.addEventListener("click", () => {
      // Убираем подсветку со всех пунктов
      allListItems.forEach((li) => li.classList.remove("highlight"));
      // Подсвечиваем выбранный пункт
      item.classList.add("highlight");

      // Получаем название категории из текста элемента
      const categoryName = item.textContent.trim();
      console.log("Выбрана категория:", categoryName);

      // Загружаем товары для выбранной категории
      fetchAndRenderMenu(categoryName);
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
