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
        tag === "Новинка"
          ? "🔥"
          : tag === "Алергени"
          ? "🚨"
          : tag === "Українське"
          ? "🍽️"
          : tag === "Бестселер"
          ? "👑"
          : tag === "Дитяче"
          ? "🐣"
          : tag === "Ніжність"
          ? "🥰"
          : tag === "Гостре"
          ? "🌶️"
          : tag === "Веган"
          ? "🥬"
          : tag === "Класика"
          ? "🍽️"
          : tag === "Гаряче"
          ? "🔥"
          : tag === "Холодне"
          ? "❄️"
          : tag === "Сезонне"
          ? "☃️"
          : tag === "Лімітована Серія"
          ? "💫"
          : tag === "Шо Шо?"
          ? "🌟"
          : tag === "Вітаміни"
          ? "🍃"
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

// ============================================
// ФУНКЦИИ ДЛЯ МОДАЛЬНОГО ОКНА ЗАКЛАДОК
// ============================================

// Открыть модальное окно закладок
function openBookmarksModal() {
  const modal = document.getElementById("bookmarks-modal");
  if (!modal) return;

  // Обновляем содержимое модального окна
  renderBookmarksList();

  // Открываем модальное окно
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Закрыть модальное окно закладок
function closeBookmarksModal() {
  const modal = document.getElementById("bookmarks-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

// Отобразить список закладок
function renderBookmarksList() {
  const bookmarks = getBookmarks();
  const bookmarksList = document.getElementById("bookmarks-list");
  const totalPriceElement = document.getElementById("bookmarks-total-price");
  const bookmarksCountElement = document.querySelector(".bookmarks-count");

  if (!bookmarksList) return;

  // Очищаем список
  bookmarksList.innerHTML = "";

  // Если закладки пустые
  if (bookmarks.length === 0) {
    bookmarksList.innerHTML = `
      <div class="bookmarks-empty">
        <i class="fas fa-bookmark"></i>
        <p>Закладки порожні</p>
      </div>
    `;
    if (totalPriceElement) totalPriceElement.textContent = "0 ₴";
    if (bookmarksCountElement) bookmarksCountElement.textContent = "0 позицій";
    return;
  }

  // Обновляем счетчик
  if (bookmarksCountElement) {
    if (bookmarks.length === 1) {
      bookmarksCountElement.textContent = "1 позиція";
    } else if (bookmarks.length >= 2 && bookmarks.length <= 4) {
      bookmarksCountElement.textContent = `${bookmarks.length} позиції`;
    } else {
      bookmarksCountElement.textContent = `${bookmarks.length} позицій`;
    }
  }

  // Считаем общую стоимость
  let totalPrice = 0;

  // Добавляем каждую закладку
  bookmarks.forEach((item) => {
    const bookmarkItem = document.createElement("div");
    bookmarkItem.className = "bookmark-item";
    bookmarkItem.setAttribute("data-item-id", item._id);

    const price = parseFloat(item.price) || 0;
    totalPrice += price;

    bookmarkItem.innerHTML = `
      <div class="bookmark-item-info">
        ${
          item.image_url
            ? `<img src="${item.image_url}" alt="${item.name}" class="bookmark-item-image">`
            : '<div class="bookmark-item-image" style="background-color: #4caf50;"></div>'
        }
        <div class="bookmark-item-details">
          <h3 class="bookmark-item-name">${item.name || "Без назви"}</h3>
          ${
            item.subtitle
              ? `<p class="bookmark-item-subtitle">${item.subtitle}</p>`
              : ""
          }
          <p class="bookmark-item-price">${price} ₴</p>
        </div>
      </div>
      <div class="bookmark-item-actions">
        <button class="bookmark-remove-btn" data-item-id="${item._id}">
          <i class="fas fa-trash"></i>
          Видалити
        </button>
      </div>
    `;

    bookmarksList.appendChild(bookmarkItem);

    // Добавляем обработчик для кнопки удаления
    const removeBtn = bookmarkItem.querySelector(".bookmark-remove-btn");
    if (removeBtn) {
      removeBtn.addEventListener("click", () => {
        removeFromBookmarks(item._id);
        renderBookmarksList(); // Обновляем список
        updateBookmarksCounter(); // Обновляем счетчик в header

        // Обновляем кнопки закладок на карточках
        const cardBookmarkBtn = document.querySelector(
          `.item-bookmark-btn[data-item-id="${item._id}"]`
        );
        if (cardBookmarkBtn) {
          cardBookmarkBtn.classList.remove("active");
        }

        // Обновляем кнопку в модальном окне товара, если оно открыто
        updateModalBookmarkButton(item._id);

        // Если закладок не осталось, закрываем модальное окно
        if (getBookmarks().length === 0) {
          closeBookmarksModal();
        }
      });
    }
  });

  // Обновляем общую стоимость
  if (totalPriceElement) {
    totalPriceElement.textContent = `${totalPrice} ₴`;
  }
}

// ============================================
// SCROLL SPY - АВТОПІДСВІТКА КАТЕГОРІЙ ПРИ СКРОЛІ
// ============================================

function initScrollSpy() {
  const menuContentWrapper = document.querySelector(".menu-content-wrapper");
  const categorySections = document.querySelectorAll(".menu-category-section");
  const categoryListItems = document.querySelectorAll(".category-list li");
  let isProgrammaticScroll = false;

  if (!menuContentWrapper || categorySections.length === 0) return;

  // Створюємо мапу категорій для швидкого пошуку
  const categoryMap = new Map();
  categoryListItems.forEach((li) => {
    const categoryName = li.textContent.trim();
    categoryMap.set(categoryName, li);
  });

  // Функція для оновлення активної категорії
  function updateActiveCategory() {
    // Якщо зараз іде програмний скрол (після кліку по підкатегорії) —
    // не змінюємо підсвітку, щоб не стрибала назад
    if (
      isProgrammaticScroll ||
      menuContentWrapper.dataset.programmaticScroll === "true"
    ) {
      return;
    }

    const scrollTop = menuContentWrapper.scrollTop;

    // Знаходимо секцію, чия верхня межа найближча до верху контейнера
    let closestSection = null;
    let minDiff = Infinity;

    categorySections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const diff = Math.abs(sectionTop - scrollTop);

      if (diff < minDiff) {
        minDiff = diff;
        closestSection = section;
      }
    });

    const currentCategory = closestSection
      ? closestSection.getAttribute("data-category")
      : null;

    // Оновлюємо підсвітку в меню
    if (currentCategory) {
      categoryListItems.forEach((li) => li.classList.remove("highlight"));
      const activeLi = categoryMap.get(currentCategory);
      if (activeLi) {
        activeLi.classList.add("highlight");

        // Активуємо відповідний блок основного меню зліва,
        // якщо користувач доскролив до категорії з іншого меню
        const parentNav = activeLi.closest(".category-nav");
        if (parentNav && !parentNav.classList.contains("active")) {
          document.querySelectorAll(".category-nav").forEach((nav) => {
            nav.classList.remove("active");
          });
          parentNav.classList.add("active");
        }
      }
    }
  }

  // Додаємо обробник скролу з throttling для продуктивності
  let scrollTimeout;
  menuContentWrapper.addEventListener("scroll", () => {
    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(updateActiveCategory, 100);
  });

  // Викликаємо одразу для початкової установки
  setTimeout(updateActiveCategory, 200);
}

// Чекаємо, поки завантажиться сторінка menu.html
document.addEventListener("DOMContentLoaded", function () {
  updateBookmarksCounter(); // Обновляем счетчик закладок при загрузке

  // Загружаем все товары сразу по категориям
  fetchAndRenderAllMenu();

  // Пошук по назві страви
  const searchInput = document.getElementById("menu-search-input");
  if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();

      // Невеликий debounce, щоб не фільтрувати на кожен символ миттєво
      if (searchTimeout) clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        if (!query) {
          // Порожній рядок — показуємо все меню
          renderMenuFromItems(allMenuItemsCache);
          return;
        }

        const filtered = allMenuItemsCache.filter((item) => {
          const name = (item.name || "").toLowerCase();
          const subtitle = (item.subtitle || "").toLowerCase();
          return name.includes(query) || subtitle.includes(query);
        });

        renderMenuFromItems(filtered);
      }, 150);
    });
  }

  // Обработчики для модального окна
  const modal = document.getElementById("product-modal");
  const closeBtn = document.querySelector(".modal-close-btn");
  const overlay = document.querySelector(".modal-overlay");
  const modalBookmarkBtn = document.getElementById("modal-bookmark-btn");
  const modalImage = document.getElementById("modal-product-image");

  // Елементи модалки зуму зображення товару
  const imageZoomModal = document.getElementById("product-image-zoom-modal");
  const imageZoomOverlay = imageZoomModal?.querySelector(".modal-overlay");
  const imageZoomCloseBtn = imageZoomModal?.querySelector(".modal-close-btn");
  const imageZoomImg = document.getElementById("product-image-zoom-img");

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

  // Відкриття модального зуму по кліку на зображення товару
  if (modalImage && imageZoomModal && imageZoomImg) {
    modalImage.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!modalImage.src) return;

      imageZoomImg.src = modalImage.src;
      imageZoomImg.alt = modalImage.alt || "";
      imageZoomModal.classList.remove("closing");
      imageZoomModal.classList.add("active");
    });
  }

  // Закриття зуму по кліку на overlay
  if (imageZoomOverlay && imageZoomModal) {
    imageZoomOverlay.addEventListener("click", () => {
      imageZoomModal.classList.add("closing");
      setTimeout(() => {
        imageZoomModal.classList.remove("active");
        imageZoomModal.classList.remove("closing");
      }, 200);
    });
  }

  // Закриття зуму по кліку на хрестик
  if (imageZoomCloseBtn && imageZoomModal) {
    imageZoomCloseBtn.addEventListener("click", () => {
      imageZoomModal.classList.add("closing");
      setTimeout(() => {
        imageZoomModal.classList.remove("active");
        imageZoomModal.classList.remove("closing");
      }, 200);
    });
  }

  // Закриття зуму по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && imageZoomModal?.classList.contains("active")) {
      imageZoomModal.classList.add("closing");
      setTimeout(() => {
        imageZoomModal.classList.remove("active");
        imageZoomModal.classList.remove("closing");
      }, 200);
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

