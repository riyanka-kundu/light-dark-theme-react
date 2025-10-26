import { useContext } from "react";
import { contextTheme } from "../context/UseThemeContext";

export const useTheme = () => {
  const theme = useContext(contextTheme);
  if (!theme) {
    throw new Error("useTheme must be in contextTheme");
  }
  return theme;
};
