# 🔗 Link Tracker

A full-featured URL shortener with click analytics, built with NestJS, Prisma and PostgreSQL.

Повнофункціональний скорочувач посилань з аналітикою переходів, побудований на NestJS, Prisma та PostgreSQL.

---

## 📖 Description (English)

**Link Tracker** is a backend service that turns long, unwieldy URLs into short, shareable links — and then tells you everything about how those links are used. It is built as a production-style REST API on top of the NestJS framework, with a strong focus on clean modular architecture, type safety and secure authentication.

The core idea is simple: a registered user submits any valid URL, and the service generates a compact, cryptographically random short code for it. From that moment, anyone who opens the short link is instantly redirected to the original destination. But the redirect is only half of the story — every single visit is silently captured along the way. For each click, the service records the visitor's IP address and the full User-Agent string of their browser, storing it as a separate event in the database. Over time these events accumulate into a rich history that the link owner can explore through the statistics endpoints: which browsers the visitors use, how many times the link was opened, and — thanks to IP-based geolocation — which countries the traffic comes from.

User identity is handled by a complete authentication module. New visitors register with a name, email and password; passwords are never stored in plain text, but hashed with **Argon2**, the winner of the Password Hashing Competition and the current industry recommendation. Authentication follows the classic two-token scheme: a short-lived **JWT access token** is returned in the response body, while a long-lived **refresh token** travels in an `httpOnly` cookie, out of reach of client-side JavaScript. The API exposes endpoints for registration, login, token refresh, logout and fetching the current user profile. Protected routes are guarded by a Passport JWT strategy wrapped into expressive custom decorators — `@Authorization()` marks a route as protected, while `@Authorized()` injects the authenticated user (or a single field of it) straight into the handler.

Under the hood the project demonstrates a number of practices you would expect from a serious NestJS codebase. The data layer is powered by **Prisma ORM** with the native PostgreSQL driver adapter; the schema describes three related models — users, links and clicks — with proper relations, unique constraints and snake_case column mapping. Incoming payloads are validated declaratively with `class-validator` through a global validation pipe, so malformed data never reaches the business logic (URLs, for instance, must include a protocol — otherwise the redirect would silently break). Configuration is environment-driven via `@nestjs/config`, CORS is configured explicitly with credentials support, and the HTTP layer is documented with **Swagger** annotations. Request metadata extraction is implemented as reusable parameter decorators: `@UserAgent()` reads the browser signature, while `@ClientIp()` resolves the real client address even behind proxies, understanding both `cf-connecting-ip` (Cloudflare) and `x-forwarded-for` headers. User-Agent strings are parsed into human-readable browser names with `ua-parser-js`, and visitor countries are resolved offline with `geoip-country` — no third-party API calls needed.

The PostgreSQL instance runs in **Docker Compose**, so the whole environment spins up with a single command. The codebase is written entirely in **TypeScript** with strict ESLint and Prettier rules, and ships with Jest configured for unit and end-to-end testing — a compact but realistic example of how a modern, secure, analytics-enabled backend service is put together.

---

## 📖 Опис (українською)

**Link Tracker** — це бекенд-сервіс, який перетворює довгі незручні URL-адреси на короткі посилання, котрими легко ділитися, — а потім розповідає вам усе про те, як цими посиланнями користуються. Проєкт побудований як REST API виробничого рівня на фреймворку NestJS, з акцентом на чисту модульну архітектуру, типобезпечність та захищену автентифікацію.

Основна ідея проста: зареєстрований користувач надсилає будь-який валідний URL, і сервіс генерує для нього компактний, криптографічно випадковий короткий код. Відтепер кожен, хто відкриє коротке посилання, миттєво перенаправляється на оригінальну адресу. Але редірект — лише половина історії: кожен візит непомітно фіксується дорогою. Для кожного кліку сервіс записує IP-адресу відвідувача та повний рядок User-Agent його браузера, зберігаючи це окремою подією в базі даних. Із часом ці події накопичуються в детальну історію, яку власник посилання може досліджувати через ендпоінти статистики: якими браузерами користуються відвідувачі, скільки разів відкривали посилання і — завдяки геолокації за IP — з яких країн приходить трафік.

