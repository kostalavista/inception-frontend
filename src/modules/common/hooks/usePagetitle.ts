import { useEffect } from 'react';

import { Locale, useTranslation } from 'modules/i18n';

const translation = {
  [Locale.en]: {
    projectNameWithTitle: '{projectName} | {pageTitle}',
  },
};

interface IUsePageTitleProps {
  pageTitle?: string;
}

export const usePageTitle = ({ pageTitle }: IUsePageTitleProps): void => {
  const { t, keys } = useTranslation(translation);

  useEffect(() => {
    if (!pageTitle) {
      return;
    }

    const projectName = t('project-name');

    const title = pageTitle
      ? t(keys.projectNameWithTitle, { projectName, pageTitle })
      : projectName;

    document.title = title;
  }, [keys.projectNameWithTitle, pageTitle, t]);
};
