# 🍋 Limon Agency Landing Page

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)](https://vercel.com)

---

### 🌐 Language / Мова
[English](#english) | [Українська](#українська)

---

<a name="english"></a>
## 🇺🇸 English Version

### 📝 Description
A high-performance, modern landing page built for **Limon Advertising Agency**. The project pairs a polished, animated frontend with a lightweight Node.js backend that turns every contact-form submission into an instant Telegram notification.

### 🚀 Key Features
*   **🎭 Dual Theme System**: Light/Dark mode switcher with the user's preference persisted in `localStorage`.
*   **📱 Ultra-Responsive**: Pixel-perfect layout across mobile, tablet, and desktop.
*   **⚡ Lead Capture & Instant Alerts**: A contact modal collects the visitor's name, phone number, and preferred contact channel (call, Telegram, Viber, or WhatsApp), then forwards the lead to a Telegram chat in real time via the **Telegram Bot API**.
*   **💬 Floating Contact Widget**: A persistent floating button with quick links to Viber, Telegram, WhatsApp, and Instagram.
*   **✨ Professional UI**: Glassmorphism effects, scroll-triggered animations (`Intersection Observer`), and refined typography.
*   **🔍 SEO & Performance**: Semantic HTML5 structure and optimized SVG icons for fast load times and good visibility.

### 🛠 Tech Stack
*   **Frontend**: HTML5, CSS3 (custom properties, Grid, Flexbox), vanilla JavaScript.
*   **Backend**: Node.js — a zero-dependency `http` server (`server.js`) for local development, plus a Vercel serverless function (`api/telegram-lead.js`) that handles the same endpoint in production.
*   **Integration**: Telegram Bot API for lead notifications.

---

<a name="українська"></a>
## 🇺🇦 Українська версія

### 📝 Опис
Високопродуктивний, сучасний лендінг, розроблений для **Рекламного агентства «Лимон»**. Проєкт поєднує стильний анімований фронтенд із легким Node.js бекендом, який миттєво надсилає кожну заявку з контактної форми у Telegram.

### 🚀 Ключові особливості
*   **🎭 Перемикач тем**: Світла/Темна тема з автоматичним збереженням вибору користувача у `localStorage`.
*   **📱 Повна адаптивність**: Коректне відображення на телефонах, планшетах і десктопах.
*   **⚡ Заявки та миттєві сповіщення**: Контактна модалка збирає ім'я, телефон та зручний канал зв'язку (дзвінок, Telegram, Viber або WhatsApp) і миттєво надсилає заявку в Telegram-чат через **Telegram Bot API**.
*   **💬 Плаваюча кнопка зв'язку**: Незникаюча кнопка з швидкими посиланнями на Viber, Telegram, WhatsApp та Instagram.
*   **✨ Професійний інтерфейс**: Ефекти скломорфізму, анімації при скролі та акуратна типографіка.
*   **🔍 SEO та швидкість**: Семантична структура HTML5 та оптимізовані SVG-іконки для високої швидкості завантаження.

### 🛠 Стек технологій
*   **Фронтенд**: HTML5, CSS3 (кастомні властивості, Grid, Flexbox), vanilla JavaScript.
*   **Бекенд**: Node.js — власний `http`-сервер без зовнішніх залежностей (`server.js`) для локальної розробки та Vercel serverless-функція (`api/telegram-lead.js`), яка обробляє той самий ендпоінт у продакшені.
*   **Інтеграція**: Telegram Bot API для сповіщень про заявки.

---

## 📂 Project Structure / Структура проекту

```text
├── api/
│   └── telegram-lead.js   # Telegram lead-notification handler / Обробник заявок для Telegram
├── assets/                # Images & static assets / Зображення та ресурси
├── index.html             # Main landing page / Головна сторінка лендінгу
├── server.js              # Local Node.js dev server / Локальний Node.js сервер для розробки
└── package.json           # Project metadata & scripts / Метадані проєкту та скрипти
```

## 🚀 Getting Started / Швидкий старт

**English**
1. Clone the repository (no extra dependencies to install — Node.js 18+ already provides the built-in `fetch` API used by the project):
   ```bash
   git clone https://github.com/aferapokitaysky/Limon-advertising-agency.git
   cd Limon-advertising-agency
   ```
2. Create a `.env` file in the project root with your Telegram bot credentials (see **Configuration** below).
3. Start the local dev server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

**Українська**
1. Клонуйте репозиторій (додаткові залежності встановлювати не потрібно — Node.js 18+ вже має вбудований `fetch`, який використовує проєкт):
   ```bash
   git clone https://github.com/aferapokitaysky/Limon-advertising-agency.git
   cd Limon-advertising-agency
   ```
2. Створіть файл `.env` у корені проєкту з даними вашого Telegram-бота (див. розділ **Configuration** нижче).
3. Запустіть локальний сервер розробки:
   ```bash
   npm run dev
   ```
4. Відкрийте [http://localhost:3000](http://localhost:3000) у браузері.

## ⚙️ Configuration / Налаштування

To enable Telegram lead notifications (both locally and on Vercel), set the following environment variables:
Для роботи сповіщень про заявки у Telegram (локально та на Vercel) налаштуйте наступні змінні середовища:

```env
TELEGRAM_BOT_TOKEN=your_token_here
TELEGRAM_CHAT_ID=your_chat_id_here
```

Locally, `server.js` automatically loads these from a `.env` file in the project root. On Vercel, add them as project environment variables in the dashboard.
Локально `server.js` автоматично зчитує ці змінні з файлу `.env` у корені проєкту. На Vercel додайте їх як змінні середовища проєкту в панелі керування.

---
*Developed for Limon Advertising Agency.*
