import { Chip } from '@mui/material';

import { ReactComponent as InceptionWhiteLogo } from 'assets/icons/inception-white-logo.svg';
import { useTranslation } from 'modules/i18n';
import { REFERRAL_SHARE_PERCENT } from 'modules/referral/const';

import { translation } from './translation';
import { useEarnMessageStyles } from './useEarnMessageStyles';

export function EarnMessage(): JSX.Element {
  const { classes } = useEarnMessageStyles();
  const { t, keys } = useTranslation(translation);

  return (
    <Chip
      avatar={<InceptionWhiteLogo className={classes.icon} />}
      classes={{
        root: classes.root,
        label: classes.label,
      }}
      label={t(keys.text, { percent: REFERRAL_SHARE_PERCENT * 100 })}
    />
  );
}
