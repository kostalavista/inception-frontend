import React from 'react';

import { getInceptionToken, IHistoryEvent, TTokenToRestake } from 'modules/api';
import { useTranslation } from 'modules/i18n';

import { AssetHistoryRow } from './AssetHistoryRow';
import { AssetHistoryRowSkeleton } from './AssetHistoryRowSkeleton';
import { translation } from './translation';
import { useAssetHistoryStyles } from './useAssetHistoryStyles';

interface IHistory extends IHistoryEvent {
  isPending: boolean;
}

interface IAssetHistoryProps {
  token: TTokenToRestake;
  history: IHistory[];
  isLoading: boolean;
}

export function AssetHistory({
  token,
  history,
  isLoading,
}: IAssetHistoryProps): JSX.Element {
  const { classes } = useAssetHistoryStyles();
  const { keys, t } = useTranslation(translation);

  return (
    <table className={classes.table}>
      <thead className={classes.tableHead}>
        <tr className={classes.row}>
          <td className={classes.headCell}>{t(keys.amount)}</td>

          <td className={classes.headCell}>{t(keys.txId)}</td>

          <td className={classes.headCell}>{t(keys.date)}</td>

          <td className={classes.headCell}>{t(keys.status)}</td>
        </tr>
      </thead>

      <tbody className={classes.tableBody}>
        {(isLoading || !history.length) && <AssetHistoryRowSkeleton />}

        {history.map(({ date, amounts, txHash, isPending }) => (
          <AssetHistoryRow
            key={txHash}
            date={date}
            isLoading={isLoading}
            isPending={isPending}
            receiveAmount={amounts.nativeAmount}
            receiveToken={token}
            tx={txHash}
            unstakeAmount={amounts.inceptionAmount}
            unstakeToken={getInceptionToken(token)}
          />
        ))}
      </tbody>
    </table>
  );
}
