
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Restore the saved theme when the application starts
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem(
        "portfolio-theme"
      );

      return savedTheme === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  // Apply and save the selected theme
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );

    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      console.error("Could not save theme:", error);
    }
  }, [theme]);

  // Switch between dark and light
  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used inside ThemeProvider"
    );
  }

  return context;
}
