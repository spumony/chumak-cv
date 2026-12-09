import type { Language } from '../i18n'

/**
 * One ATS-friendly PDF in /public, served for both languages. It is the
 * general CV built in the career-ops project; scripts/build-cv.sh still holds
 * the older HTML sources and must not overwrite it.
 */
export const resumeUrl: Record<Language, string> = {
  en: '/Aleksandr-Chumak-CV.pdf',
  ru: '/Aleksandr-Chumak-CV.pdf',
}
