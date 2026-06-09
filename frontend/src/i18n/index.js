import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      welcome: 'Welcome to Rental Management',
      enterprise: 'Enterprise admin'
    }
  },
  hi: {
    translation: {
      welcome: 'रेंटल प्रबंधन में आपका स्वागत है',
      enterprise: 'एंटरप्राइज़ एडमिन'
    }
  },
  mr: {
    translation: {
      welcome: 'भाड्याचे व्यवस्थापन मध्ये आपले स्वागत आहे',
      enterprise: 'एंटरप्राइझ अॅडमिन'
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
