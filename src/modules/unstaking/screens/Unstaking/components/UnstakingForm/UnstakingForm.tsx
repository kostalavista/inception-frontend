import { FormProvider } from 'react-hook-form';
import { Box, Typography } from '@mui/material';

import { ReactComponent as AlertIcon } from 'assets/icons/alert.svg';
import { ReactComponent as ArrowDownIcon } from 'assets/icons/arrow-down.svg';
import { getNativeToken } from 'modules/api';
import { useProviderConnect, useWalletConnectModal } from 'modules/auth';
import { Button } from 'modules/common/components/Button';
import { LstExternalLink } from 'modules/common/components/LstExternalLink';
import { Quote } from 'modules/common/components/Quote';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';
import { useTranslation } from 'modules/i18n';
import { RestakingLinks } from 'modules/restaking';
import { BonusMark } from 'modules/restaking/components/BonusMark';
import { useSetRestakeQueryParams } from 'modules/restaking/components/RestakeForm/hooks/useSetRestakeQueryParams';
import { useHasBonus } from 'modules/restaking/hooks/useHasBonus';

import { useUnstakingForm } from '../../hooks/useUnstakingForm';
import { InstantUnstake } from '../InstantUnstake';
import { ReceiveInfo } from '../ReceiveInfo';
import { TotalInfo } from '../TotalInfo';
import { UnstakingMethod } from '../UnstakingMethod';
import { UnstakingTargetForm } from '../UnstakingTargetForm';
import { useFlashUnstakeCommission } from './hooks/useFlashUnstakeCommission';
import { useUnstakingFee } from './hooks/useUnstakingFee';
import { useUnstakingTotal } from './hooks/useUnstakingTotal';
import { translation } from './translation';
import { useUnstakingFormStyles } from './useUnstakingFormStyles';

export function UnstakingForm(): JSX.Element {
  const { classes } = useUnstakingFormStyles();
  const { t, keys } = useTranslation(translation);

  const { isConnected } = useProviderConnect();
  const { handleOpen } = useWalletConnectModal();

  const {
    form,
    isSubmitting,
    onSubmit,
    flashCapacity,
    isFlashCapacityLoading,
    isFlashCapacityInsufficient,
  } = useUnstakingForm();

  const [amountValue, token, unstakingMethod, fromChainId] = form.watch([
    'amount',
    'token',
    'method',
    'fromChainId',
  ]);

  const isHomechain = isTokenHomechain(fromChainId, token);

  const { isLoading: isFeeLoading, feeAmount } = useUnstakingFee({
    token,
    method: unstakingMethod,
    amount: amountValue,
    flashCapacity,
    chainId: fromChainId,
  });

  const { commission, isLoading: isCommissionLoading } =
    useFlashUnstakeCommission({
      token,
      method: unstakingMethod,
      amount: amountValue,
      flashCapacity,
      chainId: fromChainId,
    });

  const { isRatioLoading, receiveAmount, ratioText } = useUnstakingTotal({
    amount: amountValue,
    token,
  });

  const tokenName = getTokenNameById(token);
  const nativeToken = getNativeToken(token);

  const hasBonus = useHasBonus(nativeToken);

  useSetRestakeQueryParams({
    chainId: fromChainId.toString(),
    inceptionToken: token,
  });

  return (
    <FormProvider {...form}>
      <form className={classes.root} onSubmit={onSubmit}>
        <Box className={classes.formTitle}>
          <TokenIcon sx={{ fontSize: 48 }} token={token} />

          <Box alignItems="center" display="flex" gap={1}>
            <Typography fontWeight={600} variant="h6">
              {tokenName}
            </Typography>

            <LstExternalLink token={token} />
          </Box>
        </Box>

        <Box className={classes.form}>
          {hasBonus && <BonusMark className={classes.mark} />}

          <RestakingLinks chainId={fromChainId} token={nativeToken} />

          <UnstakingTargetForm isDisabled={isSubmitting} />

          <Box className={classes.decoration} component={ArrowDownIcon} />

          <ReceiveInfo amount={receiveAmount} />

          <div className={classes.actionGroup}>
            {isConnected ? (
              <Button
                fullWidth
                className={classes.action}
                disabled={isSubmitting || isFlashCapacityInsufficient}
                isLoading={isSubmitting}
                type="submit"
                variant="contained"
              >
                {t(keys.button)}
              </Button>
            ) : (
              <Button
                fullWidth
                className={classes.action}
                type="button"
                variant="contained"
                onClick={handleOpen}
              >
                {t(keys.conntectWallet)}
              </Button>
            )}

            <TotalInfo
              amountValue={amountValue}
              commission={commission}
              feeAmount={feeAmount}
              isFeeLoading={isFeeLoading || isFlashCapacityLoading}
              isLoading={
                isRatioLoading || isCommissionLoading || isFlashCapacityLoading
              }
              nativeToken={nativeToken}
              ratioSlot={ratioText}
              receiveAmount={receiveAmount}
              unstakingMethod={unstakingMethod}
            />
          </div>

          <Box display="grid" gap={1}>
            {isHomechain ? (
              <UnstakingMethod />
            ) : (
              <InstantUnstake
                capacity={flashCapacity}
                isInsufficient={isFlashCapacityInsufficient}
                isLoading={isFlashCapacityLoading}
                token={nativeToken}
              />
            )}

            {isFlashCapacityInsufficient && isHomechain && (
              <Quote colorSchema="error">
                <Box className={classes.flashCapacityInsufficient}>
                  <Box
                    color="error.main"
                    component={AlertIcon}
                    flexShrink={0}
                  />

                  {t(keys.flashCapacityInsufficient)}
                </Box>
              </Quote>
            )}
          </Box>
        </Box>
      </form>
    </FormProvider>
  );
}
