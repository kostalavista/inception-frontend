import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useFooterRightsStyles } from './useFooterRightsStyles';

const currentYear = new Date().getFullYear();
const EMAIL = 'inception@inceptionlrt.com';

export function FooterRights(): JSX.Element {
  const { classes } = useFooterRightsStyles();
  const { t, keys } = useTranslation(translation);
  const project = t('project-name');

  return (
    <div className={classes.root}>
      <span>{t(keys.rights, { year: currentYear, project })}</span>

      <i className={classes.divider} />

      <a
        className={classes.emailLink}
        href={`mailto:${EMAIL}?subject=${project}-app`}
        rel="noreferrer"
        target="_blank"
      >
        {EMAIL}
      </a>
    </div>
  );
}
