import { ReactNode } from 'react';
import ptTranslations from '../i18n/locales/pt.json';
import { LanguageContext } from './language-context';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const t = (key: string): string => {
    const keys = key.split('.');
    let value: unknown = ptTranslations;

    for (const part of keys) {
      if (value && typeof value === 'object' && part in value) {
        value = (value as Record<string, unknown>)[part];
      } else {
        return key;
      }
    }

    return typeof value === 'string' ? value : key;
  };

  return <LanguageContext.Provider value={{ t }}>{children}</LanguageContext.Provider>;
}
