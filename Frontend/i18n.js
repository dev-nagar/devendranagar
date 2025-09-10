import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en.json";
import fr from "./locales/fr.json";
import es from "./locales/es.json";
import zh from "./locales/zh.json";
import ar from "./locales/ar.json";
import de from "./locales/de.json";
import nl from "./locales/nl.json";
import it from "./locales/it.json";
import pt from "./locales/pt.json";
import ja from "./locales/ja.json";
import th from "./locales/th.json";
import sv from "./locales/sv.json";
import ru from "./locales/ru.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    // resources: {
    //   en: { translation: en },
    //   fr: { translation: fr },
    //   es: { translation: es },
    //   zh: { translation: zh },
    //   ar: { translation: ar },
    //   de: { translation: de },
    //   nl: { translation: nl },
    //   it: { translation: it },
    //   pt: { translation: pt },
    //   ja: { translation: ja },
    //   th: { translation: th },
    //   sv: { translation: sv },
    //   ru: { translation: ru },
    // },
    resources: {
      US: { translation: en },
      FR: { translation: fr },
      ES: { translation: es },
      CN: { translation: zh },
      SA: { translation: ar },
      DE: { translation: de },
      NL: { translation: nl },
      IT: { translation: it },
      PT: { translation: pt },
      JP: { translation: ja },
      TL: { translation: th },
      SE: { translation: sv },
      RU: { translation: ru },
    },
    fallbackLng: "US",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
