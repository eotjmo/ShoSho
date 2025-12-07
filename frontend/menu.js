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

        // Обновляем мобільну кнопку закладок на карточках
        const cardBookmarkBtnMobile = document.querySelector(
          `.item-bookmark-btn-mobile[data-item-id="${item._id}"]`
        );
        if (cardBookmarkBtnMobile) {
          cardBookmarkBtnMobile.classList.remove("active");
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
  const mainCategoryNavs = document.querySelectorAll(".category-nav");

  if (!menuContentWrapper || categorySections.length === 0) return;

  // Створюємо мапу категорій для швидкого пошуку (підкатегорія -> li елемент)
  const categoryMap = new Map();
  categoryListItems.forEach((li) => {
    const categoryName = li.textContent.trim();
    categoryMap.set(categoryName, li);
  });

  // Створюємо мапу: підкатегорія -> основна категорія (nav блок)
  const subcategoryToMainCategoryMap = new Map();
  mainCategoryNavs.forEach((nav) => {
    const subcategories = nav.querySelectorAll(".category-list li");
    subcategories.forEach((li) => {
      const subcategoryName = li.textContent.trim();
      subcategoryToMainCategoryMap.set(subcategoryName, nav);
    });
  });

  // Функція для оновлення активної категорії
  function updateActiveCategory() {
    // Якщо відбувається програмний скрол, не оновлюємо категорію
    if (menuContentWrapper.dataset.programmaticScroll === "true") {
      return;
    }

    // Якщо користувач вручну вибрав категорію, повністю блокуємо оновлення
    // Це запобігає перезапису підсвітки під час скролу до вибраної категорії
    if (menuContentWrapper.dataset.selectedCategory) {
      return;
    }

    const scrollTop = menuContentWrapper.scrollTop;
    const viewportHeight = menuContentWrapper.clientHeight;
    // Збільшуємо offset для triggerPoint, щоб перевіряти секції ближче до центру viewport
    // Це запобігає ранньому спрацюванню під час скролу
    // Для мобільних пристроїв використовуємо більший offset (40% замість 30%)
    const isMobile = window.innerWidth <= 768;
    const triggerOffset = isMobile ? 0.4 : 0.3;
    const triggerPoint = scrollTop + viewportHeight * triggerOffset;

    let currentCategory = null;

    // Проходимо по всім секціям і знаходимо поточну
    categorySections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;

      // Якщо секція перетинає точку спрацьовування
      if (sectionTop <= triggerPoint && sectionBottom > triggerPoint) {
        currentCategory = section.getAttribute("data-category");
      }
    });

    // Якщо нічого не знайдено, беремо останню видиму секцію
    if (!currentCategory) {
      for (let i = categorySections.length - 1; i >= 0; i--) {
        const section = categorySections[i];
        if (section.offsetTop <= triggerPoint) {
          currentCategory = section.getAttribute("data-category");
          break;
        }
      }
    }

    // Оновлюємо підсвітку в меню
    if (currentCategory) {
      // Підсвічуємо підкатегорію
      categoryListItems.forEach((li) => li.classList.remove("highlight"));
      const activeLi = categoryMap.get(currentCategory);
      if (activeLi) {
        activeLi.classList.add("highlight");
      }

      // Визначаємо основну категорію для цієї підкатегорії
      const mainCategoryNav = subcategoryToMainCategoryMap.get(currentCategory);
      if (mainCategoryNav) {
        // Закриваємо всі основні категорії
        mainCategoryNavs.forEach((nav) => {
          nav.classList.remove("active");
        });
        // Відкриваємо поточну основну категорію
        mainCategoryNav.classList.add("active");

        // На мобільних пристроях оновлюємо мобільні підкатегорії та селектор
        if (window.innerWidth <= 768) {
          const mobileMainSelect =
            document.getElementById("mobile-main-select");
          const mobileSubTabs = document.querySelector(
            ".mobile-subcategory-tabs"
          );

          // Перевіряємо, чи змінилась основна категорія
          const previousMainCategory = mobileMainSelect
            ? mobileMainSelect.value
            : null;
          if (
            mobileMainSelect &&
            mainCategoryNav.id &&
            previousMainCategory !== mainCategoryNav.id
          ) {
            // Якщо змінилась основна категорія, перебудовуємо підкатегорії без автоматичного скролу
            mobileMainSelect.value = mainCategoryNav.id;
            // Встановлюємо прапорець, щоб не викликати автоматичний скрол
            mobileMainSelect.setAttribute("data-skip-autoscroll", "true");
            // Викликаємо функцію для перебудови підкатегорій через обробник change події
            mobileMainSelect.dispatchEvent(new Event("change"));
          } else if (mobileMainSelect && mainCategoryNav.id) {
            // Якщо основна категорія не змінилась, просто оновлюємо значення (якщо потрібно)
            if (mobileMainSelect.value !== mainCategoryNav.id) {
              mobileMainSelect.value = mainCategoryNav.id;
            }
          }

          // Оновлюємо активний "чіпс" підкатегорії
          if (mobileSubTabs) {
            const pills = mobileSubTabs.querySelectorAll(
              ".mobile-subcategory-pill"
            );
            pills.forEach((pill) => {
              pill.classList.remove("active");
              if (pill.textContent.trim() === currentCategory) {
                pill.classList.add("active");
                // Прокручуємо до активної пілюлі, якщо вона не видима
                setTimeout(() => {
                  pill.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                    inline: "center",
                  });
                }, 100);
              }
            });
          }

          // Оновлюємо мобільний сайдбар
          const mobileCategoryNavs = document.querySelectorAll(
            ".mobile-category-nav"
          );
          const mobileCategoryLists = document.querySelectorAll(
            ".mobile-category-list"
          );

          // Оновлюємо основну категорію в мобільному сайдбарі
          mobileCategoryNavs.forEach((nav) => {
            nav.classList.remove("active");
            if (nav.getAttribute("data-category-id") === mainCategoryNav.id) {
              nav.classList.add("active");
            }
          });

          // Оновлюємо підсвітку підкатегорії в мобільному сайдбарі
          mobileCategoryLists.forEach((list) => {
            list.querySelectorAll("li").forEach((li) => {
              li.classList.remove("highlight");
              if (li.textContent.trim() === currentCategory) {
                li.classList.add("highlight");
                // Розгортаємо категорію, якщо вона згорнута
                const parentNav = list.closest(".mobile-category-nav");
                if (parentNav) {
                  parentNav.classList.add("active");
                }
              }
            });
          });
        }
      }
    }
  }

  // Функція для програмного скролу з тимчасовим вимкненням scroll spy
  function programmaticScrollTo(target, options = {}) {
    // Встановлюємо прапорець програмного скролу
    menuContentWrapper.dataset.programmaticScroll = "true";

    // Виконуємо скрол
    menuContentWrapper.scrollTo({
      top: target,
      behavior: options.behavior || "smooth",
    });

    const currentScrollTop = menuContentWrapper.scrollTop;
    const scrollDistance = Math.abs(target - currentScrollTop);

    // Визначаємо час завершення скролу на основі відстані
    // Для smooth скроллу: приблизно 1.5ms на 1px, мінімум 2000ms, максимум 8000ms
    let scrollDuration = 2000;
    if (options.behavior === "smooth" || !options.behavior) {
      scrollDuration = Math.min(Math.max(scrollDistance * 1.5, 2000), 8000);
    } else {
      scrollDuration = 100;
    }

    // Визначаємо затримку для визначення завершення скролу (більше для великих скроллів)
    const scrollEndDelay = Math.min(Math.max(scrollDistance * 0.01, 300), 1000);

    // Додаємо обробник scrollend для точного визначення завершення скролу
    let scrollEndTimeout;
    let isScrollEnded = false;
    const handleScrollEnd = () => {
      clearTimeout(scrollEndTimeout);
      scrollEndTimeout = setTimeout(() => {
        if (!isScrollEnded) {
          isScrollEnded = true;
          const hadSelectedCategory =
            menuContentWrapper.dataset.selectedCategory;
          menuContentWrapper.removeAttribute("data-programmatic-scroll");
          if (hadSelectedCategory) {
            // Для великих скроллів збільшуємо час блокування scroll spy
            const unblockDelay = Math.min(
              Math.max(scrollDistance * 0.002, 1000),
              2000
            );
            setTimeout(() => {
              menuContentWrapper.removeAttribute("data-selected-category");
            }, unblockDelay);
          }
          if (!hadSelectedCategory) {
            setTimeout(updateActiveCategory, 200);
          }
          menuContentWrapper.removeEventListener("scroll", handleScrollEnd);
        }
      }, scrollEndDelay);
    };

    menuContentWrapper.addEventListener("scroll", handleScrollEnd);

    // Fallback: знімаємо прапорець після максимального часу очікування
    setTimeout(() => {
      if (!isScrollEnded) {
        isScrollEnded = true;
        const hadSelectedCategory = menuContentWrapper.dataset.selectedCategory;
        menuContentWrapper.removeAttribute("data-programmatic-scroll");
        menuContentWrapper.removeEventListener("scroll", handleScrollEnd);
        if (hadSelectedCategory) {
          // Для великих скроллів збільшуємо час блокування scroll spy
          const unblockDelay = Math.min(
            Math.max(scrollDistance * 0.002, 1000),
            2000
          );
          setTimeout(() => {
            menuContentWrapper.removeAttribute("data-selected-category");
          }, unblockDelay);
        }
        if (!hadSelectedCategory) {
          setTimeout(updateActiveCategory, 200);
        }
      }
    }, scrollDuration);
  }

  // Експортуємо функцію для використання в інших місцях
  window.programmaticScrollTo = programmaticScrollTo;

  // Додаємо обробник скролу з throttling для продуктивності
  let scrollTimeout;
  let lastScrollTop = menuContentWrapper.scrollTop;
  let scrollVelocity = 0;
  const isMobileDevice = window.innerWidth <= 768;

  menuContentWrapper.addEventListener("scroll", () => {
    // Якщо відбувається програмний скрол, не викликаємо updateActiveCategory
    if (menuContentWrapper.dataset.programmaticScroll === "true") {
      return;
    }

    // Перевіряємо швидкість скролу - якщо скрол швидкий, не оновлюємо категорію
    const currentScrollTop = menuContentWrapper.scrollTop;
    scrollVelocity = Math.abs(currentScrollTop - lastScrollTop);
    lastScrollTop = currentScrollTop;

    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }

    // Для мобільних пристроїв використовуємо більші затримки та менший поріг швидкості
    const velocityThreshold = isMobileDevice ? 30 : 50;
    const baseDelay = isMobileDevice ? 300 : 200;
    const fastScrollDelay = isMobileDevice ? 600 : 500;
    const delay =
      scrollVelocity > velocityThreshold ? fastScrollDelay : baseDelay;

    scrollTimeout = setTimeout(() => {
      // Перевіряємо, чи скрол дійсно зупинився
      // Для мобільних пристроїв використовуємо більший поріг стабільності
      const stabilityThreshold = isMobileDevice ? 10 : 5;
      const finalScrollTop = menuContentWrapper.scrollTop;
      if (Math.abs(finalScrollTop - lastScrollTop) < stabilityThreshold) {
        updateActiveCategory();
      }
    }, delay);
  });

  // Викликаємо одразу для початкової установки
  setTimeout(updateActiveCategory, 200);
}

