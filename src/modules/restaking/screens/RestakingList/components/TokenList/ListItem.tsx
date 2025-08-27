import { ReactNode } from 'react';
import { Box, Link, Skeleton, Typography } from '@mui/material';
import BigNumber from 'bignumber.js';

import { ReactComponent as ExternalLinkIcon } from 'assets/icons/external-link-icon.svg';
import {
  getInceptionToken,
  getTokenAddress,
  TTokenToRestake,
} from 'modules/api';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { DECIMAL_PLACES_SHORT, ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { TTokenType } from 'modules/common/types';
import { getTokenTypeName } from 'modules/common/utils/getTokenTypeName';
import { getTxLinkByNetwork } from 'modules/common/utils/getTxLinkByNetwork';
import { useTranslation } from 'modules/i18n';
import { BonusMark } from 'modules/restaking/components/BonusMark';
import { useHasBonus } from 'modules/restaking/hooks/useHasBonus';
import { useIsMDUp } from 'modules/themes';

import { ItemCell } from './ItemCell';
import { translation } from './translation';
import { useTokenListStyles } from './useTokenListStyles';

interface IListItemProps {
  token: TTokenToRestake;
  buttonSlot: ReactNode;
  type: TTokenType;
  protocolsSlot: ReactNode;
  networksSlot: ReactNode;
  tvl?: BigNumber;
  apr?: BigNumber;
  pointsSlot?: ReactNode;
  isLoading?: boolean;
}

export function ListItem({
  token,
  tvl,
  apr,
  type,
  protocolsSlot,
  pointsSlot,
  buttonSlot,
  networksSlot,
  isLoading,
}: IListItemProps): JSX.Element {
  const { classes, cx } = useTokenListStyles();
  const { t, keys } = useTranslation(translation);

  const inceptionToken = getInceptionToken(token);

  const hasBonuses = useHasBonus(token);

  const isMDUp = useIsMDUp();

  const tokenAddress = getTokenAddress(ETH_NETWORK_BY_ENV, inceptionToken);

  const explorerLink = getTxLinkByNetwork(
    tokenAddress,
    ETH_NETWORK_BY_ENV,
    'token',
  );

  const aprText =
    apr && !apr.isZero()
      ? t('unit.percentage-value', {
          value: apr.decimalPlaces(DECIMAL_PLACES_SHORT).toFormat(),
        })
      : '--';

  const tvlText =
    tvl && !tvl.isZero()
      ? new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          currencyDisplay: 'narrowSymbol',
          maximumFractionDigits: 1,
          notation: 'compact',
        }).format(tvl.toNumber())
      : '--';

  return (
    <div className={cx(classes.item, classes.listItem)}>
      {hasBonuses && <BonusMark className={classes.mark} />}

      {!isMDUp && (
        <Box alignItems="center" display="flex" gap={1}>
          <TokenIcon className={classes.tokenIconBig} token={inceptionToken} />

          <Typography fontSize={20} fontWeight={600}>
            {inceptionToken}
          </Typography>

          {explorerLink && (
            <Box
              alignItems="center"
              component={Link}
              display="flex"
              gap={0.5}
              href={explorerLink}
              rel="noreferrer"
              target="_blank"
              underline="hover"
            >
              <Typography fontSize={12}>{t(keys.etherscan)}</Typography>

              <Box
                component={ExternalLinkIcon}
                sx={{
                  width: 10,
                  height: 10,
                  color: t => t.palette.text.secondary,
                }}
              />
            </Box>
          )}
        </Box>
      )}

      {isMDUp && (
        <ItemCell label={t(keys.lrt)}>
          <Box alignItems="center" display="flex" gap={1}>
            <TokenIcon className={classes.tokenIcon} token={inceptionToken} />

            <span>{inceptionToken}</span>
          </Box>
        </ItemCell>
      )}

      <ItemCell label={t(keys.lst)}>
        <Box alignItems="center" display="flex" gap={1}>
          <TokenIcon className={classes.tokenIcon} token={token} />

          <span>{token}</span>
        </Box>
      </ItemCell>

      <ItemCell isCenter label={t(keys.protocol)}>
        {protocolsSlot}
      </ItemCell>

      <ItemCell label={t(keys.type)}>{getTokenTypeName(type)}</ItemCell>

      <ItemCell label={t(keys.network)}>{networksSlot}</ItemCell>

      <ItemCell label={t(keys.tvl)}>
        {isLoading ? <Skeleton width={70} /> : tvlText}
      </ItemCell>

      <ItemCell label={t(keys.apr)}>
        {isLoading ? <Skeleton width={40} /> : aprText}
      </ItemCell>

      <ItemCell label={t(keys.points)}>
        {isLoading ? <Skeleton width={100} /> : pointsSlot || <span>--</span>}
      </ItemCell>

      <div>{buttonSlot}</div>
    </div>
  );
}
