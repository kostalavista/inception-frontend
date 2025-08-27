import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box, Divider, SelectChangeEvent, Typography } from '@mui/material';

import { BRIDGE_NOT_FOUND_ERROR, BRIDGE_WRONG_EVENT_ERROR } from 'modules/api';
import { useGetBridgeDepositTxDataQuery } from 'modules/bridge/actions/getBridgeDepositTxData';
import { bridgeRouteConfig } from 'modules/bridge/getBridgeRoutes';
import { useFinishBridgeModal } from 'modules/bridge/hooks/useFinishBridgeModal';
import { Button } from 'modules/common/components/Button';
import { Modal } from 'modules/common/components/Modal';
import { SelectNetworkWithSearch } from 'modules/common/components/SelectWithSearch';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { getEthConfig } from 'modules/common/ethConfig';
import { useTranslation } from 'modules/i18n';

import { TxData } from '../TxData';
import { TxInput } from '../TxInput';
import { translation } from './translation';
import { useFinishBridgeModalStyles } from './useFinishBridgeModalStyles';

const availableChains = Object.keys(getEthConfig()).map(
  Number,
) as EEthereumNetworkId[];

export function FinishBridgeModal(): JSX.Element {
  const { isOpened, handleClose } = useFinishBridgeModal();
  const { t, keys } = useTranslation(translation);
  const { classes } = useFinishBridgeModalStyles();
  const navigate = useNavigate();

  const [txHash, setTxHash] = useState('');
  const [chainId, setChainId] = useState(ETH_NETWORK_BY_ENV);

  const handleNetworkChange = (e: SelectChangeEvent<EEthereumNetworkId>) => {
    const value = e.target.value as EEthereumNetworkId;

    setChainId(value);
  };

  const { data: txData, isFetching: isTxLoading } =
    useGetBridgeDepositTxDataQuery(
      { chainId, txHash },
      { skip: !(chainId && txHash) },
    );

  const hasTxData = chainId && txHash && !isTxLoading && txData;

  const hasError = hasTxData && 'error' in txData;

  const hasValidDeposit = hasTxData && !('error' in txData);

  const error = useMemo(() => {
    if (!hasError) {
      return '';
    }

    switch (txData.error) {
      case BRIDGE_NOT_FOUND_ERROR:
        return t(keys.notFound);
      case BRIDGE_WRONG_EVENT_ERROR:
        return t(keys.invalid);
      default:
        return '';
    }
  }, [hasError, txData, t, keys]);

  const finish = () => {
    if (!hasValidDeposit) return;

    const path = bridgeRouteConfig.bridging.generatePath({
      fromChainId: chainId.toString(),
      toChainId: txData.destinationChain.toString(),
      amount: txData.amount.toFormat(),
      inceptionToken: txData.token,
      sender: txData.sender,
      receiver: txData.receiver,
      tx: txHash,
    });

    navigate(path);

    handleClose();
  };

  return (
    <Modal
      isHiddenCloseBtn
      classes={{ paper: classes.paper }}
      open={isOpened}
      onClose={handleClose}
    >
      <div className={classes.content}>
        <div className={classes.title}>{t(keys.title)}</div>

        <Typography color="grey.700" fontSize={14} mb={3} textAlign="center">
          {t(keys.text)}
        </Typography>

        <Divider className={classes.divider} />

        <div className={classes.inputWrap}>
          <div className={classes.label}>{t(keys.selectNetwork)}</div>

          <Box mb={2}>
            <SelectNetworkWithSearch
              items={availableChains}
              value={chainId}
              onChange={handleNetworkChange}
            />
          </Box>

          <TxInput validationText={error} value={txHash} onChange={setTxHash} />

          <div className={classes.notification}>{t(keys.notification)}</div>
        </div>

        {hasValidDeposit && (
          <TxData
            amount={txData.amount}
            fromChainId={chainId}
            toChainId={txData.destinationChain}
            token={txData.token}
          />
        )}

        <Button
          fullWidth
          disabled={!hasValidDeposit}
          isLoading={isTxLoading}
          size="large"
          variant="contained"
          onClick={finish}
        >
          {t(keys.finish)}
        </Button>
      </div>
    </Modal>
  );
}
