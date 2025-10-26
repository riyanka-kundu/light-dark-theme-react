import { useEffect, useState, type ReactNode } from "react";
import { contextTheme } from "../context/UseThemeContext";
import type { Theme } from "../type";

type ThemeProviderProp = {
  children: ReactNode;
};

const ThemeProvider = ({ children }: ThemeProviderProp) => {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };


  useEffect(() => {
    document.body.style.backgroundColor = theme === "light" ? "#fff" : "#333";
    document.body.style.color = theme === "light" ? "black" : "white";
  }, [theme]);

  return (
    <contextTheme.Provider value={{ theme, toggleTheme }}>
      {children}
    </contextTheme.Provider>
  );
};

export default ThemeProvider;