// Кеш усіх товарів меню для пошуку
let allMenuItemsCache = [];

// Функція для відрисовки меню за переданим списком товарів
function renderMenuFromItems(menuItems) {
  const menuContainer = document.getElementById("menu-content-list");

  if (!menuContainer) {
    console.error("Контейнер menu-content-list не найден!");
    return;
  }

  // Очищаємо контейнер
  menuContainer.innerHTML = "";

  // Якщо товарів немає
  if (!menuItems || menuItems.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.style.cssText = "text-align: center; color: #888; padding: 40px;";
    emptyMsg.textContent = "Меню поки що порожнє";
    menuContainer.appendChild(emptyMsg);
    return;
  }

  // Групуємо товари по категоріях
  const categoriesMap = {};
  menuItems.forEach((item) => {
    const category = item.category || "Інше";
    if (!categoriesMap[category]) {
      categoriesMap[category] = [];
    }
    categoriesMap[category].push(item);
  });

  // Отримуємо порядок категорій з меню (зліва)
  const categoryOrder = [];
  document.querySelectorAll(".category-list li").forEach((li) => {
    categoryOrder.push(li.textContent.trim());
  });

  // Створюємо секції для кожної категорії
  categoryOrder.forEach((categoryName) => {
    const items = categoriesMap[categoryName];
    if (!items || items.length === 0) return;

    // Створюємо секцію категорії
    const categorySection = document.createElement("div");
    categorySection.className = "menu-category-section";
    categorySection.setAttribute("data-category", categoryName);
    categorySection.id = `category-${categoryName
      .toLowerCase()
      .replace(/\s+/g, "-")}`;

    // Заголовок категорії
    const categoryTitle = document.createElement("h2");
    categoryTitle.className = "menu-category-title";
    categoryTitle.textContent = categoryName;
    categorySection.appendChild(categoryTitle);

    // Додаємо товари цієї категорії
    items.forEach((item) => {
      renderMenuItem(item, categorySection);
    });

    menuContainer.appendChild(categorySection);
  });

  // Після ререндеру меню — оновлюємо scroll spy
  initScrollSpy();
}

