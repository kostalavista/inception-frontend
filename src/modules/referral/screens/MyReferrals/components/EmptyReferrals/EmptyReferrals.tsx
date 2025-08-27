import { Button } from '@mui/material';

import { EmptyState } from 'modules/common/components/EmptyState';
import { useTranslation } from 'modules/i18n';

import { CopyReferralLinkButton } from '../CopyReferralLinkButton';
import { translation } from './translation';
import { useEmptyReferralsStyles } from './useEmptyReferralsStyles';

interface IEmptyReferralsProps {
  isConnected: boolean;
  onConnect: () => void;
}

export function EmptyReferrals({
  isConnected,
  onConnect,
}: IEmptyReferralsProps): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useEmptyReferralsStyles();

  return (
    <EmptyState
      buttonSlot={
        isConnected ? (
          <CopyReferralLinkButton
            fullWidth
            className={classes.button}
            variant="contained"
          />
        ) : (
          <Button
            fullWidth
            className={classes.button}
            variant="contained"
            onClick={onConnect}
          >
            {t(keys.connectBtn)}
          </Button>
        )
      }
      className={classes.root}
      title={isConnected ? t(keys.empty) : t(keys.connect)}
    />
  );
}