// Чекаємо, поки завантажиться сторінка menu.html
document.addEventListener("DOMContentLoaded", function () {
  updateBookmarksCounter(); // Обновляем счетчик закладок при загрузке

  // Загружаем все товары сразу по категориям
  fetchAndRenderAllMenu();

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
        // Обновляем мобільну кнопку на карточке
        const cardBookmarkBtnMobile = document.querySelector(
          `.item-bookmark-btn-mobile[data-item-id="${itemId}"]`
        );
        if (cardBookmarkBtnMobile) {
          cardBookmarkBtnMobile.classList.remove("active");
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
        // Обновляем мобільну кнопку на карточке
        const cardBookmarkBtnMobile = document.querySelector(
          `.item-bookmark-btn-mobile[data-item-id="${itemId}"]`
        );
        if (cardBookmarkBtnMobile) {
          cardBookmarkBtnMobile.classList.add("active");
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

  if (bookmarksBtn) {
    const bookmarksBtnIcon = bookmarksBtn.querySelector("i");
    const bookmarksBtnText = bookmarksBtn.querySelector("span");

    if (count === 0) {
      if (bookmarksBtnText) {
        bookmarksBtnText.innerHTML = "Закладки порожні";
      }
      bookmarksBtn.classList.remove("has-items");
    } else {
      // Створюємо структуру з числом і словом в один ряд
      let text = "";
      if (count === 1) {
        text = `<span class="bookmarks-count-number">1</span> <span class="bookmarks-count-text">позиція</span>`;
      } else if (count >= 2 && count <= 4) {
        text = `<span class="bookmarks-count-number">${count}</span> <span class="bookmarks-count-text">позиції</span>`;
      } else {
        text = `<span class="bookmarks-count-number">${count}</span> <span class="bookmarks-count-text">позицій</span>`;
      }

      if (bookmarksBtnText) {
        bookmarksBtnText.innerHTML = text;
      }
      bookmarksBtn.classList.add("has-items");
    }
  }
}

// Зберігаємо всі товари для пошуку
let allMenuItems = [];

// Функция для загрузки и отображения всех категорий меню
async function fetchAndRenderAllMenu(searchQuery = "") {
  const menuContainer = document.getElementById("menu-content-list");

  if (!menuContainer) {
    console.error("Контейнер menu-content-list не найден!");
    return;
  }

  try {
    // Загружаем все товары (тільки якщо ще не завантажені)
    if (allMenuItems.length === 0) {
      const response = await fetch("/api/menu");

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          `Помилка сервера: ${response.status} - ${
            errorData.error || response.statusText
          }`
        );
      }

      allMenuItems = await response.json();
      console.log("Завантажено товарів:", allMenuItems.length);
    }

    // Фільтруємо товари за пошуковим запитом
    let filteredItems = allMenuItems;
    if (searchQuery && searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase().trim();
      filteredItems = allMenuItems.filter((item) => {
        const name = (item.name || "").toLowerCase();
        const description = (item.description || "").toLowerCase();
        const subtitle = (item.subtitle || "").toLowerCase();
        return (
          name.includes(query) ||
          description.includes(query) ||
          subtitle.includes(query)
        );
      });
    }

    // Очищаємо контейнер
    menuContainer.innerHTML = "";

    // Если товаров нет (тільки при пошуку)
    if (filteredItems.length === 0) {
      const emptyMsg = document.createElement("div");
      emptyMsg.className = "no-results-message";
      emptyMsg.innerHTML = `
        <i class="fas fa-search"></i>
        <p><strong>Товар не знайдено</strong><br>Спробуйте перевірити правильність написання або використайте інші ключові слова.</p>
      `;
      menuContainer.appendChild(emptyMsg);
      // Не ініціалізуємо scroll spy при пошуку
      return;
    }

    // Группируем товары по категориям
    const categoriesMap = {};
    filteredItems.forEach((item) => {
      const category = item.category || "Інше";
      if (!categoriesMap[category]) {
        categoriesMap[category] = [];
      }
      categoriesMap[category].push(item);
    });

    // Отримуємо порядок категорій з меню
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

    // Ініціалізуємо scroll spy після завантаження всіх товарів (тільки якщо не пошук)
    if (!searchQuery || searchQuery.trim() === "") {
      initScrollSpy();
    }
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
        <div class="item-image-wrapper-mobile">
          ${
            item.image_url
              ? `<img src="${item.image_url}" alt="${item.name}" class="item-image">`
              : '<div class="item-image-placeholder"></div>'
          }
          <button class="item-bookmark-btn-mobile ${bookmarkClass}" 
                  data-item-id="${item._id}" 
                  aria-label="Додати в закладки">
            <i class="fas fa-bookmark"></i>
          </button>
        </div>
        ${
          item.description
            ? `<p class="item-description">${item.description}</p>`
            : ""
        }
        ${item.weight ? `<span class="item-weight">${item.weight}</span>` : ""}
        ${tagsHTML}
      </div>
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
  `;

  // Додаємо картку в контейнер
  container.appendChild(itemCard);

  // Добавляем обработчик клика на карточку товара
  itemCard.addEventListener("click", (e) => {
    if (
      !e.target.closest(".item-bookmark-btn") &&
      !e.target.closest(".item-bookmark-btn-mobile")
    ) {
      openProductModal(item);
    }
  });

  // Добавляем обработчик для кнопки закладки (ПК версія)
  const bookmarkBtn = itemCard.querySelector(".item-bookmark-btn");
  if (bookmarkBtn) {
    bookmarkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const itemId = bookmarkBtn.getAttribute("data-item-id");

      if (bookmarkBtn.classList.contains("active")) {
        removeFromBookmarks(itemId);
        bookmarkBtn.classList.remove("active");
        updateModalBookmarkButton(itemId);
        // Синхронізуємо мобільну кнопку
        const mobileBtn = itemCard.querySelector(".item-bookmark-btn-mobile");
        if (mobileBtn) mobileBtn.classList.remove("active");
      } else {
        addToBookmarks(itemId, item);
        bookmarkBtn.classList.add("active");
        updateModalBookmarkButton(itemId);
        // Синхронізуємо мобільну кнопку
        const mobileBtn = itemCard.querySelector(".item-bookmark-btn-mobile");
        if (mobileBtn) mobileBtn.classList.add("active");
      }
    });
  }

  // Добавляем обработчик для кнопки закладки (мобільна версія)
  const bookmarkBtnMobile = itemCard.querySelector(".item-bookmark-btn-mobile");
  if (bookmarkBtnMobile) {
    bookmarkBtnMobile.addEventListener("click", (e) => {
      e.stopPropagation();
      const itemId = bookmarkBtnMobile.getAttribute("data-item-id");

      if (bookmarkBtnMobile.classList.contains("active")) {
        removeFromBookmarks(itemId);
        bookmarkBtnMobile.classList.remove("active");
        updateModalBookmarkButton(itemId);
        // Синхронізуємо ПК кнопку
        if (bookmarkBtn) bookmarkBtn.classList.remove("active");
      } else {
        addToBookmarks(itemId, item);
        bookmarkBtnMobile.classList.add("active");
        updateModalBookmarkButton(itemId);
        // Синхронізуємо ПК кнопку
        if (bookmarkBtn) bookmarkBtn.classList.add("active");
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const headers = document.querySelectorAll(".category-title-main");
  const allListItems = document.querySelectorAll(".category-list li");
  const mobileMainSelect = document.getElementById("mobile-main-select");
  const mobileSubTabs = document.querySelector(".mobile-subcategory-tabs");

  // 1. Функция подсветки
  function highlightFirstItem(navBlock) {
    allListItems.forEach((li) => li.classList.remove("highlight"));
    const firstItem = navBlock.querySelector(".category-list li");
    if (firstItem) {
      firstItem.classList.add("highlight");
    }
  }

  // 2. Клик по ЗАГОЛОВКАМ (Открываем меню + Меняем URL + Скролим до першої підкатегорії)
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

      // Знаходимо першу підкатегорію і скролимо до неї
      const firstSubcategory = currentNav.querySelector(".category-list li");
      if (firstSubcategory) {
        const categoryName = firstSubcategory.textContent.trim();
        const categoryId = `category-${categoryName
          .toLowerCase()
          .replace(/\s+/g, "-")}`;
        const categorySection = document.getElementById(categoryId);

        if (categorySection) {
          const menuContentWrapper = document.querySelector(
            ".menu-content-wrapper"
          );
          if (menuContentWrapper) {
            // Встановлюємо прапорець, щоб scroll spy не переключав категорію під час скролу
            menuContentWrapper.dataset.selectedCategory = categoryName;
            menuContentWrapper.dataset.programmaticScroll = "true";

            const offsetTop = categorySection.offsetTop - 120;
            const currentScrollTop = menuContentWrapper.scrollTop;
            const scrollDistance = Math.abs(offsetTop - currentScrollTop);

            // Використовуємо programmaticScrollTo для правильного управління флагами
            if (window.programmaticScrollTo) {
              window.programmaticScrollTo(offsetTop, { behavior: "smooth" });
            } else {
              menuContentWrapper.scrollTo({
                top: offsetTop,
                behavior: "smooth",
              });
              // Якщо programmaticScrollTo недоступна, знімаємо прапорець через час
              // Для великих скроллів збільшуємо час блокування
              const unblockDelay = Math.min(
                Math.max(scrollDistance * 0.002, 2000),
                4000
              );
              setTimeout(() => {
                menuContentWrapper.removeAttribute("data-programmatic-scroll");
                menuContentWrapper.removeAttribute("data-selected-category");
              }, unblockDelay);
            }

            // Підсвічуємо першу підкатегорію
            allListItems.forEach((li) => li.classList.remove("highlight"));
            firstSubcategory.classList.add("highlight");
          }
        }
      }

      // Якщо є мобільний селектор і ми на мобільному — синхронізуємо його
      if (mobileMainSelect && window.innerWidth <= 768) {
        mobileMainSelect.value = currentNav.id;
        buildMobileSubTabsForNav(currentNav.id);
      }
    });
  });

  // 2.1. Мобільний селектор основної категорії + "чіпси" підкатегорій
  function buildMobileSubTabsForNav(navId) {
    // Перевіряємо, чи потрібно пропустити автоматичний скрол (встановлено з scroll spy)
    const skipAutoScroll =
      mobileMainSelect &&
      mobileMainSelect.getAttribute("data-skip-autoscroll") === "true";
    if (skipAutoScroll) {
      mobileMainSelect.removeAttribute("data-skip-autoscroll");
    }
    if (!mobileSubTabs) return;
    const nav = document.getElementById(navId);
    if (!nav) return;

    // Активуємо відповідний блок меню (щоб працювала існуюча логіка)
    const headerBtn = nav.querySelector(".category-title-main");
    if (headerBtn) {
      headerBtn.click();
    }

    // Очищаємо підкатегорії
    mobileSubTabs.innerHTML = "";

    const subItems = nav.querySelectorAll(".category-list li");
    subItems.forEach((li, index) => {
      const pill = document.createElement("button");
      pill.className = "mobile-subcategory-pill";
      if (index === 0) pill.classList.add("active");
      pill.textContent = li.textContent.trim();

      pill.addEventListener("click", () => {
        const categoryName = li.textContent.trim();
        const categoryId = `category-${categoryName
          .toLowerCase()
          .replace(/\s+/g, "-")}`;
        const categorySection = document.getElementById(categoryId);

        if (categorySection) {
          // Підсвічуємо активний "чіпс" ОДРАЗУ (до скролу)
          mobileSubTabs
            .querySelectorAll(".mobile-subcategory-pill")
            .forEach((p) => p.classList.remove("active"));
          pill.classList.add("active");

          const menuContentWrapper = document.querySelector(
            ".menu-content-wrapper"
          );
          if (menuContentWrapper) {
            // Встановлюємо прапорець програмного скролу ПЕРЕД викликом scrollTo
            menuContentWrapper.dataset.programmaticScroll = "true";

            // Збільшуємо offset, щоб перший товар був повністю видимий
            const offsetTop = categorySection.offsetTop - 120;
            if (window.programmaticScrollTo) {
              window.programmaticScrollTo(offsetTop, { behavior: "smooth" });
            } else {
              menuContentWrapper.scrollTo({
                top: offsetTop,
                behavior: "smooth",
              });
              // Якщо programmaticScrollTo недоступна, знімаємо прапорець через час
              setTimeout(() => {
                menuContentWrapper.removeAttribute("data-programmatic-scroll");
              }, 1500);
            }
          }
        }
      });

      mobileSubTabs.appendChild(pill);
    });

    // Після побудови автоматично переходимо до першої підкатегорії (тільки якщо не skipAutoScroll)
    if (!skipAutoScroll) {
      const firstPill = mobileSubTabs.querySelector(".mobile-subcategory-pill");
      if (firstPill) {
        firstPill.click();
      }
    }
  }

  // Ініціалізація мобільного селектора при завантаженні
  if (mobileMainSelect) {
    buildMobileSubTabsForNav(mobileMainSelect.value);

    mobileMainSelect.addEventListener("change", () => {
      buildMobileSubTabsForNav(mobileMainSelect.value);
    });
  }

  // 3. Клик по пунктам категорий - скролим до відповідної секції
  allListItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      // Получаем название категории
      const categoryName = item.textContent.trim();
      console.log("Выбрана категория:", categoryName);

      // ЗНАЙДЕМО menuContentWrapper ОДРАЗУ і встановлюємо флаги ДО будь-яких інших дій
      const menuContentWrapper = document.querySelector(
        ".menu-content-wrapper"
      );

      // Встановлюємо флаги ОДРАЗУ синхронно, щоб заблокувати scroll spy
      // Це має бути зроблено ДО будь-яких інших операцій
      if (menuContentWrapper) {
        menuContentWrapper.dataset.selectedCategory = categoryName;
        menuContentWrapper.dataset.programmaticScroll = "true";
      }

      // Підсвічуємо вибраний пункт ОДРАЗУ (до скролу)
      allListItems.forEach((li) => li.classList.remove("highlight"));
      item.classList.add("highlight");

      // Спеціальна обробка для "Основні страви" - скролимо до marketing-div
      if (categoryName === "Основні страви") {
        const marketingDiv = document.getElementById("marketing-div");
        if (marketingDiv && menuContentWrapper) {
          // Визначаємо основну категорію і відкриваємо її
          const mainCategoryNavs = document.querySelectorAll(".category-nav");
          mainCategoryNavs.forEach((nav) => {
            const subcategories = nav.querySelectorAll(".category-list li");
            subcategories.forEach((li) => {
              if (li === item) {
                mainCategoryNavs.forEach((n) => n.classList.remove("active"));
                nav.classList.add("active");
              }
            });
          });

          // Скролимо до marketing-div
          const offsetTop = marketingDiv.offsetTop - 120;
          const currentScrollTop = menuContentWrapper.scrollTop;
          const scrollDistance = Math.abs(offsetTop - currentScrollTop);
          const estimatedScrollTime = Math.min(
            Math.max(scrollDistance * 1.2, 2000),
            6000
          );

          if (window.programmaticScrollTo) {
            window.programmaticScrollTo(offsetTop, { behavior: "smooth" });
            setTimeout(() => {
              if (
                menuContentWrapper.dataset.selectedCategory === categoryName
              ) {
                menuContentWrapper.removeAttribute("data-programmatic-scroll");
                const clearDelay = scrollDistance > 2000 ? 1000 : 600;
                setTimeout(() => {
                  if (
                    menuContentWrapper.dataset.selectedCategory === categoryName
                  ) {
                    menuContentWrapper.removeAttribute(
                      "data-selected-category"
                    );
                  }
                }, clearDelay);
              }
            }, estimatedScrollTime + 400);
          } else {
            menuContentWrapper.scrollTo({
              top: offsetTop,
              behavior: "smooth",
            });
            setTimeout(() => {
              menuContentWrapper.removeAttribute("data-programmatic-scroll");
              const clearDelay = scrollDistance > 2000 ? 1000 : 600;
              setTimeout(() => {
                if (
                  menuContentWrapper.dataset.selectedCategory === categoryName
                ) {
                  menuContentWrapper.removeAttribute("data-selected-category");
                }
              }, clearDelay);
            }, estimatedScrollTime);
          }
        }
        return;
      }

      // Знаходимо відповідну секцію
      const categoryId = `category-${categoryName
        .toLowerCase()
        .replace(/\s+/g, "-")}`;
      const categorySection = document.getElementById(categoryId);

      if (categorySection) {
        // Визначаємо основну категорію для цієї підкатегорії і відкриваємо її
        const mainCategoryNavs = document.querySelectorAll(".category-nav");
        mainCategoryNavs.forEach((nav) => {
          const subcategories = nav.querySelectorAll(".category-list li");
          subcategories.forEach((li) => {
            if (li === item) {
              // Закриваємо всі основні категорії
              mainCategoryNavs.forEach((n) => n.classList.remove("active"));
              // Відкриваємо поточну основну категорію
              nav.classList.add("active");
            }
          });
        });

        // Скролимо до секції з тимчасовим вимкненням scroll spy
        if (menuContentWrapper) {
          // Збільшуємо offset, щоб перший товар був повністю видимий
          const currentScrollTop = menuContentWrapper.scrollTop;
          const offsetTop = categorySection.offsetTop - 120; // 120px відступ зверху
          const scrollDistance = Math.abs(offsetTop - currentScrollTop);

          // Обчислюємо час скроллу на основі відстані
          // Для smooth скроллу: приблизно 1-1.5ms на 1px, мінімум 2000ms, максимум 6000ms для дуже довгих скроллів
          const estimatedScrollTime = Math.min(
            Math.max(scrollDistance * 1.2, 2000),
            6000
          );

          if (window.programmaticScrollTo) {
            window.programmaticScrollTo(offsetTop, { behavior: "smooth" });
            // Після завершення скролу очищаємо флаги
            // Використовуємо обчислений час + додатковий буфер для гарантії завершення скролу
            setTimeout(() => {
              if (
                menuContentWrapper.dataset.selectedCategory === categoryName
              ) {
                menuContentWrapper.removeAttribute("data-programmatic-scroll");
                // Даємо час scroll spy оновитися з правильною категорією, потім очищаємо прапорець
                // Для довгих скроллів даємо більше часу
                const clearDelay = scrollDistance > 2000 ? 1000 : 600;
                setTimeout(() => {
                  if (
                    menuContentWrapper.dataset.selectedCategory === categoryName
                  ) {
                    menuContentWrapper.removeAttribute(
                      "data-selected-category"
                    );
                  }
                }, clearDelay);
              }
            }, estimatedScrollTime + 400);
          } else {
            menuContentWrapper.scrollTo({
              top: offsetTop,
              behavior: "smooth",
            });
            // Якщо programmaticScrollTo недоступна, знімаємо прапорець через час
            setTimeout(() => {
              menuContentWrapper.removeAttribute("data-programmatic-scroll");
              // Зберігаємо вибрану категорію ще трохи, щоб scroll spy не перезаписав
              const clearDelay = scrollDistance > 2000 ? 1000 : 600;
              setTimeout(() => {
                if (
                  menuContentWrapper.dataset.selectedCategory === categoryName
                ) {
                  menuContentWrapper.removeAttribute("data-selected-category");
                }
              }, clearDelay);
            }, estimatedScrollTime);
          }
        }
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
            const menuContentWrapper = document.querySelector(
              ".menu-content-wrapper"
            );
            if (menuContentWrapper && window.programmaticScrollTo) {
              // Збільшуємо offset, щоб перший товар був повністю видимий
              const offsetTop = categorySection.offsetTop - 120;
              window.programmaticScrollTo(offsetTop, { behavior: "smooth" });
            } else if (categorySection) {
              categorySection.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }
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

  // Пошук товарів
  const searchInput = document.getElementById("menu-search-input");
  const searchBar = document.querySelector(".search-bar");
  let searchTimeout;

  // Функція debounce для пошуку
  function debounce(func, wait) {
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(searchTimeout);
        func(...args);
      };
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(later, wait);
    };
  }

  // Обробник пошуку
  if (searchInput) {
    const marketingDiv = document.getElementById("marketing-div");

    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.trim();

      // Показуємо/ховаємо marketing-div залежно від наявності пошукового запиту
      if (marketingDiv) {
        if (query.length > 0) {
          marketingDiv.style.display = "none";
        } else {
          marketingDiv.style.display = "";
        }
      }

      // Додаємо анімацію при введенні
      if (query.length > 0) {
        searchBar.classList.add("searching");
      } else {
        searchBar.classList.remove("searching");
      }

      // Виконуємо пошук з debounce
      debounce(() => {
        fetchAndRenderAllMenu(query);
      }, 300)();
    });

    // Очищення пошуку при натисканні Escape
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        searchInput.value = "";
        searchBar.classList.remove("searching");
        // Показуємо marketing-div при очищенні пошуку
        if (marketingDiv) {
          marketingDiv.style.display = "";
        }
        fetchAndRenderAllMenu("");
      }
    });
  }

  // ============================================
  // МОБІЛЬНИЙ САЙДБАР
  // ============================================

  const mobileSidebar = document.getElementById("mobile-sidebar");
  const mobileSidebarToggle = document.getElementById("mobile-sidebar-toggle");
  const mobileSidebarClose = document.getElementById("mobile-sidebar-close");
  const mobileSidebarOverlay = mobileSidebar?.querySelector(
    ".mobile-sidebar-overlay"
  );
  const mobileCategoryNavs = document.querySelectorAll(".mobile-category-nav");
  const mobileCategoryLists = document.querySelectorAll(
    ".mobile-category-list"
  );
  const mobileSidebarSearchInput = document.getElementById(
    "mobile-sidebar-search-input"
  );

  // Функція відкриття сайдбара
  function openMobileSidebar() {
    if (mobileSidebar) {
      mobileSidebar.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  }

  // Функція закриття сайдбара
  function closeMobileSidebar() {
    if (mobileSidebar) {
      mobileSidebar.classList.remove("active");
      document.body.style.overflow = "";
    }
  }

  // Відкриття сайдбара
  if (mobileSidebarToggle) {
    mobileSidebarToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      openMobileSidebar();
    });
  }

  // Закриття сайдбара
  if (mobileSidebarClose) {
    mobileSidebarClose.addEventListener("click", (e) => {
      e.stopPropagation();
      closeMobileSidebar();
    });
  }

  // Закриття по кліку на overlay
  if (mobileSidebarOverlay) {
    mobileSidebarOverlay.addEventListener("click", () => {
      closeMobileSidebar();
    });
  }

  // Закриття по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileSidebar?.classList.contains("active")) {
      closeMobileSidebar();
    }
  });

  // Розгортання/згортання категорій
  mobileCategoryNavs.forEach((nav) => {
    const header = nav.querySelector(".mobile-category-header");
    if (header) {
      header.addEventListener("click", () => {
        nav.classList.toggle("active");
      });
    }
  });

  // Клік по підкатегорії в мобільному сайдбарі
  mobileCategoryLists.forEach((list) => {
    const items = list.querySelectorAll("li");
    items.forEach((item) => {
      item.addEventListener("click", () => {
        const categoryName = item.textContent.trim();

        // Закриваємо сайдбар
        closeMobileSidebar();

        // Спеціальна обробка для "Основні страви" - скролимо до marketing-div
        if (categoryName === "Основні страви") {
          const marketingDiv = document.getElementById("marketing-div");
          const menuContentWrapper = document.querySelector(
            ".menu-content-wrapper"
          );

          if (marketingDiv && menuContentWrapper) {
            // Встановлюємо флаги
            menuContentWrapper.dataset.selectedCategory = categoryName;
            menuContentWrapper.dataset.programmaticScroll = "true";

            // Підсвічуємо вибраний пункт
            const allListItems = document.querySelectorAll(".category-list li");
            allListItems.forEach((li) => {
              if (li.textContent.trim() === categoryName) {
                allListItems.forEach((l) => l.classList.remove("highlight"));
                li.classList.add("highlight");
              }
            });

            // Визначаємо основну категорію і відкриваємо її
            const mainCategoryNavs = document.querySelectorAll(".category-nav");
            mainCategoryNavs.forEach((mainNav) => {
              const subcategories =
                mainNav.querySelectorAll(".category-list li");
              subcategories.forEach((li) => {
                if (li.textContent.trim() === categoryName) {
                  mainCategoryNavs.forEach((n) => n.classList.remove("active"));
                  mainNav.classList.add("active");
                }
              });
            });

            // Скролимо до marketing-div
            const offsetTop = marketingDiv.offsetTop - 120;
            const currentScrollTop = menuContentWrapper.scrollTop;
            const scrollDistance = Math.abs(offsetTop - currentScrollTop);
            const estimatedScrollTime = Math.min(
              Math.max(scrollDistance * 1.2, 2000),
              6000
            );

            if (window.programmaticScrollTo) {
              window.programmaticScrollTo(offsetTop, { behavior: "smooth" });
              setTimeout(() => {
                if (
                  menuContentWrapper.dataset.selectedCategory === categoryName
                ) {
                  menuContentWrapper.removeAttribute(
                    "data-programmatic-scroll"
                  );
                  const clearDelay = scrollDistance > 2000 ? 1000 : 600;
                  setTimeout(() => {
                    if (
                      menuContentWrapper.dataset.selectedCategory ===
                      categoryName
                    ) {
                      menuContentWrapper.removeAttribute(
                        "data-selected-category"
                      );
                    }
                  }, clearDelay);
                }
              }, estimatedScrollTime + 400);
            } else {
              menuContentWrapper.scrollTo({
                top: offsetTop,
                behavior: "smooth",
              });
              setTimeout(() => {
                menuContentWrapper.removeAttribute("data-programmatic-scroll");
                const clearDelay = scrollDistance > 2000 ? 1000 : 600;
                setTimeout(() => {
                  if (
                    menuContentWrapper.dataset.selectedCategory === categoryName
                  ) {
                    menuContentWrapper.removeAttribute(
                      "data-selected-category"
                    );
                  }
                }, clearDelay);
              }, estimatedScrollTime);
            }

            // Оновлюємо підсвітку в мобільному сайдбарі
            mobileCategoryLists.forEach((l) => {
              l.querySelectorAll("li").forEach((li) =>
                li.classList.remove("highlight")
              );
            });
            item.classList.add("highlight");
          }
          return;
        }

        // Знаходимо відповідну секцію
        const categoryId = `category-${categoryName
          .toLowerCase()
          .replace(/\s+/g, "-")}`;
        const categorySection = document.getElementById(categoryId);

        if (categorySection) {
          // Встановлюємо флаги для блокування scroll spy
          const menuContentWrapper = document.querySelector(
            ".menu-content-wrapper"
          );

          if (menuContentWrapper) {
            menuContentWrapper.dataset.selectedCategory = categoryName;
            menuContentWrapper.dataset.programmaticScroll = "true";
          }

          // Підсвічуємо вибраний пункт в основному сайдбарі (якщо він видимий)
          const allListItems = document.querySelectorAll(".category-list li");
          allListItems.forEach((li) => {
            if (li.textContent.trim() === categoryName) {
              allListItems.forEach((l) => l.classList.remove("highlight"));
              li.classList.add("highlight");
            }
          });

          // Визначаємо основну категорію і відкриваємо її
          const mainCategoryNavs = document.querySelectorAll(".category-nav");
          mainCategoryNavs.forEach((mainNav) => {
            const subcategories = mainNav.querySelectorAll(".category-list li");
            subcategories.forEach((li) => {
              if (li.textContent.trim() === categoryName) {
                mainCategoryNavs.forEach((n) => n.classList.remove("active"));
                mainNav.classList.add("active");
              }
            });
          });

          // Скролимо до секції
          if (menuContentWrapper) {
            const currentScrollTop = menuContentWrapper.scrollTop;
            const offsetTop = categorySection.offsetTop - 120;
            const scrollDistance = Math.abs(offsetTop - currentScrollTop);
            const estimatedScrollTime = Math.min(
              Math.max(scrollDistance * 1.2, 2000),
              6000
            );

            if (window.programmaticScrollTo) {
              window.programmaticScrollTo(offsetTop, { behavior: "smooth" });
              setTimeout(() => {
                if (
                  menuContentWrapper.dataset.selectedCategory === categoryName
                ) {
                  menuContentWrapper.removeAttribute(
                    "data-programmatic-scroll"
                  );
                  const clearDelay = scrollDistance > 2000 ? 1000 : 600;
                  setTimeout(() => {
                    if (
                      menuContentWrapper.dataset.selectedCategory ===
                      categoryName
                    ) {
                      menuContentWrapper.removeAttribute(
                        "data-selected-category"
                      );
                    }
                  }, clearDelay);
                }
              }, estimatedScrollTime + 400);
            } else {
              menuContentWrapper.scrollTo({
                top: offsetTop,
                behavior: "smooth",
              });
              setTimeout(() => {
                menuContentWrapper.removeAttribute("data-programmatic-scroll");
                const clearDelay = scrollDistance > 2000 ? 1000 : 600;
                setTimeout(() => {
                  if (
                    menuContentWrapper.dataset.selectedCategory === categoryName
                  ) {
                    menuContentWrapper.removeAttribute(
                      "data-selected-category"
                    );
                  }
                }, clearDelay);
              }, estimatedScrollTime);
            }
          }

          // Оновлюємо підсвітку в мобільному сайдбарі
          mobileCategoryLists.forEach((l) => {
            l.querySelectorAll("li").forEach((li) =>
              li.classList.remove("highlight")
            );
          });
          item.classList.add("highlight");
        }
      });
    });
  });

  // Пошук в мобільному сайдбарі
  const mobileSidebarSearchBtn = document.getElementById(
    "mobile-sidebar-search-btn"
  );

  if (mobileSidebarSearchInput) {
    const marketingDiv = document.getElementById("marketing-div");

    // Функція для виконання пошуку
    const performSearch = (query) => {
      // Показуємо/ховаємо marketing-div залежно від наявності пошукового запиту
      if (marketingDiv) {
        if (query.length > 0) {
          marketingDiv.style.display = "none";
        } else {
          marketingDiv.style.display = "";
        }
      }

      // Синхронізуємо з основним полем пошуку
      const mainSearchInput = document.getElementById("menu-search-input");
      if (mainSearchInput) {
        mainSearchInput.value = query;
        // Викликаємо обробник пошуку
        const searchBar = document.querySelector(".search-bar");
        if (query.length > 0) {
          searchBar?.classList.add("searching");
        } else {
          searchBar?.classList.remove("searching");
        }
        // Виконуємо пошук
        fetchAndRenderAllMenu(query);
      }
    };

    mobileSidebarSearchInput.addEventListener("input", (e) => {
      const query = e.target.value.trim();
      performSearch(query);
    });

    // Очищення пошуку при натисканні Escape та виконання пошуку при Enter
    mobileSidebarSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        mobileSidebarSearchInput.value = "";
        const mainSearchInput = document.getElementById("menu-search-input");
        if (mainSearchInput) {
          mainSearchInput.value = "";
          const searchBar = document.querySelector(".search-bar");
          searchBar?.classList.remove("searching");
          // Показуємо marketing-div при очищенні пошуку
          if (marketingDiv) {
            marketingDiv.style.display = "";
          }
          fetchAndRenderAllMenu("");
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        // Виконуємо пошук та закриваємо сайдбар
        if (mobileSidebarSearchBtn) {
          mobileSidebarSearchBtn.click();
        }
      }
    });
  }

  // Обробник кнопки відправки пошуку
  if (mobileSidebarSearchBtn && mobileSidebarSearchInput) {
    mobileSidebarSearchBtn.addEventListener("click", () => {
      const query = mobileSidebarSearchInput.value.trim();

      // Виконуємо пошук
      const marketingDiv = document.getElementById("marketing-div");
      if (marketingDiv) {
        if (query.length > 0) {
          marketingDiv.style.display = "none";
        } else {
          marketingDiv.style.display = "";
        }
      }

      // Синхронізуємо з основним полем пошуку
      const mainSearchInput = document.getElementById("menu-search-input");
      if (mainSearchInput) {
        mainSearchInput.value = query;
        const searchBar = document.querySelector(".search-bar");
        if (query.length > 0) {
          searchBar?.classList.add("searching");
        } else {
          searchBar?.classList.remove("searching");
        }
        fetchAndRenderAllMenu(query);
      }

      // Закриваємо сайдбар після пошуку
      closeMobileSidebar();
    });

    // Також виконуємо пошук при натисканні Enter в полі вводу
    mobileSidebarSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        mobileSidebarSearchBtn.click();
      }
    });
  }

  // Синхронізація стану категорій між основним і мобільним сайдбаром
  function syncMobileSidebarCategories() {
    const activeMainNav = document.querySelector(".category-nav.active");
    if (activeMainNav) {
      const mainNavId = activeMainNav.id;
      mobileCategoryNavs.forEach((nav) => {
        nav.classList.remove("active");
        if (nav.getAttribute("data-category-id") === mainNavId) {
          nav.classList.add("active");
        }
      });
    }

    // Синхронізація підсвітки підкатегорій
    const highlightedItem = document.querySelector(
      ".category-list li.highlight"
    );
    if (highlightedItem) {
      const categoryName = highlightedItem.textContent.trim();
      mobileCategoryLists.forEach((list) => {
        list.querySelectorAll("li").forEach((li) => {
          li.classList.remove("highlight");
          if (li.textContent.trim() === categoryName) {
            li.classList.add("highlight");
            // Розгортаємо категорію, якщо вона згорнута
            const parentNav = list.closest(".mobile-category-nav");
            if (parentNav) {
              parentNav.classList.add("active");
            }
          }
        });
      });
    }
  }

  // Спостерігаємо за змінами в основному сайдбарі
  const observer = new MutationObserver(() => {
    if (window.innerWidth <= 768) {
      syncMobileSidebarCategories();
    }
  });

  // Спостерігаємо за змінами класів в категоріях
  const categoryNavs = document.querySelectorAll(".category-nav");
  categoryNavs.forEach((nav) => {
    observer.observe(nav, {
      attributes: true,
      attributeFilter: ["class"],
    });
  });

  const categoryListItems = document.querySelectorAll(".category-list li");
  categoryListItems.forEach((item) => {
    observer.observe(item, {
      attributes: true,
      attributeFilter: ["class"],
    });
  });
});