// Функция для загрузки и отображения всех категорий меню
async function fetchAndRenderAllMenu() {
  const menuContainer = document.getElementById("menu-content-list");

  if (!menuContainer) {
    console.error("Контейнер menu-content-list не найден!");
    return;
  }

  try {
    // Загружаем все товары
    const response = await fetch("/api/menu");

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        `Помилка сервера: ${response.status} - ${
          errorData.error || response.statusText
        }`
      );
    }

    const menuItems = await response.json();
    console.log("Завантажено товарів:", menuItems.length);

    // Зберігаємо в кеш для пошуку
    allMenuItemsCache = Array.isArray(menuItems) ? menuItems : [];

    // Відрисовуємо все меню
    renderMenuFromItems(allMenuItemsCache);
  } catch (err) {
    console.error("Не вдалося завантажити меню:", err);
    menuContainer.innerHTML = "<h2>Не вдалося завантажити меню...</h2>";
  }
}

// Функция для отрисовки одного товара
function renderMenuItem(item, container) {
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
        tag === "Новинка"
          ? "🔥"
          : tag === "Алергени"
          ? "🚨"
          : tag === "Українське"
          ? "🍽️"
          : tag === "Бестселер"
          ? "👑"
          : tag === "Дитяче"
          ? "🐣"
          : tag === "Ніжність"
          ? "🥰"
          : tag === "Гостре"
          ? "🌶️"
          : tag === "Веган"
          ? "🥬"
          : tag === "Класика"
          ? "🍽️"
          : tag === "Гаряче"
          ? "🔥"
          : tag === "Холодне"
          ? "❄️"
          : tag === "Сезонне"
          ? "☃️"
          : tag === "Лімітована Серія"
          ? "💫"
          : tag === "Шо Шо?"
          ? "🌟"
          : tag === "Вітаміни"
          ? "🍃"
          : "";
      tagsHTML += `<span class="item-tag">${icon} ${tag}</span>`;
    });
    tagsHTML += "</div>";
  }

  // Проверяем, есть ли товар в закладках
  const isBookmarked = isInBookmarks(item._id);
  const bookmarkClass = isBookmarked ? "active" : "";

  // Формируем HTML карточки
  itemCard.innerHTML = `
    <div class="item-content">
      <div class="item-info">
        <h3 class="item-name">${item.name || ""}</h3>
        ${
          item.subtitle ? `<h4 class="item-subtitle">${item.subtitle}</h4>` : ""
        }
        <div class="item-price">${item.price || 0} ₴</div>
        ${
          item.description
            ? `<p class="item-description">${item.description}</p>`
            : ""
        }
        ${item.weight ? `<span class="item-weight">${item.weight}</span>` : ""}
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

  // Додаємо картку в контейнер
  container.appendChild(itemCard);

  // Додаємо анімацію появи з невеликим “stagger” ефектом
  const cardsInContainer = container.querySelectorAll(".menu-item-card");
  const index = cardsInContainer.length - 1;
  itemCard.classList.add("search-appear");
  itemCard.style.animationDelay = `${index * 30}ms`;

  // Добавляем обработчик клика на карточку товара
  itemCard.addEventListener("click", (e) => {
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
        removeFromBookmarks(itemId);
        bookmarkBtn.classList.remove("active");
        updateModalBookmarkButton(itemId);
      } else {
        addToBookmarks(itemId, item);
        bookmarkBtn.classList.add("active");
        updateModalBookmarkButton(itemId);
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const headers = document.querySelectorAll(".category-title-main");
  const allListItems = document.querySelectorAll(".category-list li");
  const searchInput = document.querySelector(".search-bar input");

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

      // Плавно переходимо до першої категорії нового меню
      const firstCategoryItem = currentNav.querySelector(".category-list li");
      if (firstCategoryItem) {
        firstCategoryItem.click(); // викликає існуючу логіку скролу з анімацією
      }

      // 🔥 ГЛАВНОЕ ИЗМЕНЕНИЕ ЗДЕСЬ:
      // Если у блока есть ID (например, nav-drinks), мы пишем его в адресную строку
      if (currentNav.id) {
        // history.pushState меняет URL тихо (без прыжка страницы)
        history.pushState(null, null, "#" + currentNav.id);
      }
    });
  });

  // 2.5. Пошук страв по назві / опису
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();

      const categorySections = document.querySelectorAll(
        ".menu-category-section"
      );

      categorySections.forEach((section) => {
        const itemCards = section.querySelectorAll(".menu-item-card");
        let hasVisibleItems = false;

        itemCards.forEach((card) => {
          const name =
            card.querySelector(".item-name")?.textContent.toLowerCase() || "";
          const subtitle =
            card.querySelector(".item-subtitle")?.textContent.toLowerCase() ||
            "";
          const description =
            card
              .querySelector(".item-description")
              ?.textContent.toLowerCase() || "";

          const matches =
            !query ||
            name.includes(query) ||
            subtitle.includes(query) ||
            description.includes(query);

          if (matches) {
            card.style.display = "";
            hasVisibleItems = true;
          } else {
            card.style.display = "none";
          }
        });

        // Показуємо / ховаємо всю категорію, якщо в ній немає видимих страв
        section.style.display = hasVisibleItems || !query ? "" : "none";
      });
    });
  }

  // 3. Клик по пунктам категорий - скролим до відповідної секції
  allListItems.forEach((item) => {
    item.addEventListener("click", () => {
      // Получаем название категории
      const categoryName = item.textContent.trim();
      console.log("Выбрана категория:", categoryName);

      // Знаходимо відповідну секцію
      const categoryId = `category-${categoryName
        .toLowerCase()
        .replace(/\s+/g, "-")}`;
      const categorySection = document.getElementById(categoryId);

      if (categorySection) {
        // Программный скрол до секції всередині scroll-контейнера
        // Тимчасово відключаємо scroll spy, щоб він не повернув підсвітку назад
        if (typeof initScrollSpy === "function") {
          // Нічого не робимо, змінна isProgrammaticScroll всередині initScrollSpy
        }

        // Знаходимо контейнер-скролер
        const menuContentWrapper = document.querySelector(
          ".menu-content-wrapper"
        );

        if (menuContentWrapper) {
          // Доступаємося до змінної через data-атрибут (флаг програмного скролу)
          menuContentWrapper.dataset.programmaticScroll = "true";

          categorySection.scrollIntoView({
            behavior: "smooth",
            block: "start",
            inline: "nearest",
          });

          // Скидаємо флаг після завершення анімації (приблизно 400мс)
          setTimeout(() => {
            delete menuContentWrapper.dataset.programmaticScroll;
          }, 400);
        }

        // Підсвічуємо вибраний пункт
        allListItems.forEach((li) => li.classList.remove("highlight"));
        item.classList.add("highlight");
      }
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

      // Скролимо до першої категорії цього блоку
      setTimeout(() => {
        const firstCategoryItem = targetNav.querySelector(".category-list li");
        if (firstCategoryItem) {
          firstCategoryItem.click();
        }
      }, 300);
    }
  } else {
    // Если хэша нет, подсвечиваем то, что открыто по умолчанию
    const defaultActive = document.querySelector(".category-nav.active");
    if (defaultActive) {
      highlightFirstItem(defaultActive);
      // Скролимо до першої категорії
      setTimeout(() => {
        const firstCategoryItem = defaultActive.querySelector(
          ".category-list li.highlight"
        );
        if (firstCategoryItem) {
          const categoryName = firstCategoryItem.textContent.trim();
          const categoryId = `category-${categoryName
            .toLowerCase()
            .replace(/\s+/g, "-")}`;
          const categorySection = document.getElementById(categoryId);
          if (categorySection) {
            categorySection.scrollIntoView({ behavior: "smooth" });
          }
        }
      }, 500);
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

  // ============================================
  // МОДАЛЬНОЕ ОКНО ЗАКЛАДОК
  // ============================================

  const bookmarksBtn = document.querySelector(".bookmarks-btn");
  const bookmarksModal = document.getElementById("bookmarks-modal");
  const bookmarksModalOverlay = bookmarksModal?.querySelector(".modal-overlay");
  const bookmarksModalCloseBtn =
    bookmarksModal?.querySelector(".modal-close-btn");

  // Открытие модального окна закладок при клике на кнопку
  if (bookmarksBtn) {
    bookmarksBtn.addEventListener("click", () => {
      // Открываем только если есть закладки
      if (bookmarksBtn.classList.contains("has-items")) {
        openBookmarksModal();
      }
    });
  }

  // Закрытие по клику на крестик
  if (bookmarksModalCloseBtn) {
    bookmarksModalCloseBtn.addEventListener("click", closeBookmarksModal);
  }

  // Закрытие по клику на overlay
  if (bookmarksModalOverlay) {
    bookmarksModalOverlay.addEventListener("click", closeBookmarksModal);
  }

  // Закрытие по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && bookmarksModal?.classList.contains("active")) {
      closeBookmarksModal();
    }
  });

  // ============================================
  // МОДАЛЬНОЕ ОКНО ДЛЯ ПРОСМОТРА РЕКЛАМЫ СО СЛАЙДЕРОМ
  // ============================================

  const marketingModal = document.getElementById("marketing-modal");
  const marketingModalOverlay = marketingModal?.querySelector(".modal-overlay");
  const marketingModalCloseBtn =
    marketingModal?.querySelector(".modal-close-btn");
  const marketingSlides = document.querySelectorAll(".marketing-slide");
  const marketingDots = document.querySelectorAll(".marketing-dot");
  const marketingPrevBtn = document.querySelector(".marketing-prev-btn");
  const marketingNextBtn = document.querySelector(".marketing-next-btn");
  const zoomableImages = document.querySelectorAll(".zoomable-img");

  let currentMarketingSlide = 0;

  // Получаем ссылки на изображения из основного слайдера
  const mainSliderImages = [
    document.getElementById("marketing-new-pizza"),
    document.getElementById("marketing-dostavka"),
    document.getElementById("marketing-free_drink"),
    document.getElementById("marketing-comment"),
  ];

  // Копируем src изображений в модальное окно (если они еще не установлены)
  function initMarketingModalImages() {
    mainSliderImages.forEach((img, index) => {
      const modalImg = document.getElementById(`marketing-modal-img-${index}`);
      // Копируем только если в модальном окне еще нет src или если в основном слайдере есть src
      if (
        modalImg &&
        img?.src &&
        (!modalImg.src || modalImg.src.includes("images/"))
      ) {
        // Обновляем src только если он отличается
        if (modalImg.src !== img.src) {
          modalImg.src = img.src;
          modalImg.alt = img.alt || `Реклама ${index + 1}`;
        }
      }
    });
  }

  // Инициализируем изображения при загрузке
  // (Это необходимо, если изображения загружаются динамически из script.js)
  setTimeout(initMarketingModalImages, 100);

  // Открытие модального окна при клике на рекламное изображение
  zoomableImages.forEach((img) => {
    img.addEventListener("click", () => {
      if (marketingModal) {
        // Находим активный слайд в основном слайдере
        const mainSlides = document.querySelectorAll("#marketing-div .slide");
        let activeSlideIndex = 0;

        mainSlides.forEach((slide, index) => {
          if (slide.classList.contains("active")) {
            activeSlideIndex = index;
          }
        });

        // Открываем модальное окно с тем же индексом слайда
        openMarketingModal(activeSlideIndex);
      }
    });
  });

  // Функция открытия модального окна рекламы
  function openMarketingModal(slideIndex = 0) {
    if (!marketingModal) return;

    currentMarketingSlide = slideIndex;
    goToMarketingSlide(currentMarketingSlide);
    marketingModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  // Функция закрытия модального окна рекламы
  function closeMarketingModal() {
    if (marketingModal) {
      marketingModal.classList.remove("active");
      document.body.style.overflow = "";
    }
  }

  // Переключение слайдов
  function goToMarketingSlide(slideIndex) {
    // Зацикливание
    if (slideIndex >= marketingSlides.length) slideIndex = 0;
    if (slideIndex < 0) slideIndex = marketingSlides.length - 1;

    currentMarketingSlide = slideIndex;

    // Убираем active со всех слайдов и точек
    marketingSlides.forEach((slide) => slide.classList.remove("active"));
    marketingDots.forEach((dot) => dot.classList.remove("active"));

    // Добавляем active к текущему слайду и точке
    marketingSlides[currentMarketingSlide]?.classList.add("active");
    marketingDots[currentMarketingSlide]?.classList.add("active");
  }

  // Обработчики кнопок навигации
  if (marketingPrevBtn) {
    marketingPrevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      goToMarketingSlide(currentMarketingSlide - 1);
    });
  }

  if (marketingNextBtn) {
    marketingNextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      goToMarketingSlide(currentMarketingSlide + 1);
    });
  }

  // Обработчики точек
  marketingDots.forEach((dot, index) => {
    dot.addEventListener("click", (e) => {
      e.stopPropagation();
      goToMarketingSlide(index);
    });
  });

  // Закрытие по клику на крестик
  if (marketingModalCloseBtn) {
    marketingModalCloseBtn.addEventListener("click", closeMarketingModal);
  }

  // Закрытие по клику на overlay
  if (marketingModalOverlay) {
    marketingModalOverlay.addEventListener("click", closeMarketingModal);
  }

  // Закрытие по клику на задний фон модального окна (backdrop)
  if (marketingModal) {
    marketingModal.addEventListener("click", (e) => {
      // Закрываем только если кликнули именно по фону,
      // а не по контенту внутри модального окна
      if (e.target === marketingModal) {
        closeMarketingModal();
      }
    });
  }

  // Закрытие по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && marketingModal?.classList.contains("active")) {
      closeMarketingModal();
    }
  });

  // Навигация стрелками клавиатуры
  document.addEventListener("keydown", (e) => {
    if (marketingModal?.classList.contains("active")) {
      if (e.key === "ArrowLeft") {
        goToMarketingSlide(currentMarketingSlide - 1);
      } else if (e.key === "ArrowRight") {
        goToMarketingSlide(currentMarketingSlide + 1);
      }
    }
  });
});
