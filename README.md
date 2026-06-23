# React + SCSS Webpack Starter

Лёгкий стартовый шаблон на **webpack 5**, **React 19**, **SCSS** и **Tailwind CSS v4**.
React — основная часть шаблона: приложение монтируется в `#root` на `index.html`.

## Требования

- Node.js 18+ (проверено на Node 22)

## Установка

```bash
npm install
```

## Команды

```bash
npm start      # dev-сервер с HMR на http://localhost:9000 (откроется сам)
npm run build  # продакшен-сборка в папку public/
```

## Структура

```
src/
  index.html          # главная страница, React монтируется в #root
  about.html          # пример обычной (не-React) страницы
  favicon.ico
  i/                  # картинки
  fonts/              # шрифты
  js/app/             # React-приложение
    index.jsx         # точка входа: createRoot + Router
    App.jsx
    components/
    styles/           # JS-стили (emotion), цвета, медиа-запросы
  scss/               # SCSS: base + адаптивные layouts
    style.scss        # главный файл стилей
```

## Как это работает

- Точка входа — `src/js/app/index.jsx` (React) + `src/scss/style.scss`.
- `HtmlWebpackPlugin` сам подставляет собранные JS и CSS в каждую `*.html`
  из `src/` — руками подключать `<script>`/`<link>` не нужно.
- React монтируется только на страницах, где есть `<div id="root"></div>`.
  Чтобы добавить React на другую страницу — просто добавь туда этот `div`.
- Картинки/шрифты подключаются относительными путями: в dev их отдаёт
  dev-сервер из `src/`, в продакшене они копируются в `public/`.

## Tailwind CSS v4

Tailwind подключён рядом со SCSS — обе системы попадают в один `public/css/style.css`.

- Точка входа Tailwind — `src/css/tailwind.css`. Утилиты импортируются вне CSS-слоёв, чтобы побеждать legacy SCSS-ресет по специфичности.
- Конфиг — CSS-first, без `tailwind.config.js`. Настройка темы — через `@theme`
  прямо в `src/css/tailwind.css`, плагин PostCSS — в `postcss.config.js`.
- Класс ищутся по `@source "../**/*.{html,js,jsx}"`, так что utility-классы
  в `.jsx` и `.html` подхватываются автоматически (неиспользуемые отсекаются).

Просто пиши классы в разметке, например:

```jsx
<button className="rounded-lg bg-emerald-500 px-4 py-2 hover:bg-emerald-600">
  Кнопка
</button>
```

Рабочий пример уже есть в `src/js/app/App.jsx`.

## Новая страница

1. Создай `src/contact.html` (можно с `<div id="root"></div>` для React).
2. Перезапусти `npm start` — webpack подхватит новый `*.html` автоматически.
