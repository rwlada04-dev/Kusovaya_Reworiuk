const mobile = window.matchMedia('(max-width: 767px)');
const header = document.querySelector('.header');
const catalogBtn = document.querySelector('[data-catalog-toggle]');
const catalogMenu = document.querySelector('[data-menu]');
const burger = document.querySelector('[data-burger]');
const mobileMenu = document.querySelector('[data-mobile-menu]');

const catalog = {
  'Шведские стенки': [['Для детей', 'Деревянные', 'Металлические', 'С турником'], ['Для взрослых', 'Силовые', 'С брусьями', 'С лавкой'], ['Аксессуары', 'Канаты и кольца', 'Маты', 'Крепления']],
  'Турники': [['Настенные', 'Классические', 'С брусьями'], ['Потолочные', 'Раздвижные', 'Складные'], ['Брусья', 'Параллельные', 'Навесные']],
  'Уличные комплексы': [['Детские комплексы', 'С горкой', 'С качелями', 'С песочницей'], ['Воркаут', 'Турники', 'Брусья', 'Рукоходы'], ['Качели', 'Подвесные', 'Гнездо']],
  'Тяжелая атлетика': [['Силовые скамьи и стойки', 'Скамьи для пресса', 'Скамьи универсальные', 'Скамья Скотта', 'Скамьи с опциями', 'Скамьи со стойками', 'Гиперэкстензия'], ['Мультистанции', 'Для дома', 'Профессиональные'], ['Тренажеры для ног', 'Жим ногами', 'Гакк-машины'], ['Силовые рамы', 'С упорами', 'С турником'], ['Турники и брусья', 'Настенные', 'Напольные']],
  'Стойки под штангу': [['Стойки', 'Складные', 'Регулируемые'], ['Штанги и грифы', 'Грифы', 'Блины'], ['Аксессуары', 'Замки', 'Страховки']],
  'Единоборства': [['Груши и мешки', 'Подвесные', 'Напольные'], ['Перчатки', 'Боксёрские', 'Для MMA'], ['Защита', 'Шлемы', 'Накладки']],
  'Фитнес': [['Коврики и маты', 'Йога', 'Гимнастические'], ['Гантели и гири', 'Гантели', 'Гири'], ['Эспандеры', 'Ленты', 'Жгуты']],
  'Тубинги': [['Тюбинги', 'Детские', 'Взрослые'], ['Ватрушки', 'С ручками', 'Двухместные']],
  'Батуты': [['Батуты', 'Каркасные', 'С сеткой'], ['Аксессуары', 'Лестницы', 'Защитные маты']],
  'Бассейны': [['Сухие бассейны', 'С шариками', 'Складные'], ['Шарики', 'Наборы', 'Отдельные цвета']],
  'Рюкзаки и сумки': [['Рюкзаки', 'Школьные', 'Спортивные'], ['Сумки', 'Дорожные', 'Для тренировок']],
  'Новогодние ёлки': [['Искусственные', 'Литые', 'Пушистые'], ['Украшения', 'Шары', 'Гирлянды']],
  'Детские игрушки': [['Игровые домики', 'Пластиковые', 'Тканевые'], ['Конструкторы', 'Деревянные', 'Магнитные']],
  'Самокаты': [['Детские', 'Трёхколёсные', 'Двухколёсные'], ['Трюковые', 'Для парка', 'Для города']],
  'Велосипеды': [['Детские', 'С родительской ручкой', 'Беговелы'], ['Подростковые', 'Горные', 'Городские']],
};

const catItems = [...catalogMenu.querySelectorAll('.menu__col--main .menu__item')];
const subsBox = catalogMenu.querySelector('[data-menu-subs]');
const linksBox = catalogMenu.querySelector('[data-menu-links]');
let currentCat = '';

