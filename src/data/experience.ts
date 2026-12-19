import type { ExperienceItem } from '../types'

// One sentence of scope per role. Project detail lives in the Selected work
// cards; the bullets under EVCARGO cover what I did for the TeamArt team.
// Facts are governed by docs/private/candidate-evidence.md.
export const experience: ExperienceItem[] = [
  {
    company: { ru: 'TeamArt — Multisoft', en: 'TeamArt — Multisoft' },
    location: { ru: 'Удалённо', en: 'Remote' },
    role: {
      ru: 'Senior Frontend-разработчик',
      en: 'Senior Frontend Developer',
    },
    period: { ru: '01.2026 — 08.2026', en: 'Jan 2026 — Aug 2026' },
    description: {
      ru: 'Три приложения румынского разработчика ПО для отелей и ресторанов: для официантов, кухни и администрации. Отвечал за редизайн фронтенда кухонного приложения, для официантов сделал карточки товаров и страницу оплаты.',
      en: 'Three apps of a Romanian software vendor for hotels and restaurants: for waiters, the kitchen and administration. Owned the frontend redesign of the kitchen app, and built the product cards and the payment page for waiters.',
    },
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Mantine',
      'Vitest',
      'Playwright',
    ],
  },
  {
    company: { ru: 'TeamArt — EVCARGO', en: 'TeamArt — EVCARGO' },
    location: { ru: 'Удалённо', en: 'Remote' },
    role: {
      ru: 'Frontend-разработчик, Senior с января 2025',
      en: 'Frontend Developer, Senior from Jan 2025',
    },
    period: { ru: '02.2021 — 12.2025', en: 'Feb 2021 — Dec 2025' },
    description: {
      ru: 'Пять лет на CRM для логистики и перевозок британского оператора, веб и мобильное приложение, в кросс-функциональной Scrum-команде.',
      en: 'Five years on a logistics and transport CRM for a UK logistics operator, web and mobile, in a cross-functional Scrum team.',
    },
    bullets: [
      {
        ru: 'В январе 2025 года стал Senior, взяв на себя фронтенд EVCARGO: спроектировал архитектуру и структуру проекта, вместе со старшим бэкенд-разработчиком обсуждал с клиентом архитектуру, требования и оценки.',
        en: 'Promoted to Senior in January 2025 after taking ownership of the EVCARGO frontend: designed its architecture and project structure, and joined client calls with the senior backend engineer on architecture, requirements and estimates.',
      },
      {
        ru: 'Первый инженер в молдавском офисе TeamArt, который за год вырос примерно до 15 инженеров. Вводил в курс дела тех, кто приходил на мой проект, и проверял их первые pull request.',
        en: 'First engineer in the TeamArt Moldova office, which grew to about 15 engineers within a year. Onboarded the engineers who joined my project and reviewed their first pull requests.',
      },
      {
        ru: 'С 2023 года собеседовал фронтенд-кандидатов вместе со старшим full-stack инженером компании и проверял их тестовые задания.',
        en: "From 2023, interviewed frontend candidates alongside the company's senior full-stack engineer and reviewed their test tasks.",
      },
    ],
    technologies: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'React Query',
      'React Native',
      'Jest',
      'Playwright',
      'AWS',
    ],
  },
  {
    company: { ru: 'Nova Poshta Moldova', en: 'Nova Poshta Moldova' },
    location: { ru: 'Фриланс', en: 'Freelance' },
    role: {
      ru: 'Бэкенд, веб и мобильное приложение',
      en: 'Backend, web and mobile',
    },
    period: { ru: '2022 — 2024', en: '2022 — 2024' },
    description: {
      ru: 'Компания по доставке посылок. Работал над бэкендом на Node.js, веб-фронтендом и мобильным приложением, включая оплату через банк.',
      en: 'A parcel delivery company. Worked on the Node.js backend, the web frontend and the mobile app, including bank payments.',
    },
    technologies: [
      'Node.js',
      'Express',
      'MySQL',
      'PHP / Laravel',
      'React',
      'React Native',
    ],
  },
  {
    company: { ru: 'Фриланс', en: 'Freelance' },
    location: { ru: 'Удалённо', en: 'Remote' },
    role: {
      ru: 'Web-разработчик',
      en: 'Web Developer',
    },
    period: { ru: '08.2019 — 12.2020', en: 'Aug 2019 — Dec 2020' },
    description: {
      ru: 'Разрабатывал и поддерживал веб-приложения на JavaScript, React и WordPress для малого бизнеса, переписывал устаревшие интерфейсы.',
      en: 'Built and maintained web applications in JavaScript, React and WordPress for small businesses; refactored legacy interfaces.',
    },
    technologies: ['React', 'JavaScript', 'WordPress'],
  },
  {
    company: {
      ru: 'Exterior Security Systems',
      en: 'Exterior Security Systems',
    },
    location: { ru: 'Кишинёв, Молдова', en: 'Chișinău, Moldova' },
    role: {
      ru: 'Web-дизайнер',
      en: 'Web Designer',
    },
    period: { ru: '10.2018 — 03.2019', en: 'Oct 2018 — Mar 2019' },
    description: {
      ru: 'Рисовал страницы сайтов и маркетинговые материалы в Figma, правил вёрстку в HTML и CSS.',
      en: "Designed web pages and marketing material in Figma, and worked in the site's HTML and CSS.",
    },
    technologies: ['Figma', 'HTML', 'CSS'],
  },
]
