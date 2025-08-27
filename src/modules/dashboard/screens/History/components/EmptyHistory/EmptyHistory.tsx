import { Button } from '@mui/material';

import { EmptyState } from 'modules/common/components/EmptyState';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';

interface IEmptyHistoryProps {
  isConnected: boolean;
  isLoading: boolean;
  onConnectClick: () => void;
}

export function EmptyHistory({
  isConnected,
  isLoading,
  onConnectClick,
}: IEmptyHistoryProps): JSX.Element {
  const { keys, t } = useTranslation(translation);

  if (isConnected) {
    return <EmptyState isLoading={isLoading} title={t(keys.connected.title)} />;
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
