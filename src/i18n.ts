import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import fr from './locales/fr/translation.json';
import en from './locales/en/translation.json';

const savedLang = localStorage.getItem('lang');
const browserLang = navigator.language.startsWith('fr') ? 'fr' : 'en';

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: fr },
    en: { translation: en }
  },
  lng: savedLang || browserLang,
  fallbackLng: 'fr',
  interpolation: { escapeValue: false }
});

// Keep the HTML language, title and description in sync with the active language.
const syncDocumentMeta = (lng: string) => {
  document.documentElement.lang = lng.split('-')[0];
  document.title = i18n.t('meta.title');
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', i18n.t('meta.description'));
};
syncDocumentMeta(i18n.language);
i18n.on('languageChanged', syncDocumentMeta);

export default i18n;
