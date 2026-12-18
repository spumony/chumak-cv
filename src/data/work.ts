import type { CaseStudy } from '../types'

/**
 * Order is deliberate: Rivella is the strongest technical proof. It ran in
 * production at several businesses, including a sim-racing club, in 2026 and is described in
 * the past tense, with no link to its site. Prosvetum is the published mobile proof, Profit Controller the
 * private one. EVCARGO is the long-running commercial evidence.
 *
 * Multisoft is a TeamArt client project: it sits with EVCARGO as commercial
 * evidence, not as an own product.
 *
 * Visible text stays short: one line of context, one of role, 2–3 facts. The
 * architecture detail lives in `system`, which renders collapsed.
 * Every line in `evidence` is governed by docs/private/candidate-evidence.md.
 */
export const work: CaseStudy[] = [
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
    links: { live: 'https://apps.apple.com/app/id6787093203' },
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
  },
  {
    title: {
      ru: 'Multisoft — CRM для ресторанов: админка, кухня, официанты',
      en: 'Multisoft — restaurant CRM: admin, kitchen and waiter apps',
    },
    badge: { ru: 'TeamArt', en: 'TeamArt' },
    period: { ru: '01.2026 — 08.2026', en: 'Jan 2026 — Aug 2026' },
    context: {
      ru: 'CRM для ресторанов у румынского разработчика ПО для HoReCa, на рынке с 1991 года: три отдельных приложения для администратора, кухни и официантов.',
      en: 'A restaurant CRM for a Romanian HoReCa software vendor in business since 1991: three separate apps for administrators, kitchen staff and waiters.',
    },
    role: {
      ru: 'Единственный фронтенд-разработчик на проекте: переписал legacy-код всех трёх рабочих приложений на React, TypeScript, Vite и Mantine и полностью обновил дизайн по макетам из Figma.',
      en: 'The only frontend engineer on the project: rebuilt all three production apps in React, TypeScript, Vite and Mantine, replacing the legacy code and doing a full redesign from Figma mockups.',
    },
    evidence: [
      {
        ru: 'Спроектировал систему компонентов, структуру роутинга и фронтенд-стандарты, описал их в документации.',
        en: 'Designed and documented the component system, routing structure and frontend conventions.',
      },
      {
        ru: 'Сделал редактор плана зала отдельным React-пакетом: столы перетаскиваются, план масштабируется и двигается.',
        en: 'Built the restaurant floor plan editor as a separate React package, with drag-and-drop tables, zoom and pan.',
      },
      {
        ru: 'Добавил в приложение официанта сканирование QR-кодов и чтение NFC-меток прямо в браузере. Приложения кухни и официантов устанавливаются как PWA.',
        en: 'Added QR code scanning and in-browser NFC tag reading to the waiter app. The kitchen and waiter apps install as PWAs.',
      },
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Mantine',
      'PWA',
      'Web NFC',
      'REST API',
    ],
  },
  {
    title: {
      ru: 'EVCARGO — CRM для логистики и перевозок',
      en: 'EVCARGO — logistics and transport CRM',
    },
    badge: { ru: '5 лет', en: '5 years' },
    period: { ru: '02.2021 — 12.2025', en: 'Feb 2021 — Dec 2025' },
    context: {
      ru: 'CRM для логистики и перевозок британского оператора примерно на 3 000 сотрудников: веб и мобильное приложение. Веб-версией каждый день пользовались около 200 диспетчеров.',
      en: 'A logistics and transport CRM for a UK logistics operator of around 3,000 staff: a web app and a mobile app. About 200 dispatchers used the web app every day.',
    },
    role: {
      ru: 'Один из двух фронтенд-разработчиков в команде из шести человек. Отвечал за архитектуру фронтенда, дизайн-систему и библиотеку компонентов, был единственным разработчиком мобильного приложения.',
      en: 'One of two frontend engineers in a team of six. Owned the frontend architecture, design system and component library, and was the only engineer on the mobile app.',
    },
    system: {
      ru: 'Сначала общая дизайн-система и библиотека компонентов, затем клиентская архитектура вокруг них — поэтому новые экраны сразу выглядели и работали единообразно. Данные из REST шли через React Query и Axios в одном месте, поэтому обновление токенов, кэширование, пагинация, фильтрация, инвалидация и обработка ошибок работали одинаково на всех экранах. Статусы и чат обновлялись в реальном времени через Socket.IO. В мобильном приложении обновил React Native и библиотеки, перевёл классовые компоненты на хуки. Исправил фильтр по датам, который сдвигал результаты у диспетчеров в других часовых поясах.',
      en: 'The shared design system and component library came first, then the client architecture around them, so new screens inherited consistency instead of re-deriving it. REST data went through React Query and Axios in one place, so auth refresh, caching, pagination, filtering, invalidation and error handling behaved identically everywhere. Status updates and chat ran in real time over Socket.IO. On mobile, I upgraded React Native and its libraries and moved class components to hooks. I also fixed a date filter that shifted results for dispatchers outside the server’s time zone.',
    },
    evidence: [
      {
        ru: 'Наладил e2e-тестирование с нуля: около 200 тестов Playwright на критичные сценарии диспетчеров, запуск в CI на каждый pull request. В продакшен стало попадать меньше багов, ручная проверка перед релизом сократилась.',
        en: 'Set up end-to-end testing from nothing: about 200 Playwright tests on the critical dispatcher flows, run in CI on every pull request. Fewer bugs reached production and the manual check before each release got shorter.',
      },
      {
        ru: 'Принял существующее приложение на React Native для iOS и Android и сам выпускал его релизы в App Store и Google Play.',
        en: 'Took over the existing React Native app for iOS and Android and shipped its App Store and Google Play releases myself.',
      },
      {
        ru: 'Был ментором второго фронтенд-разработчика, от первых дней в роли Junior до уровня Middle: регулярные code review и парная работа.',
        en: 'Mentored the other frontend engineer from junior to mid level, with regular code reviews and pair work.',
      },
    ],
    stack: [
      'React',
      'TypeScript',
      'Next.js',
      'React Query',
      'React Native',
      'Playwright',
    ],
  },
]
