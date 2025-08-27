import { Box, BoxProps } from '@mui/material';

import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useComingSoonBadgeStyles } from './useComingSoonBadgeStyles';

export function ComingSoonBadge({
  className,
  ...props
}: BoxProps): JSX.Element {
  const { classes, cx } = useComingSoonBadgeStyles();
  const { t, keys } = useTranslation(translation);

  return (
    <Box className={cx(classes.root, className)} {...props}>
      {t(keys.label)}
    </Box>
  );
}
