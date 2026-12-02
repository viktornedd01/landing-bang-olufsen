# Bang & Olufsen

Адаптивний лендінг Bang & Olufsen на Pug, SCSS та Vite

Варіант 1.

- **Демо:** https://viktornedd01.github.io/landing-bang-olufsen/

- **Макет:** https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6817-211

## Реалізовано

- Верстка на Pug (макет, міксини, масиви даних, меню на `:target`).
- Модульні стилі на SCSS, адаптивна сітка.
- Адаптивні зображення (`AVIF`, `WebP`, `PNG`, `<picture>`).
- Збірка через Vite і деплой на GitHub Pages через GitHub Actions.

## Команди запуску

- npm install
- npm run dev
- npm run build
- npm run preview
- npm run lint
- npm run format
  -npm run images

## Pixel Perfect

### 320px

![320px](./public/screenshots/320w.png)

### 744px

![744px](./public/screenshots/744w.png)

### 1260px

![1260px](./public/screenshots/1260w.png)

## W3C CSS Validator

![W3C CSS Validator 1](./public/screenshots/W3C-valid-1.png)
![W3C CSS Validator 2](./public/screenshots/W3C-valid-2.png)

## PageSpeed Insights

### Mobile

![PageSpeed Mobile](./public/screenshots/pagespeed-mobile.png)

### Desktop

![PageSpeed Desktop](./public/screenshots/pagespeed-desktop.png)

## **Декомпозиція на BEM-блоки та архітектура стилів

Основні BEM-блоки сторінки:

- `header` та `logo` — шапка з логотипом, телефоном та кнопкою відкриття меню;
- `menu` — навігаційне меню на `:target` із посиланнями по секціях і контактами;
- `hero` — перший екран із фоновим адаптивним зображенням і заголовком `h1`;
- `recommended` та `product-card` — секція рекомендованих товарів і картки товарів;
- `categories` — категорії аудіотехніки з парами фотографій і кнопкою переходу;
- `about-us` — банер та інформаційний блок про бренд;
- `contact-us` — форма зворотного зв'язку та контактні дані;
- `footer` — підвал сторінки.

### Архітектура стилів

- `src/styles/abstracts/` — змінні, токени, міксини;
- `src/styles/base/` — базові стилі та скидання;
- `src/styles/layout/` — контейнери та сітка;
- `src/styles/modules/` — окремі файли під кожен блок;
- `src/styles/state/` та `src/styles/theme/` — стани та теми;
- `src/styles/main.scss` — головний файл імпортів.

## Сітка та її реалізація

Сітка реалізована на CSS Grid із mobile-first підходом:

- Мобільний (`320px`): 2 колонки;
- Планшет (`744px`): 6 колонок;
- Десктоп (`1260px`): 12 колонок.

## Автор: Недільський Віктор
