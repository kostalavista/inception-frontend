import { useState } from 'react';
import { Typography } from '@mui/material';

import { useTranslation } from 'modules/i18n';

import { CloseButton } from '../CloseButton';
import { translation } from './translation';
import { usePointsUpgradeAlertStyles } from './usePointsUpgradeAlertStyles';

export function PointsUpgradeAlert(): JSX.Element | null {
  const { classes } = usePointsUpgradeAlertStyles();
  const { t, keys } = useTranslation(translation);

  const [visible, setVisible] = useState(true);

  const handleClose = () => setVisible(false);

  if (!visible) return null;

  return (
    <div className={classes.root}>
      <div className={classes.content}>
        <Typography>{t(keys.title)}</Typography>

        <Typography className={classes.text}>{t(keys.text)}</Typography>

        <CloseButton className={classes.closeButton} onClick={handleClose} />
      </div>
    </div>
  );
}
