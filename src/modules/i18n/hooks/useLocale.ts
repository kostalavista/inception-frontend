import { useMemo } from 'react';
import { useSelector } from 'react-redux';

import { selectI18nLocale } from '../i18nSlice';
import { Locale } from '../types';

interface IUseLocale {
  locale: Locale;
  languageCode: string;
}

export function useLocale(): IUseLocale {
  const locale = useSelector(selectI18nLocale);
  const languageCode: string = useMemo(() => locale.substring(0, 2), [locale]);

  return {
    locale,
    languageCode,
  };
}
