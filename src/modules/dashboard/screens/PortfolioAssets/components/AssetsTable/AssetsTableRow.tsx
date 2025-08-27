import React from 'react';
import { EEthereumNetworkId } from '@ankr.com/provider';

import { getNativeToken, TInceptionToken } from 'modules/api';
import { APRTooltip } from 'modules/common/components/APRTooltip';
import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { TokenInfo } from 'modules/common/screens/TokenInfo';
import { getChainTitleById } from 'modules/common/utils/getChainTitleById';
import { useTranslation } from 'modules/i18n';

import { AssetActions } from '../AssetActions';
import { AssetLogoWithInfo } from '../AssetLogoWithInfo';
import { AssetsTableItem } from './AssetsTableItem';
import { AssetsTableItemContent } from './AssetsTableItemContent';
import { useAssetTableRow } from './hooks/useAssetTableRow';
import { translation } from './translation';

interface IAssetsTableRowProps {
  token: TInceptionToken;
  chainId: EEthereumNetworkId;
}

export function AssetsTableRow({
  token,
  chainId,
}: IAssetsTableRowProps): JSX.Element | null {
  const { keys, t } = useTranslation(translation);

  const { apr, balance, tokenPriceUsd, restakeLink, isLoading } =
    useAssetTableRow({
      token,
      chainId,
    });

  const nativeToken = getNativeToken(token);

  const isBalancePositive = !balance.isZero();

  if (!isBalancePositive) {
    return null;
  }

  return (
    <AssetsTableItem
      actionSlot={
        <AssetActions
          chainId={chainId}
          restakeLink={restakeLink}
          token={token}
        />
      }
      tokenSlot={
        <AssetsTableItemContent
          apr={apr}
          aprTooltipSlot={<APRTooltip is7dAPR token={nativeToken} />}
          balance={balance}
          isLoading={isLoading}
          logoSlot={
            <AssetLogoWithInfo
              chainIconSlot={<NetworkIcon chainId={chainId} />}
              fullTitle={t(keys.restakedTokenFullTitle, {
                token: nativeToken,
              })}
              iconSlot={<TokenIcon token={token} />}
              menuSlot={<TokenInfo chainId={chainId} token={token} />}
              tokenName={t(keys.tokenName, {
                token,
                network: getChainTitleById(chainId),
              })}
            />
          }
          tokenPriceUsd={tokenPriceUsd}
        />
      }
    />
  );
}
