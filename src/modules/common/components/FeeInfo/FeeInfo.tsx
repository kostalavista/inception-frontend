import { Box, Skeleton, SxProps } from '@mui/material';
import BigNumber from 'bignumber.js';

import { InfoIconWithTooltip } from 'modules/common/components/InfoIconWithTooltip';
import {
  DECIMAL_PLACES,
  DECIMAL_PLACES_LONG,
  ZERO,
} from 'modules/common/const';
import { t } from 'modules/i18n';

import { useFeeInfoStyles } from './useFeeInfoStyles';

interface IFeeInfoProps {
  amount?: BigNumber;
  label: string;
  tooltip?: string;
  token: string;
  isLoading?: boolean;
  sx?: SxProps;
}

export function FeeInfo({
  amount = ZERO,
  label,
  tooltip,
  token,
  isLoading = false,
  sx,
}: IFeeInfoProps): JSX.Element {
  const { classes } = useFeeInfoStyles();

  const shortAmount = amount.decimalPlaces(DECIMAL_PLACES);

  const conditionalAmount = shortAmount.isZero()
    ? amount.decimalPlaces(DECIMAL_PLACES_LONG)
    : shortAmount;

  return (
    <Box className={classes.root} sx={sx}>
      <div className={classes.label}>
        {label}

        {tooltip && (
          <InfoIconWithTooltip sx={{ color: 'text.secondary' }}>
            {tooltip}
          </InfoIconWithTooltip>
        )}
      </div>

      {isLoading ? (
        <Skeleton width={40} />
      ) : (
        <span title={amount.toFormat()}>
          {t('unit.~token-value', {
            token,
            value: conditionalAmount.toFormat(),
          })}
        </span>
      )}
    </Box>
  );
}
