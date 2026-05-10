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
A high-performance, modern landing page developed for **Limon Advertising Agency**. This project showcases a professional-grade web implementation with advanced frontend features and seamless backend integration.

### 🚀 Key Features
*   **🎭 Dual Theme System**: Intelligent Light/Dark mode switcher with persistent storage (`localStorage`).
*   **📱 Ultra-Responsive**: Pixel-perfect layout for mobile, tablet, and desktop.
*   **⚡ Real-time Notifications**: Integrated with **Telegram Bot API** for instant lead alerts.
*   **✨ Professional UI**: Features glassmorphism, scroll-triggered animations (`Intersection Observer`), and optimized typography.
*   **🔍 SEO & Performance**: Semantic HTML5 structure and optimized SVG icons for maximum speed and visibility.

### 🛠 Tech Stack
*   **Frontend**: HTML5, CSS3 (Custom Variables, Grid, Flexbox), Vanilla JavaScript.
*   **Backend**: Node.js (Serverless Functions).
*   **Integration**: Telegram Bot API.

---

<a name="українська"></a>
## 🇺🇦 Українська версія

### 📝 Опис
Високотехнологічний лендінг, розроблений для **Рекламного агентства «Лимон»**. Проект демонструє професійну веб-реалізацію з просунутими функціями фронтенду та інтеграцією з бекендом.

### 🚀 Ключові особливості
*   **🎭 Двохрівнева система тем**: Розумний перемикач Світлої/Темної теми зі збереженням вибору користувача.
*   **📱 Повна адаптивність**: Ідеальне відображення на телефонах, планшетах та десктопах.
*   **⚡ Миттєві сповіщення**: Інтеграція з **Telegram Bot API** для миттєвого отримання заявок у месенджер.
*   **✨ Професійний інтерфейс**: Ефекти скломорфізму, анімації при скролі та преміальна типографіка.
*   **🔍 SEO та Швидкість**: Семантична структура HTML5 та оптимізовані SVG-іконки для максимальної продуктивності.

### 🛠 Стек технологій
*   **Фронтенд**: HTML5, CSS3 (Змінні, Grid, Flexbox), Vanilla JavaScript.
*   **Бекенд**: Node.js (Serverless Functions).
*   **Інтеграція**: Telegram Bot API.

---

## 📂 Project Structure / Структура проекту

```text
├── api/                # Serverless backend functions / Бекенд функції
│   └── telegram-lead.js # Telegram integration logic / Логіка Telegram
├── assets/             # Images & static assets / Зображення та ресурси
├── index.html          # Main application / Головний файл
└── zvit_praktika.md    # Internship report / Звіт про практику
```

## ⚙️ Configuration / Налаштування

To enable Telegram notifications, set the following environment variables:
Для роботи сповіщень налаштуйте наступні змінні:

```env
TELEGRAM_BOT_TOKEN=your_token_here
TELEGRAM_CHAT_ID=your_chat_id_here
```

---
*Developed by [Your Name] during a professional internship at Limon Agency.*
