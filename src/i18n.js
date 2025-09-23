import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// Import translations
import translationEN from './locales/en.json'
import translationES from './locales/es.json'
import translationHI from './locales/hi.json'

const resources = {
  en: {
    translation: translationEN
  },
  es: {
    translation: translationES
  },
  hi: {
    translation: translationHI
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // Default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // React already safes from XSS
    }
  })

export default i18n