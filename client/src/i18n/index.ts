import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation resources
const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        gemstones: "Gemstones",
        ceylonGems: "Ceylon Gems",
        jewelry: "Jewelry",
        investment: "Investment",
        contact: "Contact",
        ceylonBlueSapphire: "Ceylon Blue Sapphire",
        ceylonRuby: "Ceylon Ruby",
        ceylonEmerald: "Ceylon Emerald"
      },
      common: {
        buyNow: "Buy Now",
        addToCart: "Add to Cart",
        askForPrice: "Ask for Price",
        loadMore: "Load More",
        natural: "Natural",
        unheated: "Unheated",
        certified: "Certified"
      }
    }
  },
  de: {
    translation: {
      nav: {
        home: "Startseite",
        gemstones: "Edelsteine",
        ceylonGems: "Ceylon Edelsteine",
        jewelry: "Schmuck",
        investment: "Investition",
        contact: "Kontakt",
        ceylonBlueSapphire: "Ceylon Blauer Saphir",
        ceylonRuby: "Ceylon Rubin",
        ceylonEmerald: "Ceylon Smaragd"
      },
      common: {
        buyNow: "Jetzt Kaufen",
        addToCart: "In Warenkorb",
        askForPrice: "Preis Anfragen",
        loadMore: "Mehr Laden",
        natural: "Natürlich",
        unheated: "Unbehandelt",
        certified: "Zertifiziert"
      }
    }
  },
  fr: {
    translation: {
      nav: {
        home: "Accueil",
        gemstones: "Pierres Précieuses",
        ceylonGems: "Gemmes de Ceylan",
        jewelry: "Bijoux",
        investment: "Investissement",
        contact: "Contact",
        ceylonBlueSapphire: "Saphir Bleu de Ceylan",
        ceylonRuby: "Rubis de Ceylan",
        ceylonEmerald: "Émeraude de Ceylan"
      },
      common: {
        buyNow: "Acheter Maintenant",
        addToCart: "Ajouter au Panier",
        askForPrice: "Demander le Prix",
        loadMore: "Charger Plus",
        natural: "Naturel",
        unheated: "Non Chauffé",
        certified: "Certifié"
      }
    }
  },
  es: {
    translation: {
      nav: {
        home: "Inicio",
        gemstones: "Gemas",
        ceylonGems: "Gemas de Ceilán",
        jewelry: "Joyería",
        investment: "Inversión",
        contact: "Contacto",
        ceylonBlueSapphire: "Zafiro Azul de Ceilán",
        ceylonRuby: "Rubí de Ceilán",
        ceylonEmerald: "Esmeralda de Ceilán"
      },
      common: {
        buyNow: "Comprar Ahora",
        addToCart: "Añadir al Carrito",
        askForPrice: "Preguntar Precio",
        loadMore: "Cargar Más",
        natural: "Natural",
        unheated: "Sin Calentar",
        certified: "Certificado"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage']
    },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;