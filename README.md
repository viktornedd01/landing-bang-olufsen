# Keepsake Landing Page

Адаптивний лендінг портфоліо-агенції Keepsake на Vite, Vituum, Pug та SCSS.

## Демо

- GitHub Pages: https://viktornedd01.github.io/landing-keepsake-vite/
- Репозиторій: https://github.com/viktornedd01/landing-keepsake-vite

## Середовище та команди

- Node.js 20+, npm 10+
- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run format`
- `npm run lint`
- `npm run images`

## Структура проєкту

```text
landing-keepsake-vite/
|-- .github/
|   `-- workflows/
|       `-- deploy.yml
|-- .husky/
|-- src/
|   |-- assets/
|   |-- data/
|   |-- layouts/
|   |-- mixins/
|   |-- pages/
|   |-- partials/
|   `-- styles/
|       |-- base/
|       |-- components/
|       |-- layout/
|       |-- utils/
|       `-- main.scss
|-- .browserslistrc
|-- .prettierrc
|-- .stylelintrc.json
|-- postcss.config.js
|-- vite.config.js
`-- package.json
```

### Архітектура Pug

- `extends`, `block`, `append` / `prepend`, `include`
- Дані у масивах об'єктів: `each`, умови, `case`
- Міксин `<picture>`, AVIF, WebP, JPG fallback, `srcset`, `sizes`, `width`, `height`, `loading="lazy"`

### Архітектура SCSS

- `@use`, `@forward` (без `@import`), `sass:color`, змінні, мапи, функція, міксин медіазапитів (mobile-first)
- БЕМ (`&__element`, `&--modifier`), вкладеність `<= 3`, без ID-селекторів і `!important`

## Інструменти

- Vite - збірка, dev-сервер, мініфікація
- Vituum, `@vituum/vite-plugin-pug` - Pug та стилі у Vite
- SCSS - препроцесор
- PostCSS, Autoprefixer - вендорні префікси за `.browserslistrc`
- `sharp` - оптимізація зображень (AVIF, WebP, JPG)
- Prettier, `@prettier/plugin-pug` - форматування
- Stylelint, `stylelint-config-standard-scss` - лінтинг SCSS
- Husky, `lint-staged` - `pre-commit`
- GitHub Actions - автозбірка та деплой на GitHub Pages

## Browserslist

```text
> 0.5%
last 2 versions
Firefox ESR
not dead
not IE 11
```

## До і після оптимізації

- CSS: ~32 KB (SCSS) -> 18.83 KB (4.42 KB gzip)
- Картка зображення: ~180-250 KB (JPG) -> ~4.1-8.7 KB (AVIF/WebP 400w/800w)
- Усі зображення: ~2.4 MB -> ~175 KB

**Автор:** Недільський Віктор
