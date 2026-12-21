import type { HeroData } from '../types'

// Facts here are governed by docs/private/candidate-evidence.md. Change that first.
export const hero: HeroData = {
  name: { ru: 'Александр Чумак', en: 'Aleksandr Chumak' },
  role: {
    ru: 'Full-Stack инженер',
    en: 'Full-Stack Engineer',
  },
  stack: {
    ru: 'React · TypeScript · Next.js · Node · React Native',
    en: 'React · TypeScript · Next.js · Node · React Native',
  },
  // Two sentences: the cards below carry the detail.
  pitch: {
    ru: '5+ лет коммерческой разработки на React и TypeScript, с 2025 года Senior. Почти пять из них делал CRM для логистики, в которой каждый день работали около 200 диспетчеров. В 2026 году сделал и запустил Rivella, ассистента на Claude API, в продакшене у нескольких компаний, и выпустил в App Store Prosvetum, приложение на React Native.',
    en: '5+ years of commercial React and TypeScript, senior since 2025. I spent almost five of them on a logistics CRM that about 200 dispatchers used every day. In 2026 I also built and ran Rivella, a Claude API assistant, in production at several businesses, and published Prosvetum, a React Native app, on the App Store.',
  },
  // Citizenship lives in the proof strip, so it is not repeated here.
  availability: {
    ru: 'Удалённо или релокация по ЕС · готов приступить сразу',
    en: 'Remote or relocation within the EU · Available immediately',
  },
  proof: [
    { ru: '5+ лет коммерческого React', en: '5+ years of commercial React' },
    { ru: 'Senior с 2025 года', en: 'Senior since 2025' },
    { ru: 'AI-продукт в продакшене', en: 'AI product in production' },
    {
      ru: 'Гражданство ЕС, без спонсорства',
      en: 'EU citizen, no sponsorship',
    },
  ],
  avatar: '/avatar.jpg',
}
