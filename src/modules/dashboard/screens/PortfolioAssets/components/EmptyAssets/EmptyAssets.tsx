import { Link } from 'react-router-dom';
import { Button } from '@mui/material';

import { EmptyState } from 'modules/common/components/EmptyState';
import { useTranslation } from 'modules/i18n';
import { restakingRouteConfig } from 'modules/restaking';

import { translation } from './translation';

interface IEmptyAssetsProps {
  isConnected?: boolean;
  isLoading?: boolean;
  onConnectClick: () => void;
}

export function EmptyAssets({
  isConnected,
  isLoading,
  onConnectClick,
}: IEmptyAssetsProps): JSX.Element {
  const { keys, t } = useTranslation(translation);

  if (isConnected) {
    return (
      <EmptyState
        buttonSlot={
          <Button
            fullWidth
            component={Link}
            sx={{ fontSize: 18 }}
            to={restakingRouteConfig.restaking.generatePath()}
            variant="contained"
          >
            {t(keys.connected.btn)}
          </Button>
        }
        isLoading={isLoading}
        text={t(keys.connected.text)}
        title={t(keys.connected.title)}
      />
    );
  }

  return (
    <EmptyState
      buttonSlot={
        <Button
          fullWidth
          sx={{ borderRadius: 30 }}
          variant="contained"
          onClick={onConnectClick}
        >
          {t(keys.notConnected.btn)}
        </Button>
      }
      isLoading={isLoading}
      title={t(keys.notConnected.title)}
    />
  );
}
