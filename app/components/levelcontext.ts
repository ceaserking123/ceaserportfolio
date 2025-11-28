import { createContext, useContext } from "react";

// Create a context with a default value
export const LevelContext = createContext<number | null>(null);

