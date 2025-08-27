import { isValidNetwork } from 'modules/api';
import {
  SWITCH_CACHE_KEY,
  useProviderConnect,
  useSwitchNetworkMutation,
} from 'modules/auth';
import { Button } from 'modules/common/components/Button';
import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useNetworkStyles } from './useNetworkStyles';

export function Network(): JSX.Element | null {
  const { keys, t } = useTranslation(translation);
  const { classes } = useNetworkStyles();
  const { isConnected, chainId } = useProviderConnect();

  const [switchNetwork, { isLoading }] = useSwitchNetworkMutation({
    fixedCacheKey: SWITCH_CACHE_KEY,
  });

  const isActualNetwork = !!chainId && isValidNetwork(chainId);

  const handleSwitchNetwork = () => {
    void switchNetwork(ETH_NETWORK_BY_ENV);
  };

  if (!isConnected) {
    return null;
  }

  return (
    <Button
      fullWidth
      classes={{ disabled: classes.disabled }}
      className={classes.root}
      color="secondary"
      disabled={isLoading || isActualNetwork}
      isLoading={isLoading}
      startIcon={
        isActualNetwork ? (
          <NetworkIcon chainId={chainId} className={classes.icon} />
        ) : undefined
      }
      variant="contained"
      onClick={isActualNetwork ? undefined : handleSwitchNetwork}
    >
      {t(isActualNetwork ? `chains.${chainId}` : keys.wrongNetwork)}
    </Button>
  );
}
