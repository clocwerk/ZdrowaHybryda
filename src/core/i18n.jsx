import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpBackend from "i18next-http-backend";

i18n
  .use(HttpBackend) // завантаження перекладів через http
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en",
    debug: true,
    interpolation: {
      escapeValue: false,
    },
    backend: {
      // 1. Локальні файли з public/locales
      loadPath: "/locales/{{lng}}/{{ns}}.json",

      // 2. Можна вказати бекенд-endpoint
      // наприклад: "https://api.myapp.com/locales/{{lng}}/{{ns}}"
    },
  });

export default i18n;