За ідентифікацію користувачів відповідає повноцінний модуль автентифікації. Нові користувачі реєструються з ім'ям, поштою та паролем; паролі ніколи не зберігаються у відкритому вигляді — вони хешуються алгоритмом **Argon2**, переможцем Password Hashing Competition і сучасною галузевою рекомендацією. Автентифікація побудована за класичною двотокеновою схемою: короткоживучий **JWT access-токен** повертається в тілі відповіді, а довгоживучий **refresh-токен** подорожує в `httpOnly`-cookie, недосяжній для клієнтського JavaScript. API надає ендпоінти реєстрації, входу, оновлення токена, виходу та отримання профілю поточного користувача. Захищені маршрути охороняє Passport JWT-стратегія, загорнута у виразні власні декоратори: `@Authorization()` позначає маршрут як захищений, а `@Authorized()` інжектить автентифікованого користувача (або окреме його поле) просто в обробник.

Під капотом проєкт демонструє практики, яких очікуєш від серйозної кодової бази на NestJS. Шар даних працює на **Prisma ORM** з нативним драйвер-адаптером PostgreSQL; схема описує три пов'язані моделі — користувачів, посилання та кліки — з коректними зв'язками, унікальними обмеженнями та мапінгом колонок у snake_case. Вхідні дані декларативно валідуються через `class-validator` і глобальний validation pipe, тож некоректні запити ніколи не дістаються бізнес-логіки (URL, наприклад, обов'язково має містити протокол — інакше редірект тихо зламався б). Конфігурація керується змінними середовища через `@nestjs/config`, CORS налаштований явно з підтримкою credentials, а HTTP-шар задокументований анотаціями **Swagger**. Витягання метаданих запиту реалізоване як перевикористовувані параметр-декоратори: `@UserAgent()` читає підпис браузера, а `@ClientIp()` визначає справжню адресу клієнта навіть за проксі, розуміючи заголовки як `cf-connecting-ip` (Cloudflare), так і `x-forwarded-for`. Рядки User-Agent перетворюються на людиночитні назви браузерів за допомогою `ua-parser-js`, а країна відвідувача визначається офлайн через `geoip-country` — без жодних викликів сторонніх API.

PostgreSQL працює в **Docker Compose**, тож усе середовище піднімається однією командою. Кодова база повністю написана **TypeScript** зі строгими правилами ESLint і Prettier та містить налаштований Jest для юніт- і e2e-тестування — компактний, але реалістичний приклад того, як збирається сучасний захищений бекенд-сервіс з аналітикою.

---

## 🛠 Tech Stack

| Layer          | Technology                                  |
| -------------- | ------------------------------------------- |
| Framework      | NestJS 11 (TypeScript)                      |
| Database       | PostgreSQL (Docker Compose)                 |
| ORM            | Prisma 7 + `@prisma/adapter-pg`             |
| Auth           | Passport JWT, Argon2, httpOnly cookies      |
| Validation     | class-validator / class-transformer         |
| Analytics      | ua-parser-js, geoip-country                 |
| API Docs       | Swagger (`@nestjs/swagger`)                 |
| Tooling        | ESLint, Prettier, Jest                      |

## 🚀 Getting Started

```bash
# 1. Install dependencies
yarn install

# 2. Start PostgreSQL
docker compose up -d

# 3. Apply database schema and generate the Prisma client
npx prisma migrate dev

# 4. Run the app (watch mode)
yarn start:dev
```

Create a `.env` file with `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_URI`, `JWT_SECRET`, `ALLOWED_ORIGINS` and `NODE_ENV` before starting.

## 📡 API Overview

| Method | Endpoint                   | Auth | Description                            |
| ------ | -------------------------- | ---- | -------------------------------------- |
| POST   | `/auth/register`           | —    | Create a new account                   |
| POST   | `/auth/login`              | —    | Log in, receive access + refresh token |
| POST   | `/auth/refresh`            | —    | Refresh the access token               |
| POST   | `/auth/logout`             | —    | Log out, clear the refresh cookie      |
| GET    | `/auth/@me`                | ✅   | Current user profile                   |
| POST   | `/link`                    | ✅   | Shorten a URL                          |
| DELETE | `/link/:id`                | ✅   | Delete a link                          |
| GET    | `/:code`                   | —    | Redirect to the original URL + track   |
| GET    | `/statistics/:id/browsers` | ✅   | Browser breakdown for a link           |

## 🧪 Tests

```bash
yarn test        # unit tests
yarn test:e2e    # end-to-end tests
yarn test:cov    # coverage
```