const markActive = (items, active) => items.forEach((i) => i.classList.toggle('menu__item--active', i === active));
const showLinks = (sub) => {
  const group = catalog[currentCat].find((g) => g[0] === sub);
  linksBox.innerHTML = `<h3 class="menu__title">${sub}</h3>` + group.slice(1).map((t) => `<a class="menu__link" href="404.html">${t}</a>`).join('');
};
const showSubs = (cat) => {
  currentCat = cat;
  subsBox.innerHTML = catalog[cat].map((g) => `<li><a class="menu__item" href="404.html">${g[0]}</a></li>`).join('');
  const first = subsBox.querySelector('.menu__item');
  first.classList.add('menu__item--active');
  showLinks(first.textContent);
};
const activateCat = (item) => { markActive(catItems, item); showSubs(item.textContent.trim()); };
const activateSub = (item) => { markActive([...subsBox.querySelectorAll('.menu__item')], item); showLinks(item.textContent.trim()); };

// Уровни меню на мобильном
const setLevel = (n) => {
  catalogMenu.classList.remove('menu--level-2', 'menu--level-3');
  if (n > 1) catalogMenu.classList.add(`menu--level-${n}`);
  catalogMenu.dataset.level = n;
};
const toggleCatalog = (open) => {
  catalogMenu.toggleAttribute('hidden', !open);
  catalogBtn.setAttribute('aria-expanded', String(open));
  setLevel(1);
  if (open) activateCat(catItems[0]);
};



const toggleMobileMenu = (open) => {
  mobileMenu.toggleAttribute('hidden', !open);
  burger.setAttribute('aria-expanded', String(open));
  header.classList.toggle('header--menu-open', open);
};

activateCat(catItems[0]);
catalogBtn.addEventListener('click', () => toggleCatalog(catalogMenu.hasAttribute('hidden')));

// Десктоп: меняем содержимое при наведении
catalogMenu.addEventListener('mouseover', (e) => {
  if (mobile.matches) return;
  const item = e.target.closest('.menu__item');
  if (!item || item.classList.contains('menu__item--active')) return;
  item.closest('.menu__col--main') ? activateCat(item) : activateSub(item);
});

// Клик: на мобильном идём на следующий уровень, на десктопе просто не прыгаем наверх
catalogMenu.addEventListener('click', (e) => {
  if (e.target.closest('[data-catalog-back]')) return setLevel(Math.max(1, Number(catalogMenu.dataset.level || 1) - 1));
  const item = e.target.closest('.menu__item');
  if (!item) return;
  e.preventDefault();
  if (!mobile.matches) return;
  if (item.closest('.menu__col--main')) { activateCat(item); setLevel(2); } else { activateSub(item); setLevel(3); }
});

burger.addEventListener('click', () => {
  toggleCatalog(false);
  toggleMobileMenu(mobileMenu.hasAttribute('hidden'));
});
mobileMenu.querySelector('[data-mobile-catalog]').addEventListener('click', (e) => {
  e.preventDefault();
  toggleMobileMenu(false);
  toggleCatalog(true);
});

// Якорные ссылки в мобильном меню закрывают его
mobileMenu.querySelectorAll('a[href^="#"], a[href*=".html#"]').forEach((a) => {
  a.addEventListener('click', () => toggleMobileMenu(false));
});

// Слайдеры товаров: стрелки листают на одну карточку
document.querySelectorAll('[data-slider]').forEach((slider) => {
  const viewport = slider.querySelector('[data-slider-viewport]');
  const step = 300;
  slider.querySelector('[data-slider-prev]').addEventListener('click', () => viewport.scrollBy({ left: -step, behavior: 'smooth' }));
  slider.querySelector('[data-slider-next]').addEventListener('click', () => viewport.scrollBy({ left: step, behavior: 'smooth' }));
});


// Галерея: клик по миниатюре или стрелкам меняет большое фото
document.querySelectorAll('[data-gallery]').forEach((gallery) => {
  const main = gallery.querySelector('.gallery__main');
  const thumbs = [...gallery.querySelectorAll('.gallery__thumb')];
  const sources = [main.getAttribute('src'), ...thumbs.map((t) => t.getAttribute('src'))];
  let index = 0;
  const show = (i) => {
    index = (i + sources.length) % sources.length;
    main.src = sources[index];
  };
  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => show(i + 1)));
  gallery.querySelector('.gallery__arrow--prev').addEventListener('click', () => show(index - 1));
  gallery.querySelector('.gallery__arrow--next').addEventListener('click', () => show(index + 1));
});
