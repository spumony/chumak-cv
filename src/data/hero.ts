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
    ru: '7+ лет в продакшене: веб и мобильные продукты на React и React Native. Свои продукты довожу до релиза: Rivella в 2026 году работала в продакшене у клуба симрейсинга, Prosvetum опубликован в App Store.',
    en: '7+ years shipping production web and mobile software in React and React Native. I take my own products all the way to release: Rivella ran in production at a sim-racing club in 2026, and Prosvetum is on the App Store.',
  },
  location: {
    ru: 'Кишинёв, Молдова · UTC+2/+3',
    en: 'Chișinău, Moldova · UTC+2/+3',
  },
  // Citizenship lives in the proof strip, so it is not repeated here.
  availability: {
    ru: 'Удалённо, офис в Кишинёве или релокация по ЕС · готов приступить сразу',
    en: 'Remote, on‑site in Chișinău, or relocation within the EU · Available immediately',
  },
  proof: [
    { ru: '7+ лет в продакшене', en: '7+ years in production' },
    { ru: '5 лет на EVCARGO', en: '5 years on EVCARGO' },
    { ru: 'AI-продукт в продакшене', en: 'AI product in production' },
    {
      ru: 'Гражданство ЕС, без спонсорства',
      en: 'EU citizen, no sponsorship',
    },
  ],
  avatar: '/avatar.jpg',
}
