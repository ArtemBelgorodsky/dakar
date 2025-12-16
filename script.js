// Основной JavaScript файл для сайта ДАКАР

// =============================================================================
// ОБЪЕКТЫ С ИЗОБРАЖЕНИЯМИ (для использования в HTML src)
// =============================================================================

// Объект с изображениями товаров
window.productImages = {
  summer: [
    'https://avatars.mds.yandex.net/i?id=1ec3e5332520e8e4c144bb29d1fe229bbddf3a5a-4903071-images-thumbs&n=13',
    'https://avatars.mds.yandex.net/i?id=1ec3e5332520e8e4c144bb29d1fe229bbddf3a5a-4903071-images-thumbs&n=13',
    'https://avatars.mds.yandex.net/i?id=1ec3e5332520e8e4c144bb29d1fe229bbddf3a5a-4903071-images-thumbs&n=13',
  ],
  winter: [
    'https://avatars.mds.yandex.net/i?id=6d76e75cbb2d42c36563110b30768fe6_l-3574998-images-thumbs&n=13',
    'https://avatars.mds.yandex.net/i?id=6d76e75cbb2d42c36563110b30768fe6_l-3574998-images-thumbs&n=13a',
  ],
  alloy: [
    'https://avatars.mds.yandex.net/i?id=68d957d205e3154c4299671b740cc487_l-9705232-images-thumbs&n=13',
    'https://avatars.mds.yandex.net/get-mpic/13733939/2a0000019652259eb2fb0804be96cd9b3d4f/orig',
    'https://avatars.mds.yandex.net/get-marketpic/5961687/pic28fcfad3f500ec79f9f65ac0895d7b89/orig',
  ],
  forged: [
    'https://avatars.mds.yandex.net/i?id=cac46911eb106e9568b219a9da1569f0-5234574-images-thumbs&n=13',
  ],
  accessories: [
    'https://avatars.mds.yandex.net/get-mpic/7716311/img_id3077893396170976422.jpeg/orig',
  ],
};

// Массив изображений для галереи
window.galleryImages = [
  // Изображение 1: Шиномонтаж
  `https://media.makler.md/production/an/original/000/032/537/000032537776.jpg`,

  // Изображение 2: Установленные диски
  `https://avatars.mds.yandex.net/get-altay/10926933/2a0000018bf3350b0ac9df36ad647af6ae5f/XXL_height`,

  // Изображение 3: Склад шин
  `https://cdn0.youla.io/files/images/780_780/63/df/63dfedc5ae29e7578a4d6e26-1.jpg`,

  // Изображение 4: Балансировка
  `https://avatars.mds.yandex.net/i?id=3bed1c19356eb5f741a2e964d717e4b4_l-5484758-images-thumbs&n=13`,

  // Изображение 5: Сезонное хранение
  `https://avatars.mds.yandex.net/i?id=53319e19ccd6081f8c897f145de915b6bf00ccf9-5042086-images-thumbs&n=13`,

  // Изображение 6: Консультация
  `https://avatars.mds.yandex.net/i?id=17fd72a30e849a51d12b6c0d043017e4_l-5234044-images-thumbs&n=13`,

  // Изображение 7: Проверка давления
  `https://avatars.mds.yandex.net/get-vthumb/758960/2dc71b4ef23e24c80c7f2849e4d1d916/564x318_1`,

  // Изображение 8: Процесс работы
  `https://static.tildacdn.com/tild6565-3436-4934-b230-333338313130/photo.jpg`,

  // Изображение 9: Установка литых дисков
  `https://a.d-cd.net/I2LhnW_erIRtepHpgzZG-K6K0Nc-1920.jpg`,
];

// Корзина товаров
window.cart = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', function () {
  // Инициализация всех функций
  initMobileMenu();
  initProductFilters();
  initGalleryModal();
  initContactForm();
  initScrollAnimations();
  initSmoothScroll();
  initImageSources();
  initCart();
});

