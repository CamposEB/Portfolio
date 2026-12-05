import { createContext } from 'react';

interface LanguageContextType {
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
