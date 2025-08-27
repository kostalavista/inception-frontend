import { Paper, Typography } from '@mui/material';

import { Button } from 'modules/common/components/Button';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useNotConnectedStyles } from './useNotConnectedStyles';

interface INotConnectedProps {
  onConnectClick: () => void;
}

export function NotConnected({
  onConnectClick,
}: INotConnectedProps): JSX.Element {
  const { classes } = useNotConnectedStyles();
  const { t, keys } = useTranslation(translation);

  return (
    <Paper className={classes.root}>
      <Typography className={classes.title} variant="h1">
        {t(keys.pageTitle)}
      </Typography>

      <Button
        className={classes.btn}
        size="large"
        variant="contained"
        onClick={onConnectClick}
      >
        {t(keys.btn)}
      </Button>
    </Paper>
  );
}
