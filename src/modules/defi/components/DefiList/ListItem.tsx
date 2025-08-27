import { ReactNode } from 'react';
import { Skeleton } from '@mui/material';
import BigNumber from 'bignumber.js';

import { ITokenPoint } from 'modules/api';
import { PointsChip } from 'modules/common/components/PointsChip';
import { DECIMAL_PLACES_SHORT } from 'modules/common/const';
import { featureConfig } from 'modules/common/featureConfig';
import { TTokenType } from 'modules/common/types';
import { useTranslation } from 'modules/i18n';
import { useIsMDUp } from 'modules/themes';

import { PointsCell } from '../PointsCell';
import { ItemCell } from './ItemCell';
import { translation } from './translation';
import { useDefiListStyles } from './useDefiListStyles';

interface IListItemProps {
  assetSlot: ReactNode;
  type: TTokenType;
  protocolsSlot: ReactNode;
  networksSlot: ReactNode;
  tvl?: BigNumber;
  apr?: BigNumber;
  points?: ITokenPoint[];
  buttonSlot?: ReactNode;
  lrtSlot?: ReactNode;
  lstSlot?: ReactNode;
  isLoading?: boolean;
}

export function ListItem({
  assetSlot,
  tvl,
  apr,
  type,
  protocolsSlot,
  points = [],
  networksSlot,
  buttonSlot,
  lrtSlot,
  lstSlot,
  isLoading,
}: IListItemProps): JSX.Element {
  const { classes, cx } = useDefiListStyles();
  const { t, keys } = useTranslation(translation);

  const isMDUp = useIsMDUp();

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
    <div
      className={cx(classes.item, classes.listItem, {
        [classes.itemWithStat]: featureConfig.isDeFiStatEnabled,
      })}
    >
      {!isMDUp && assetSlot}

      {isMDUp && <ItemCell label={t(keys.pool)}>{assetSlot}</ItemCell>}

      <ItemCell label={t(keys.protocol)}>{protocolsSlot}</ItemCell>

      <ItemCell label={t(keys.lrt)}>{lrtSlot}</ItemCell>

      <ItemCell label={t(keys.lst)}>{lstSlot}</ItemCell>

      <ItemCell label={t(keys.type)}>{type}</ItemCell>

      <ItemCell label={t(keys.network)}>{networksSlot}</ItemCell>

      {featureConfig.isDeFiStatEnabled && (
        <>
          <ItemCell label={t(keys.tvl)}>
            {isLoading ? <Skeleton width={70} /> : tvlText}
          </ItemCell>

          <ItemCell label={t(keys.apr)}>
            {isLoading ? <Skeleton width={40} /> : aprText}
          </ItemCell>
        </>
      )}

      <ItemCell label={t(keys.points)}>
        {points.length ? (
          <PointsCell detailed maxVisible={2} points={points} />
        ) : (
          <PointsChip total={t(keys.comingSoon)} />
        )}
      </ItemCell>

      <div>{buttonSlot}</div>
    </div>
  );
}
