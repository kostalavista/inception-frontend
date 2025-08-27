import { DECIMAL_PLACES } from '@ankr.com/common/src/utils/const';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box, BoxProps } from '@mui/material';
import BigNumber from 'bignumber.js';

import { TInceptionToken } from 'modules/api';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { useTranslation } from 'modules/i18n';

import { NetworkDirection } from '../NetworkDirection';
import { translation } from './translation';
import { useTxDataStyles } from './useTxDataStyles';

interface ITxDataProps extends BoxProps {
  fromChainId: EEthereumNetworkId;
  toChainId: EEthereumNetworkId;
  token: TInceptionToken;
  amount: BigNumber;
}

export function TxData({
  fromChainId,
  toChainId,
  token,
  amount,
  className,
  ...boxProps
}: ITxDataProps): JSX.Element {
  const { classes, cx } = useTxDataStyles();
  const { t, keys } = useTranslation(translation);

  return (
    <Box className={cx(classes.root, className)} {...boxProps}>
      <Box className={cx(classes.item)}>
        <div>{t(keys.amount)}</div>

        <div className={classes.valueWrap}>
          <div className={classes.amountWrap}>
            <TokenIcon sx={{ width: 24, height: 24 }} token={token} />

            <div className={classes.value}>
              {amount.decimalPlaces(DECIMAL_PLACES).toFormat()}
            </div>
          </div>

          {getTokenNameById(token)}
        </div>
      </Box>

      <Box className={classes.item}>
        <div className={classes.network}>{t(keys.networks)}</div>

        <div className={classes.valueWrap}>
          <TokenIcon
            className={classes.icon}
            sx={{ width: 24, height: 24 }}
            token={token}
          />

          <NetworkDirection fromChainId={fromChainId} toChainId={toChainId} />
        </div>
      </Box>
    </Box>
  );
}
