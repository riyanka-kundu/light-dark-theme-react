import { createContext } from "react";
import type { ThemeContextType } from "../type";

export const contextTheme = createContext<ThemeContextType | null>(null);
