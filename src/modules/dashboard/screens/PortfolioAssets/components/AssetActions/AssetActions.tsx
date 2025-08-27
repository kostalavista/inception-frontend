import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box, Skeleton } from '@mui/material';

import { TInceptionToken } from 'modules/api';
import { bridgeRouteConfig } from 'modules/bridge';
import { getRestakingTokenNetworks } from 'modules/common/utils/getTokenNetworks';
import { useTranslation } from 'modules/i18n';

import { useHasAssetDeFiPool } from '../../hooks/useHasAssetDeFiPool';
import { AssetActionButton } from '../AssetActionButton';
import { AssetActionsMenu } from '../AssetActionsMenu';
import { BoostButton } from '../BoostButton';
import { translation } from './translation';

interface IAssetsActionsProps {
  token: TInceptionToken;
  chainId: EEthereumNetworkId;
  restakeLink: string;
}

export function AssetActions({
  token,
  chainId,
  restakeLink,
}: IAssetsActionsProps): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { hasPool, isLoading: isPoolLoading } = useHasAssetDeFiPool(
    chainId,
    token,
  );

  const restakingChains = getRestakingTokenNetworks(token);

  const isRestakingChain = restakingChains.includes(chainId);

  if (isPoolLoading) {
    return <Skeleton height={52} variant="rounded" />;
  }

  if (hasPool) {
    return (
      <Box alignItems="center" display="flex" gap={0.5}>
        <BoostButton chainId={chainId} token={token} />

        <AssetActionsMenu>
          <AssetActionButton
            color="primary"
            to={bridgeRouteConfig.bridge.generatePath({
              inceptionToken: token,
              fromChainId: chainId.toString(),
            })}
          >
            {t(keys.bridge)}
          </AssetActionButton>

          {isRestakingChain && (
            <AssetActionButton color="secondary" to={restakeLink}>
              {t(keys.manage)}
            </AssetActionButton>
          )}
        </AssetActionsMenu>
      </Box>
    );
  }

  if (isRestakingChain) {
    return (
      <Box alignItems="center" display="flex" gap={0.5}>
        <AssetActionButton color="secondary" to={restakeLink}>
          {t(keys.manage)}
        </AssetActionButton>

        <AssetActionsMenu>
          <AssetActionButton
            color="primary"
            to={bridgeRouteConfig.bridge.generatePath({
              inceptionToken: token,
              fromChainId: chainId.toString(),
            })}
          >
            {t(keys.bridge)}
          </AssetActionButton>
        </AssetActionsMenu>
      </Box>
    );
  }

  return (
    <AssetActionButton
      color="secondary"
      to={bridgeRouteConfig.bridge.generatePath({
        inceptionToken: token,
        fromChainId: chainId.toString(),
      })}
    >
      {t(keys.bridge)}
    </AssetActionButton>
  );
}
