# NeoBank — Loan Page

Вёрстка страницы кредита по макету NeoBank (MVP3).

## Стек

- React 19, TypeScript, SCSS (БЭМ)
- Сборка — Vite
- Маршрутизация — React Router
- Линтер и форматтер — ESLint + Prettier

## Запуск

```bash
npm install
npm run dev
npm run build
npm run lint
npm run format:check
```

http://localhost:5173/loan

## Структура

```text
src/
├── app/
│   ├── layout/       общий layout: шапка, main с Outlet, подвал и индикатор переходов
│   ├── router/       маршруты, константы путей, ленивое подключение страницы
│   └── styles/       переменные SCSS и глобальные стили
├── pages/
│   └── LoanPage/     страница кредита и её секции
│       └── components/  Hero, Tabs, AboutCard, Rates, Cashback, Faq, Steps
├── widgets/
│   ├── Header/       шапка и мобильное меню
│   └── Footer/       подвал
├── features/
│   └── LoanForm/     форма заявки, валидация и состояния полей
└── shared/
    ├── assets/       иконки и изображения
    └── ui/           Button, Input, DatePicker, Label, Select, Tooltip, Accordion, Loader
```