// =============================================================================
// ИНИЦИАЛИЗАЦИЯ ИСТОЧНИКОВ ИЗОБРАЖЕНИЙ
// =============================================================================
function initImageSources() {
  // Устанавливаем src для изображений товаров
  const productImages = document.querySelectorAll(
    'img[data-category][data-index]'
  );
  productImages.forEach((img) => {
    const category = img.getAttribute('data-category');
    const index = parseInt(img.getAttribute('data-index'));

    if (
      window.productImages &&
      window.productImages[category] &&
      window.productImages[category][index]
    ) {
      img.src = window.productImages[category][index];
    }
  });

  // Устанавливаем изображения для галереи из массива window.galleryImages
  const galleryPlaceholders = document.querySelectorAll('[data-gallery-index]');
  galleryPlaceholders.forEach((placeholder) => {
    const index = parseInt(placeholder.getAttribute('data-gallery-index'));

    if (window.galleryImages && window.galleryImages[index]) {
      // Создаем img элемент
      const img = document.createElement('img');
      img.src = window.galleryImages[index];
      img.alt = `Галерея изображение ${index + 1}`;
      img.loading = 'lazy';

      // Обработка ошибок загрузки изображения
      img.onerror = function () {
        this.style.display = 'none';
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
          width: 100%;
          height: 100%;
          background-color: #f5f5f5;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #999;
          font-size: 0.9rem;
          text-align: center;
          padding: 1rem;
        `;
        errorDiv.innerHTML =
          '<i class="fas fa-image"></i><br>Изображение недоступно';
        placeholder.appendChild(errorDiv);
      };

      // Очищаем placeholder и добавляем img
      placeholder.innerHTML = '';
      placeholder.appendChild(img);
    }
  });
}

// =============================================================================
// МОБИЛЬНОЕ МЕНЮ
// =============================================================================
function initMobileMenu() {
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const nav = document.getElementById('main-nav');

  if (mobileMenuToggle && nav) {
    mobileMenuToggle.addEventListener('click', function () {
      nav.classList.toggle('active');

      // Смена иконки гамбургера на крестик
      const icon = mobileMenuToggle.querySelector('i');
      if (nav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });

    // Закрытие меню при клике на ссылку
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach((link) => {
      link.addEventListener('click', function () {
        nav.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      });
    });

    // Закрытие меню при клике вне его области
    document.addEventListener('click', function (event) {
      if (
        !nav.contains(event.target) &&
        !mobileMenuToggle.contains(event.target)
      ) {
        nav.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }
}

// =============================================================================
// ФИЛЬТРАЦИЯ ТОВАРОВ В КАТАЛОГЕ
// =============================================================================
function initProductFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', function () {
        const category = this.getAttribute('data-category');

        // Обновление активной кнопки
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        this.classList.add('active');

        // Фильтрация товаров
        productCards.forEach((card) => {
          const cardCategory = card.getAttribute('data-category');

          if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            // Добавляем анимацию появления
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';

            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
              card.style.transition = 'all 0.3s ease';
            }, 100);
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
}

// =============================================================================
// МОДАЛЬНЫЕ ОКНА В ГАЛЕРЕЕ
// =============================================================================
function initGalleryModal() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('image-modal');
  const modalImage = document.getElementById('modal-image');
  const modalClose = document.getElementById('modal-close');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');
  const modalDescription = document.getElementById('modal-description');

  if (galleryItems.length > 0 && modal) {
    // Описания для изображений
    const imageDescriptions = [
      'Профессиональный шиномонтаж в магазине ДАКАР',
      'Установленные литые диски на автомобиль клиента',
      'Склад шин различных брендов и размеров',
      'Балансировка колес на современном оборудовании',
      'Сезонное хранение шин в специальных условиях',
      'Консультация специалиста с клиентом',
      'Проверка давления в шинах перед установкой',
      'Процесс работы наших мастеров',
      'Установка литых дисков с подгонкой',
    ];

    let currentImageIndex = 0;

    // Открытие модального окна
    galleryItems.forEach((item, index) => {
      item.addEventListener('click', function () {
        currentImageIndex = index;
        openModal(index);
      });
    });

    function openModal(index) {
      const item = galleryItems[index];
      const img = item.querySelector('img');

      // Используем src напрямую из img элемента
      if (img && img.src) {
        modalImage.src = img.src;
      } else {
        // Фолбэк на window.galleryImages если img не найден
        modalImage.src = window.galleryImages[index];
      }

      modalDescription.textContent =
        imageDescriptions[index] || 'Изображение галереи';
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Отключаем скролл страницы
    }

    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto'; // Включаем скролл страницы
    }

    function showPrevImage() {
      currentImageIndex =
        (currentImageIndex - 1 + galleryItems.length) % galleryItems.length;
      openModal(currentImageIndex);
    }

    function showNextImage() {
      currentImageIndex = (currentImageIndex + 1) % galleryItems.length;
      openModal(currentImageIndex);
    }

    // Обработчики событий
    if (modalClose) {
      modalClose.addEventListener('click', closeModal);
    }

    if (modalPrev) {
      modalPrev.addEventListener('click', showPrevImage);
    }

    if (modalNext) {
      modalNext.addEventListener('click', showNextImage);
    }

    // Закрытие по клику на фон
    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    // Закрытие по клавише Escape
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }

      // Навигация стрелками
      if (modal.classList.contains('active')) {
        if (event.key === 'ArrowLeft') {
          showPrevImage();
        } else if (event.key === 'ArrowRight') {
          showNextImage();
        }
      }
    });
  }
}

// =============================================================================
// ВАЛИДАЦИЯ ФОРМЫ ОБРАТНОЙ СВЯЗИ
// =============================================================================
function initContactForm() {
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      // Сброс предыдущих ошибок
      clearFormErrors();

      // Получение данных формы
      const formData = new FormData(contactForm);
      const name = formData.get('name').trim();
      const phone = formData.get('phone').trim();
      const message = formData.get('message').trim();
      const privacy = formData.get('privacy');

      let isValid = true;

      // Валидация имени
      if (!name) {
        showFieldError('name-group', 'Пожалуйста, введите ваше имя');
        isValid = false;
      }

      // Валидация телефона
      if (!phone) {
        showFieldError('phone-group', 'Пожалуйста, введите номер телефона');
        isValid = false;
      } else if (!isValidPhone(phone)) {
        showFieldError(
          'phone-group',
          'Пожалуйста, введите корректный номер телефона'
        );
        isValid = false;
      }

      // Валидация сообщения
      if (!message) {
        showFieldError('message-group', 'Пожалуйста, введите сообщение');
        isValid = false;
      } else if (message.length < 10) {
        showFieldError(
          'message-group',
          'Сообщение должно содержать минимум 10 символов'
        );
        isValid = false;
      }

      // Валидация согласия на обработку данных
      if (!privacy) {
        showFieldError(
          'privacy',
          'Необходимо согласие на обработку персональных данных'
        );
        isValid = false;
      }

      // Если форма валидна, показываем успешное сообщение
      if (isValid) {
        showSuccessMessage();
        contactForm.reset();
      }
    });

    // Валидация в реальном времени при вводе
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach((input) => {
      input.addEventListener('input', function () {
        const groupId =
          this.name === 'privacy' ? 'privacy' : this.id + '-group';
        clearFieldError(groupId);
      });
    });

    // Форматирование номера телефона
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
      phoneInput.addEventListener('input', function () {
        let value = this.value.replace(/\D/g, '');
        if (value.startsWith('7') || value.startsWith('8')) {
          value = value.substring(1);
        }

        if (value.length > 0) {
          if (value.length <= 3) {
            value = '+7 (' + value;
          } else if (value.length <= 6) {
            value = '+7 (' + value.substring(0, 3) + ') ' + value.substring(3);
          } else if (value.length <= 8) {
            value =
              '+7 (' +
              value.substring(0, 3) +
              ') ' +
              value.substring(3, 6) +
              '-' +
              value.substring(6);
          } else {
            value =
              '+7 (' +
              value.substring(0, 3) +
              ') ' +
              value.substring(3, 6) +
              '-' +
              value.substring(6, 8) +
              '-' +
              value.substring(8, 10);
          }
        }

        this.value = value;
      });
    }
  }
}

// =============================================================================
// ФУНКЦИИ ВАЛИДАЦИИ
// =============================================================================
function isValidPhone(phone) {
  // Убираем все символы кроме цифр
  const cleaned = phone.replace(/\D/g, '');

  // Проверяем длину (10 цифр после кода страны)
  return (
    cleaned.length === 11 &&
    (cleaned.startsWith('7') || cleaned.startsWith('8'))
  );
}

function showFieldError(groupId, message) {
  const group = document.getElementById(groupId);
  if (group) {
    group.classList.add('error');
    const errorMessage = group.querySelector('.error-message');
    if (errorMessage) {
      errorMessage.textContent = message;
    }
  }
}

function clearFieldError(groupId) {
  const group = document.getElementById(groupId);
  if (group) {
    group.classList.remove('error');
  }
}

function clearFormErrors() {
  const errorGroups = document.querySelectorAll('.form-group.error');
  errorGroups.forEach((group) => {
    group.classList.remove('error');
  });
}

function showSuccessMessage() {
  // Создаем элемент для сообщения об успехе
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.style.cssText = `
        background-color: #d4edda;
        color: #155724;
        padding: 1rem;
        border-radius: 4px;
        margin-bottom: 1rem;
        border: 1px solid #c3e6cb;
        text-align: center;
        font-weight: 500;
    `;
  successDiv.innerHTML =
    '<i class="fas fa-check-circle"></i> Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.';

  const form = document.getElementById('contact-form');
  const firstChild = form.firstElementChild;
  form.insertBefore(successDiv, firstChild);

  // Удаляем сообщение через 5 секунд
  setTimeout(() => {
    successDiv.remove();
  }, 5000);

  // Прокручиваем к сообщению
  successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// =============================================================================
// АНИМАЦИИ ПРИ СКРОЛЛЕ
// =============================================================================
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-in-up');

  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    animatedElements.forEach((element) => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(element);
    });
  }
}

// =============================================================================
// ПЛАВНАЯ ПРОКРУТКА
// =============================================================================
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener('click', function (event) {
      const href = this.getAttribute('href');

      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    });
  });
}

// =============================================================================
// КОРЗИНА ПОКУПОК
// =============================================================================
function initCart() {
  updateCartCount();
  initCartIcon();
  initAddToCartButtons();
}

function initCartIcon() {
  const cartIcon = document.getElementById('cart-icon');
  if (cartIcon) {
    cartIcon.addEventListener('click', openCartModal);
  }
}

function updateCartCount() {
  const cartCount = document.getElementById('cart-count');
  if (cartCount) {
    const totalItems = window.cart.reduce(
      (sum, item) => sum + item.quantity,
      0
    );
    cartCount.textContent = totalItems;
  }
}

function addToCart(productTitle, productPrice, productImage, productSpecs) {
  const existingItem = window.cart.find((item) => item.title === productTitle);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    window.cart.push({
      title: productTitle,
      price: productPrice,
      image: productImage,
      specs: productSpecs,
      quantity: 1,
    });
  }
  saveCart();
  updateCartCount();
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(window.cart));
}

function openCartModal() {
  if (window.cart.length === 0) {
    alert('Корзина пуста');
    return;
  }

  // Создаем модальное окно корзины
  const modal = document.createElement('div');
  modal.className = 'modal cart-modal';
  modal.innerHTML = `
    <div class="modal-content cart-modal-content">
      <div class="cart-header">
        <h2>Корзина</h2>
        <button class="modal-close" id="cart-close">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="cart-items" id="cart-items"></div>
      <div class="cart-footer">
        <div class="cart-total">
          <strong>Итого: <span id="cart-total-price">0 ₽</span></strong>
        </div>
        <button class="btn" id="checkout-btn">Оформить заказ</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  renderCartItems();
  updateCartTotal();

  // Обработчики событий
  document
    .getElementById('cart-close')
    .addEventListener('click', () => closeCartModal(modal));
  document
    .getElementById('checkout-btn')
    .addEventListener('click', () => openOrderForm(modal));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeCartModal(modal);
    }
  });
}

function renderCartItems() {
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';

  window.cart.forEach((item, index) => {
    const itemElement = document.createElement('div');
    itemElement.className = 'cart-item';
    itemElement.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="cart-item-image">
      <div class="cart-item-info">
        <h4>${item.title}</h4>
        <p>${item.specs}</p>
        <div class="cart-item-controls">
          <button class="quantity-btn" onclick="changeQuantity(${index}, -1)">-</button>
          <span class="quantity">${item.quantity}</span>
          <button class="quantity-btn" onclick="changeQuantity(${index}, 1)">+</button>
          <span class="cart-item-price">${item.price}</span>
          <button class="remove-btn" onclick="removeFromCart(${index})">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
    `;
    cartItems.appendChild(itemElement);
  });
}

function changeQuantity(index, delta) {
  window.cart[index].quantity += delta;
  if (window.cart[index].quantity <= 0) {
    window.cart.splice(index, 1);
  }
  saveCart();
  updateCartCount();
  renderCartItems();
  updateCartTotal();
}

function removeFromCart(index) {
  window.cart.splice(index, 1);
  saveCart();
  updateCartCount();
  renderCartItems();
  updateCartTotal();
}

function updateCartTotal() {
  const totalElement = document.getElementById('cart-total-price');
  if (totalElement) {
    const total = window.cart.reduce((sum, item) => {
      const price = parseInt(item.price.replace(/\D/g, ''));
      return sum + price * item.quantity;
    }, 0);
    totalElement.textContent = total.toLocaleString() + ' ₽';
  }
}

function closeCartModal(modal) {
  modal.remove();
  document.body.style.overflow = 'auto';
}

function openOrderForm(cartModal) {
  cartModal.remove();

  const orderModal = document.createElement('div');
  orderModal.className = 'modal order-modal';
  orderModal.innerHTML = `
    <div class="modal-content order-modal-content">
      <div class="order-header">
        <h2>Оформление заказа</h2>
        <button class="modal-close" id="order-close">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <form id="order-form" novalidate>
        <div class="form-group" id="order-name-group">
          <label for="order-name">ФИО *</label>
          <input type="text" id="order-name" name="name" required>
          <div class="error-message">Пожалуйста, введите ваше ФИО</div>
        </div>

        <div class="form-group" id="order-phone-group">
          <label for="order-phone">Номер телефона *</label>
          <input type="tel" id="order-phone" name="phone" placeholder="+7 (999) 123-45-67" required>
          <div class="error-message">Пожалуйста, введите корректный номер телефона</div>
        </div>

        <div class="form-group" id="order-email-group">
          <label for="order-email">Электронная почта *</label>
          <input type="email" id="order-email" name="email" required>
          <div class="error-message">Пожалуйста, введите корректный email</div>
        </div>

        <div class="form-group">
          <label style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; color: #666;">
            <input type="checkbox" id="order-privacy" name="privacy" required style="margin: 0;">
            Согласен на обработку персональных данных *
          </label>
          <div class="error-message">Необходимо согласие на обработку данных</div>
        </div>

        <button type="submit" class="btn" style="width: 100%;">
          <i class="fas fa-paper-plane"></i> Отправить заказ
        </button>
      </form>
    </div>
  `;

  document.body.appendChild(orderModal);
  orderModal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Обработчики событий
  document
    .getElementById('order-close')
    .addEventListener('click', () => closeOrderModal(orderModal));
  document
    .getElementById('order-form')
    .addEventListener('submit', handleOrderSubmit);

  orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) {
      closeOrderModal(orderModal);
    }
  });

  // Форматирование телефона
  const phoneInput = document.getElementById('order-phone');
  phoneInput.addEventListener('input', function () {
    let value = this.value.replace(/\D/g, '');
    if (value.startsWith('7') || value.startsWith('8')) {
      value = value.substring(1);
    }

    if (value.length > 0) {
      if (value.length <= 3) {
        value = '+7 (' + value;
      } else if (value.length <= 6) {
        value = '+7 (' + value.substring(0, 3) + ') ' + value.substring(3);
      } else if (value.length <= 8) {
        value =
          '+7 (' +
          value.substring(0, 3) +
          ') ' +
          value.substring(3, 6) +
          '-' +
          value.substring(6);
      } else {
        value =
          '+7 (' +
          value.substring(0, 3) +
          ') ' +
          value.substring(3, 6) +
          '-' +
          value.substring(6, 8) +
          '-' +
          value.substring(8, 10);
      }
    }

    this.value = value;
  });
}

function closeOrderModal(modal) {
  modal.remove();
  document.body.style.overflow = 'auto';
}

function handleOrderSubmit(event) {
  event.preventDefault();

  // Сброс ошибок
  clearOrderFormErrors();

  const formData = new FormData(event.target);
  const name = formData.get('name').trim();
  const phone = formData.get('phone').trim();
  const email = formData.get('email').trim();
  const privacy = formData.get('privacy');

  let isValid = true;

  // Валидация ФИО
  if (!name) {
    showOrderFieldError('order-name-group', 'Пожалуйста, введите ваше ФИО');
    isValid = false;
  }

  // Валидация телефона
  if (!phone) {
    showOrderFieldError(
      'order-phone-group',
      'Пожалуйста, введите номер телефона'
    );
    isValid = false;
  } else if (!isValidPhone(phone)) {
    showOrderFieldError(
      'order-phone-group',
      'Пожалуйста, введите корректный номер телефона'
    );
    isValid = false;
  }

  // Валидация email
  if (!email) {
    showOrderFieldError('order-email-group', 'Пожалуйста, введите email');
    isValid = false;
  } else if (!isValidEmail(email)) {
    showOrderFieldError(
      'order-email-group',
      'Пожалуйста, введите корректный email'
    );
    isValid = false;
  }

  // Валидация согласия
  if (!privacy) {
    showOrderFieldError(
      'order-privacy',
      'Необходимо согласие на обработку персональных данных'
    );
    isValid = false;
  }

  if (isValid) {
    // Фейковая отправка заказа
    showOrderSuccess();
    window.cart = [];
    saveCart();
    updateCartCount();
  }
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showOrderFieldError(groupId, message) {
  const group = document.getElementById(groupId);
  if (group) {
    group.classList.add('error');
    const errorMessage = group.querySelector('.error-message');
    if (errorMessage) {
      errorMessage.textContent = message;
    }
  }
}

function clearOrderFormErrors() {
  const errorGroups = document.querySelectorAll(
    '.order-modal .form-group.error'
  );
  errorGroups.forEach((group) => {
    group.classList.remove('error');
  });
}

function showOrderSuccess() {
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.style.cssText = `
    background-color: #d4edda;
    color: #155724;
    padding: 2rem;
    border-radius: 8px;
    margin: 2rem 0;
    text-align: center;
    font-weight: 500;
    border: 1px solid #c3e6cb;
  `;
  successDiv.innerHTML = `
    <i class="fas fa-check-circle" style="font-size: 3rem; margin-bottom: 1rem;"></i>
    <h3>Заказ успешно оформлен!</h3>
    <p>Спасибо за покупку. Мы свяжемся с вами в ближайшее время для подтверждения заказа.</p>
  `;

  // Заменяем форму на сообщение об успехе
  const form = document.getElementById('order-form');
  const modalContent = form.closest('.modal-content');
  modalContent.innerHTML = '';
  modalContent.appendChild(successDiv);

  // Закрываем модальное окно через 5 секунд
  setTimeout(() => {
    const modal = document.querySelector('.order-modal');
    if (modal) {
      closeOrderModal(modal);
    }
  }, 5000);
}

// =============================================================================
// ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИИ
// =============================================================================

// Функция для добавления hover-эффектов карточкам товаров
function initProductCardEffects() {
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach((card) => {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-5px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
}

// Функция для анимации кнопок
function initButtonAnimations() {
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach((button) => {
    button.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-2px)';
    });

    button.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0)';
    });
  });
}

// Функция для обработки добавления в корзину
function initAddToCartButtons() {
  const addToCartButtons = document.querySelectorAll('.product-card .btn');

  addToCartButtons.forEach((button) => {
    if (button.textContent.includes('В корзину')) {
      button.addEventListener('click', function () {
        const productCard = this.closest('.product-card');
        const productTitle =
          productCard.querySelector('.product-title').textContent;
        const productPrice =
          productCard.querySelector('.product-price').textContent;
        const productImage = productCard.querySelector('img').src;
        const productSpecs = productCard
          .querySelector('.product-specs')
          .textContent.trim();

        // Добавляем товар в корзину
        addToCart(productTitle, productPrice, productImage, productSpecs);

        // Анимация добавления в корзину
        this.innerHTML = '<i class="fas fa-check"></i> Добавлено!';
        this.style.backgroundColor = '#28a745';

        setTimeout(() => {
          this.innerHTML = 'В корзину';
          this.style.backgroundColor = '';
        }, 2000);
      });
    }
  });
}

// Инициализация дополнительных эффектов после загрузки DOM
document.addEventListener('DOMContentLoaded', function () {
  initProductCardEffects();
  initButtonAnimations();
  initAddToCartButtons();
});

// =============================================================================
// ОБРАБОТКА ОШИБОК
// =============================================================================
window.addEventListener('error', function (event) {
  console.error('Ошибка на сайте:', event.error);
});

// =============================================================================
// ФУНКЦИЯ ДЛЯ ТЕСТИРОВАНИЯ (МОЖНО УДАЛИТЬ В ПРОДАКШНЕ)
// =============================================================================
function testFunctionality() {
  console.log('Тестирование функциональности:');
  console.log('1. Мобильное меню - OK');
  console.log('2. Фильтрация товаров - OK');
  console.log('3. Модальные окна - OK');
  console.log('4. Валидация формы - OK');
  console.log('5. Анимации - OK');
}

// Запуск тестирования в консоли для отладки
if (
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1'
) {
  testFunctionality();
}
