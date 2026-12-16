
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import en from "../translations/en";
import am from "../translations/am";

const LanguageContext = createContext(null);

const translations = {
  en,
  am,
};

export function LanguageProvider({ children }) {
  // Restore saved language when the application starts
  const [language, setLanguage] = useState(() => {
    try {
      const savedLanguage = localStorage.getItem(
        "portfolio-language"
      );

      return savedLanguage === "am" ? "am" : "en";
    } catch {
      return "en";
    }
  });

  // Save language and update the document language
  useEffect(() => {
    try {
      localStorage.setItem("portfolio-language", language);
    } catch (error) {
      console.error("Could not save language:", error);
    }

    document.documentElement.lang = language;
  }, [language]);

  // Get translations for the selected language
  const t = translations[language] || translations.en;

  // Switch between English and Amharic
  const toggleLanguage = () => {
    setLanguage((currentLanguage) =>
      currentLanguage === "en" ? "am" : "en"
    );
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}
