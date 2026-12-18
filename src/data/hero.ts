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
    ru: '7+ лет в продакшене: веб и мобильные продукты на React и React Native, с 2025 года в роли Senior. Свои продукты довожу до релиза: Rivella в 2026 году работала в продакшене у нескольких клиентов, включая клуб симрейсинга, Prosvetum опубликован в App Store.',
    en: '7+ years shipping production web and mobile software in React and React Native, senior since 2025. I take my own products all the way to release: Rivella ran in production at several businesses, including a sim-racing club, in 2026, and Prosvetum is on the App Store.',
  },
  // Citizenship lives in the proof strip, so it is not repeated here.
  availability: {
    ru: 'Удалённо или релокация по ЕС · готов приступить сразу',
    en: 'Remote or relocation within the EU · Available immediately',
  },
  proof: [
    { ru: '7+ лет в продакшене', en: '7+ years in production' },
    { ru: 'Senior с 2025 года', en: 'Senior since 2025' },
    { ru: 'AI-продукт в продакшене', en: 'AI product in production' },
    {
      ru: 'Гражданство ЕС, без спонсорства',
      en: 'EU citizen, no sponsorship',
    },
  ],
  avatar: '/avatar.jpg',
}
