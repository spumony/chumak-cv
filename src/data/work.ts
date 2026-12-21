import type { CaseStudy } from '../types'

/**
 * Order is deliberate: commercial work first, then own products. Rivella ran
 * in production at several businesses in 2026 and is described in the past
 * tense, with no link to its site. Multisoft is a TeamArt client project.
 *
 * Visible text stays short: one line of context, one of role, 2–3 facts. The
 * architecture detail lives in `system`, which renders collapsed.
 * Every line in `evidence` is governed by docs/private/candidate-evidence.md.
 */
export const work: CaseStudy[] = [
  {
    title: {
      ru: 'EV Cargo — CRM для логистики и перевозок',
      en: 'EV Cargo — logistics and transport CRM',
    },
    badge: { ru: 'Почти 5 лет', en: 'Almost 5 years' },
    period: { ru: '02.2021 — 12.2025', en: 'Feb 2021 — Dec 2025' },
    context: {
      ru: 'CRM для логистики и перевозок британского оператора примерно на 3 000 сотрудников: веб и мобильное приложение. Веб-версией каждый день пользовались около 200 диспетчеров.',
      en: 'A logistics and transport CRM for a UK logistics operator of around 3,000 staff: a web app and a mobile app. About 200 dispatchers used the web app every day.',
    },
    role: {
      ru: 'Взял на себя фронтенд проекта, его архитектуру и структуру, и стал Senior. С 2024 года вёл ещё и существующее мобильное приложение на React Native.',
      en: 'Took ownership of the frontend, its architecture and project structure, and was promoted to Senior. From 2024 also took over the existing React Native app.',
    },
    system: {
      ru: 'Разбил веб-приложение на чанки, длинные списки загружал из API постранично, повторные запросы кэшировал через React Query, в поиск добавил debounce. Для редизайна бронирований сделал внутри приложения каталог общих компонентов, чтобы команда находила их и переиспользовала. Обновления в реальном времени шли через SignalR. Исправил фильтр по датам, который сдвигал результаты у диспетчеров в других часовых поясах. В мобильном приложении перевёл классовые компоненты на хуки, участвовал в обновлении React Native и делил с коллегой публикацию в сторах.',
      en: 'Split the web app into chunks, loaded long lists page by page from the API, cached repeat requests with React Query and debounced search. Set up an in-app catalogue of shared components for the bookings redesign, so the team could find and reuse them. Real-time updates ran over SignalR. Fixed a date filter that shifted results for dispatchers outside the server’s time zone. On mobile, moved class components to hooks, worked on the React Native upgrade and shared store publishing with a colleague.',
    },
    evidence: [
      {
        ru: 'Сделал экраны водителей и машин и перетаскивание нескольких заказов в планировщике доставок, с проверкой машин по данным британской DVLA.',
        en: 'Built the driver and vehicle screens and multi-select drag-and-drop of bookings in the delivery planner, with vehicle checks against UK DVLA data.',
      },
      {
        ru: 'Писал тесты на Playwright для модуля заказов и юнит-тесты на Jest. С набором тестов команды ручная проверка перед релизом стала в 2–3 раза короче.',
        en: 'Wrote Playwright tests for the orders module and Jest unit tests. With the team’s test suite in place, the manual check before a release became 2–3 times shorter.',
      },
      {
        ru: 'Открыл 450+ pull request и проверил 300+ чужих. Был ментором junior-фронтендера, который вырос до уровня Middle.',
        en: 'Opened 450+ pull requests and reviewed 300+ from teammates. Mentored a junior frontend engineer, who grew to mid level.',
      },
    ],
    stack: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'React Query',
      'PrimeReact',
      'SignalR',
      'React Native',
      'Jest',
      'Playwright',
      'AWS',
    ],
  },
  {
    title: {
      ru: 'Rivella — мультитенантный AI-ассистент записи',
      en: 'Rivella — multi-tenant AI booking assistant',
    },
    context: {
      ru: 'Бизнесы, которые живут на записи, теряют заявки вне рабочих часов. Rivella сама отвечала клиентам в Telegram и доводила их до брони.',
      en: 'Appointment-based businesses lose the enquiries that arrive after hours. Rivella answered customers in Telegram on its own and took them to a booking.',
    },
    role: {
      ru: 'Сделал и развернул один: админка, API, модель данных, ассистент и деплой.',
      en: 'Built and deployed solo: the admin panel, API, data model, assistant and deployment.',
    },
    system: {
      ru: 'Next.js и TypeScript на админке, NestJS и Prisma на API, PostgreSQL. Модель данных с разделением по тенантам: ненулевой ключ тенанта в таблицах, у каждого тенанта был свой процесс бота за вебхуком по слагу, у суперадмина отдельная стратегия аутентификации и своя таблица. Ассистент работал в ограниченном цикле с вызовом инструментов (15 инструментов), с полнотекстовым поиском PostgreSQL (tsvector) по базе знаний тенанта и валидатором ответа перед отправкой. YClients: слоты, создание, перенос и отмена записей, бронь подтверждал менеджер, гонка на стороне провайдера обработана. Пять фоновых задач: напоминания, follow-up после визита, неявки, брошенные заявки, ежедневный дайджест. Полнотекстовый поиск выбран вместо векторного, потому что базы знаний небольшие: не нужна лишняя инфраструктура, а каждый найденный фрагмент легко проверить.',
      en: 'Next.js and TypeScript on the admin, NestJS and Prisma on the API, PostgreSQL. A tenant-scoped data model with non-null tenant keys, each tenant ran its own bot process behind a per-slug webhook, and the superadmin on a separate auth strategy with its own table. The assistant ran a bounded tool-calling loop over 15 tools, with PostgreSQL full-text search (tsvector) over that tenant’s knowledge base and an output validator in front of every reply. YClients: availability, creating, rescheduling and cancelling appointments, a manager confirmed the booking, and the provider’s booking race was handled. Five scheduled jobs: reminders, post-visit follow-ups, no-show detection, abandoned-booking recovery and a daily digest. I chose full-text over vector search because each knowledge base was small: it needed no extra infrastructure, and every retrieved passage was easy to check.',
    },
    evidence: [
      {
        ru: 'В 2026 году работала в продакшене у нескольких клиентов, включая клуб симрейсинга: GitHub Actions собирал Docker-образы и разворачивал их на VPS.',
        en: 'Ran in production at several businesses, including a sim-racing club, in 2026: GitHub Actions built Docker images and deployed them to a VPS.',
      },
      {
        ru: 'Ассистент на Claude API: 15 инструментов, не больше 8 итераций и 120 секунд на ответ. Каждый ответ проверялся до отправки: слот должен быть свободен в YClients, а цена совпадать с текущим прайсом.',
        en: 'Assistant on the Claude API: 15 tools, at most 8 iterations and 120 seconds per reply. Every reply was checked before it was sent: an offered slot had to be free in YClients, and a quoted price had to match the current price list.',
      },
      {
        ru: '138 тестов API, OpenAPI-спека, интеграции с Telegram и YClients.',
        en: '138 API tests, an OpenAPI spec, Telegram and YClients integrations.',
      },
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'Docker',
      'GitHub Actions',
      'Telegram Bot API',
      'YClients API',
    ],
    image: {
      src: '/work/rivella.webp',
      width: 1600,
      height: 1000,
      alt: {
        ru: 'Админка Rivella: список диалогов с клиентами из Telegram и статусы записи (демо-данные).',
        en: 'Rivella admin panel: a list of client conversations from Telegram with their booking status (demo data).',
      },
    },
    links: { repo: 'https://github.com/spumony/rivella-showcase' },
  },
  {
    title: {
      ru: 'Multisoft — CRM для ресторанов: админка, кухня, официанты',
      en: 'Multisoft — restaurant CRM: admin, kitchen and waiter apps',
    },
    badge: { ru: 'TeamArt', en: 'TeamArt' },
    period: { ru: '01.2026 — 08.2026', en: 'Jan 2026 — Aug 2026' },
    context: {
      ru: 'Три приложения румынского разработчика ПО для отелей и ресторанов, на рынке с 1991 года: для официантов, кухни и администрации.',
      en: 'Three apps of a Romanian software vendor for hotels and restaurants, in business since 1991: for waiters, the kitchen and administration.',
    },
    role: {
      ru: 'Работал над всеми тремя приложениями вместе с другими разработчиками. Отвечал за редизайн фронтенда кухонного экрана заказов, для официантов сделал карточки товаров и страницу оплаты.',
      en: 'Worked on all three apps with other developers. Owned the frontend redesign of the kitchen order display, and built the product cards and the payment page for waiters.',
    },
    evidence: [
      {
        ru: 'Уменьшил основной бандл с 1757 до 1189 КБ (−32%): страницы и экспорт в PDF загружаются по требованию.',
        en: 'Cut the main bundle from 1,757 to 1,189 kB (−32%) by loading pages and the PDF export on demand.',
      },
      {
        ru: 'Мемоизировал карточки заказов: обновление данных больше не перерисовывает каждую карточку.',
        en: 'Memoised the order cards, so a data refresh no longer re-renders every card.',
      },
      {
        ru: 'Закрыл open redirect после входа, внедрил Vitest и вместе с QA написал регрессионные тесты на Playwright.',
        en: 'Closed an open redirect after login, introduced Vitest and wrote Playwright regression tests together with QA.',
      },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Mantine', 'Vitest', 'Playwright'],
  },
  {
    title: {
      ru: 'Prosvetum — саммари книг с AI-ментором (iOS)',
      en: 'Prosvetum — book summaries with an AI mentor (iOS)',
    },
    badge: { ru: 'В App Store', en: 'App Store' },
    period: { ru: '2026', en: '2026' },
    context: {
      ru: 'iOS-приложение с саммари книг: текст и аудио, квизы, карточки для повторения и AI-ментор, который отвечает на вопросы по книге.',
      en: 'An iOS app with book summaries: text and audio, quizzes, flashcards and an AI mentor that answers questions about the book.',
    },
    role: {
      ru: 'Сделал один: приложение, бэкенд на Supabase, AI-ментор, сборки и релиз.',
      en: 'Built solo: the app, the Supabase backend, the AI mentor, the builds and the release.',
    },
    system: {
      ru: 'Приложение на React Native (Expo), TypeScript и NativeWind. Бэкенд на Supabase: PostgreSQL с row-level security и Edge Functions для чата, рекомендаций и выдачи аудио. AI-ментор отвечает с опорой на векторный поиск по эмбеддингам Voyage в pgvector. Кэш TanStack Query сохраняется в AsyncStorage.',
      en: 'The app is React Native (Expo), TypeScript and NativeWind. The backend is Supabase: PostgreSQL with row-level security and Edge Functions for chat, recommendations and audio delivery. The AI mentor grounds its answers in vector search over Voyage embeddings in pgvector. The TanStack Query cache is persisted to AsyncStorage.',
    },
    evidence: [
      {
        ru: 'В App Store с 18 сентября 2026 года, на английском и русском.',
        en: 'On the App Store since 18 September 2026, in English and Russian.',
      },
      {
        ru: 'Мониторинг ошибок в Sentry, сборки и отправка в App Store через EAS.',
        en: 'Error monitoring in Sentry; builds and App Store submission through EAS.',
      },
    ],
    stack: [
      'React Native',
      'Expo',
      'TypeScript',
      'NativeWind',
      'TanStack Query',
      'Supabase',
      'pgvector',
      'Sentry',
      'EAS',
    ],
    image: {
      src: '/work/prosvetum.webp',
      width: 1600,
      height: 840,
      alt: {
        ru: 'Экраны Prosvetum: главная с AI-ментором, поиск по категориям, страница книги и читалка.',
        en: 'Prosvetum screens: home with the AI mentor, search by category, a book page and the reader.',
      },
    },
    links: {
      live: 'https://apps.apple.com/app/id6787093203',
      repo: 'https://github.com/spumony/prosvetum-showcase',
    },
  },
  {
    title: {
      ru: 'Profit Controller — аналитика для ресторанов',
      en: 'Profit Controller — restaurant analytics',
    },
    period: { ru: '2026', en: '2026' },
    context: {
      ru: 'Превращает данные POS-системы iiko в ранжированный список находок с оценкой в деньгах и обоснованием по каждой.',
      en: 'Turns data from the iiko POS system into ranked findings, each quantified in money and backed by evidence.',
    },
    role: {
      ru: 'Сделал один: коннектор к iiko, расчёт метрик, интерфейс, ассистент и деплой.',
      en: 'Built solo: the iiko connector, the metrics engine, the interface, the assistant and the deployment.',
    },
    system: {
      ru: 'Next.js (App Router), TypeScript, Drizzle ORM и PostgreSQL, аутентификация на better-auth. Деплой через Docker и Caddy. Разработка по спецификациям в OpenSpec: сначала меняется спека, потом тесты, потом код. 15 инвариантов закреплены тестами, правилами линтера, типами или проверками в CI.',
      en: 'Next.js (App Router), TypeScript, Drizzle ORM and PostgreSQL, with better-auth for authentication. Deployed with Docker and Caddy. Spec-driven with OpenSpec: a behaviour change updates the spec first, then the tests, then the code. 15 invariants are each enforced by a test, a lint rule, a type or a CI gate.',
    },
    evidence: [
      {
        ru: 'Работает в продакшене в одном ресторане: владелец ищет, где ресторан теряет деньги, и спрашивает у ассистента почему.',
        en: 'In production at one restaurant: the owner uses it to find where the restaurant loses money and asks the assistant why.',
      },
      {
        ru: '600+ тестов на Vitest, интеграционные и e2e-тесты на Playwright в GitHub Actions.',
        en: '600+ Vitest tests, plus integration and Playwright end-to-end tests, run in GitHub Actions.',
      },
      {
        ru: 'Суммы считает обычный код, а ответы ассистента на Claude API сверяются с рассчитанными фактами.',
        en: 'Plain code computes the money figures, and the Claude API assistant’s answers are checked against those computed facts.',
      },
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Drizzle ORM',
      'PostgreSQL',
      'better-auth',
      'Claude API',
      'Vitest',
      'Playwright',
      'Docker',
    ],
    image: {
      src: '/work/profit-controller.webp',
      width: 1440,
      height: 900,
      alt: {
        ru: 'Лента Profit Controller: находки по убыванию суммы, у каждой уровень уверенности (демо-данные).',
        en: 'Profit Controller feed: findings sorted by money, each with a confidence level (demo data).',
      },
    },
    links: { repo: 'https://github.com/spumony/profit-controller-showcase' },
  },
]
