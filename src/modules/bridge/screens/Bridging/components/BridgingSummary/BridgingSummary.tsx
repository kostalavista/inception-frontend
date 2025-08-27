import { useSelector } from 'react-redux';
import BigNumber from 'bignumber.js';

import { AddressDirection } from 'modules/bridge/components/AddressDirection';
import { NetworkDirection } from 'modules/bridge/components/NetworkDirection/NetworkDirection';
import { selectBridge } from 'modules/bridge/store/bridge';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { DECIMAL_PLACES } from 'modules/common/const';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useBridgingGroupStyles } from './useBridgingSummaryStyles';

export function BridgingSummary(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { token, amount, fromChainId, toChainId, sender, receiver } =
    useSelector(selectBridge);
  const { classes } = useBridgingGroupStyles();

  const tokenName = getTokenNameById(token);

  const amountText = new BigNumber(amount || '0')
    .decimalPlaces(DECIMAL_PLACES)
    .toFormat();

  return (
    <div className={classes.root}>
      <div className={classes.item}>
        <div>{t(keys.amount)}</div>

        <div className={classes.amountWrap}>
          <div className={classes.amount}>{amountText}</div>

          <div className={classes.asset}>
            <TokenIcon sx={{ width: 24, height: 24 }} token={token} />

            {tokenName}
          </div>
        </div>
      </div>

      <div className={classes.item}>
        {t(keys.networks)}

        <NetworkDirection fromChainId={fromChainId} toChainId={toChainId} />
      </div>

      <div className={classes.item}>
        {t(keys.addresses)}

        <AddressDirection receiver={receiver} sender={sender} />
      </div>
    </div>
  );
}
