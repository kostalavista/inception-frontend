import { FormEventHandler } from 'react';
import { useFormContext } from 'react-hook-form';
import { Box, Button as MuiButton, Typography } from '@mui/material';

import { ReactComponent as CheckIcon } from 'assets/icons/check-icon.svg';
import { getNativeToken } from 'modules/api';
import { useProviderConnect, useWalletConnectModal } from 'modules/auth';
import { useFinishBridgeModal } from 'modules/bridge/hooks/useFinishBridgeModal';
import { Button } from 'modules/common/components/Button';
import { InfoIconWithTooltip } from 'modules/common/components/InfoIconWithTooltip';
import { LstExternalLink } from 'modules/common/components/LstExternalLink';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';
import { useTranslation } from 'modules/i18n';
import { RestakingLinks } from 'modules/restaking';
import { BonusMark } from 'modules/restaking/components/BonusMark';
import { useHasBonus } from 'modules/restaking/hooks/useHasBonus';

import { useSetRestakeQueryParams } from '../../../../../restaking/components/RestakeForm/hooks/useSetRestakeQueryParams';
import { TBridgeFormValues } from '../../../../types';
import { useBridgeDepositStatus } from '../../../Bridging/hooks/useBridgeDepositStatus';
import { useApproveStatus } from '../../hooks/useApproveStatus';
import { BridgeInput } from '../BridgeInput';
import { BridgeNetworksControl } from '../BridgeNetworksControl';
import { BridgeReceiveInfo } from '../BridgeReceiveInfo';
import { BridgeTxInfo } from '../BridgeTxInfo';
import { translation } from './translation';
import { useBridgeFormStyles } from './useBridgeFormStyles';

interface IBridgeFormProps {
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export function BridgeForm({ onSubmit }: IBridgeFormProps): JSX.Element {
  const { classes, cx } = useBridgeFormStyles();
  const { t, keys } = useTranslation(translation);
  const { isConnected } = useProviderConnect();
  const { handleOpen: handleFinishOpen } = useFinishBridgeModal();
  const { handleOpen: handleWalletConnectOpen } = useWalletConnectModal();

  const {
    watch,
    formState: { isValid },
  } = useFormContext<TBridgeFormValues>();

  const [amount, token, fromChainId, receiver] = watch([
    'amount',
    'token',
    'fromChainId',
    'receiver',
  ]);

  const { isSuccess: isApproveSuccessful, isLoading: isApproveLoading } =
    useApproveStatus({ amount, token });

  const isApprovable = isTokenHomechain(fromChainId, token);

  const tokenName = getTokenNameById(token);
  const nativeToken = getNativeToken(token);

  const hasBonus = useHasBonus(nativeToken);

  const { isLoading: isBridgeDepositLoading } = useBridgeDepositStatus();

  useSetRestakeQueryParams({
    chainId: fromChainId.toString(),
    inceptionToken: token,
  });

  return (
    <form className={classes.root} onSubmit={onSubmit}>
      <Box className={classes.formTitle}>
        <div className={classes.titleToken}>
          <TokenIcon sx={{ fontSize: 48 }} token={token} />

          <Box alignItems="center" display="flex" gap={1}>
            <Typography fontWeight={600} variant="h6">
              {tokenName}
            </Typography>

            <LstExternalLink chainId={fromChainId} token={token} />
          </Box>
        </div>

        <Box alignItems="center" display="flex" gap={0.25}>
          <MuiButton
            className={classes.finishButton}
            onClick={isConnected ? handleFinishOpen : handleWalletConnectOpen}
          >
            {t(keys.finishBridge)}
          </MuiButton>

          <InfoIconWithTooltip>
            {t(keys.finishBridgeTooltip)}
          </InfoIconWithTooltip>
        </Box>
      </Box>

      <Box className={classes.form}>
        {hasBonus && <BonusMark className={classes.mark} />}

        <RestakingLinks
          chainId={fromChainId}
          inceptionToken={token}
          token={nativeToken}
        />

        <div className={cx(classes.inputWrap, classes.inputWrapFirst)}>
          <BridgeInput fromChainId={fromChainId} />
        </div>

        <div className={cx(classes.inputWrap, classes.inputWrapFirst)}>
          <BridgeNetworksControl />
        </div>

        <div className={classes.inputWrap}>
          <BridgeReceiveInfo />
        </div>

        <div className={classes.txInfo}>
          <BridgeTxInfo />
        </div>

        <Box className={classes.buttons}>
          {isApprovable && (
            <Button
              fullWidth
              className={cx({
                [classes.successButton]: isApproveSuccessful && isValid,
              })}
              disabled={
                !isConnected ||
                isApproveSuccessful ||
                isApproveLoading ||
                !isValid
              }
              endIcon={isApproveSuccessful && isValid && <CheckIcon />}
              isLoading={isApproveLoading}
              size="large"
              type="submit"
              variant="contained"
            >
              {t(isApproveSuccessful && isValid ? keys.approved : keys.approve)}
            </Button>
          )}

          <Button
            fullWidth
            disabled={
              !isConnected ||
              !receiver ||
              (isApprovable && !isApproveSuccessful) ||
              !isValid ||
              isBridgeDepositLoading
            }
            size="large"
            type="submit"
            variant="contained"
          >
            {t(keys.send)}
          </Button>
        </Box>
      </Box>
    </form>
  );
}
