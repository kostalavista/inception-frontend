import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box } from '@mui/material';

import { ReactComponent as ArrowRightIcon } from 'assets/icons/arrow-right.svg';
import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { getChainTitleById } from 'modules/common/utils/getChainTitleById';

import { useNetworkDirectionStyles } from './useNetworkDirectionStyles';

interface INetworkDirectionProps {
  fromChainId: EEthereumNetworkId;
  toChainId: EEthereumNetworkId;
}

export function NetworkDirection({
  fromChainId,
  toChainId,
}: INetworkDirectionProps): JSX.Element {
  const { classes } = useNetworkDirectionStyles();

  return (
    <div className={classes.root}>
      <div className={classes.item}>
        <NetworkIcon chainId={fromChainId} sx={{ width: 24, height: 24 }} />

        <div className={classes.text}>{getChainTitleById(fromChainId)}</div>
      </div>

      <Box component={ArrowRightIcon} />

      <div className={classes.item}>
        <NetworkIcon chainId={toChainId} sx={{ width: 24, height: 24 }} />

        <div className={classes.text}>{getChainTitleById(toChainId)}</div>
      </div>
    </div>
  );
}
