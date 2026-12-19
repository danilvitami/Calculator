# NeoBank — Loan Page

Вёрстка страницы кредита по макету NeoBank (MVP3).

## Стек

- HTML, SCSS, React (TSX), TypeScript
- Сборка — Vite
- Маршрутизация — React Router
- Линтер и форматтер — ESLint + Prettier

Вся вёрстка на SCSS по БЭМ.
Шрифт — Ubuntu (Google Fonts), тексты, картинки и иконки — из PDF- и Figma-экспорта макета.

## Запуск

```bash
npm install
npm run dev
npm run build
npm run lint
npm run format:check
```

http://localhost:5173/loan

## Маршруты

- `/` — редирект на `/loan`
- `/loan` — страница кредита
- `*` — редирект на `/loan`

## Структура

```text
src/
├── assets/       картинки и SVG-иконки из макета
├── components/   Header, Hero, Tabs и контент вкладок, Steps, LoanForm, Footer
├── pages/        LoanPage
├── styles/       переменные SCSS и глобальные стили
├── main.tsx
└── router.tsx
```
