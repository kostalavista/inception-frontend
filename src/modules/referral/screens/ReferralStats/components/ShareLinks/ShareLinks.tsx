import { useMemo } from 'react';
import { Box, BoxProps, Typography } from '@mui/material';

import { ReactComponent as TelegramIcon } from 'assets/icons/telegram.svg';
import { ReactComponent as TwitterIcon } from 'assets/icons/twitter.svg';
import { useTranslation } from 'modules/i18n';
import { useReferralLink } from 'modules/referral/hooks/useReferralLink';

import { Link } from './Link';
import { translation } from './translation';
import { useShareLinksStyles } from './useShareLinksStyles';

export function ShareLinks({ className, ...restProps }: BoxProps): JSX.Element {
  const { classes, cx } = useShareLinksStyles();
  const { t, keys } = useTranslation(translation);
  const link = useReferralLink();

  const telegramLink = useMemo(
    () => `https://t.me/share/url?url=${link}`,
    [link],
  );
  const twitterLink = useMemo(
    () => `https://twitter.com/intent/tweet?text=${link}`,
    [link],
  );

  return (
    <Box className={cx(classes.root, className)} {...restProps}>
      <Typography fontWeight={600}>{t(keys.title)}</Typography>

      <Box className={classes.links}>
        <Link
          href={telegramLink}
          icon={<TelegramIcon className={classes.icon} />}
          text={t(keys.telegram)}
        />

        <Link
          href={twitterLink}
          icon={<TwitterIcon className={classes.icon} />}
          text={t(keys.twitter)}
        />
      </Box>
    </Box>
  );
}
