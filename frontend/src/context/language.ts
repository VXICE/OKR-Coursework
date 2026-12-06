import { createContext, useContext } from 'react'

import { translations } from '../i18n/translations'

import type { Language, Translations } from '../i18n/translations'

export interface LanguageContextValue {
  language: Language
  t: Translations
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: 'ru',
  t: translations.ru,
  setLanguage: () => undefined,
  toggleLanguage: () => undefined,
})

export const useLanguage = (): LanguageContextValue => useContext(LanguageContext)