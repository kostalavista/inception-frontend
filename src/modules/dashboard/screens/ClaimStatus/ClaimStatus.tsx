import { Box, Container, Skeleton } from '@mui/material';

import { TxStatus, TxStatusInfoRow } from 'modules/common/components/TxStatus';
import { DECIMAL_PLACES } from 'modules/common/const';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useClaimStatus } from './useClaimStatus';

export function ClaimStatus(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const {
    closeLink,
    isClaimDataError,
    isClaimDataLoading,
    isError,
    isLoading,
    amount,
    token,
    title,
    txHash,
  } = useClaimStatus();

  const amountText = t('unit.token-value', {
    token: getTokenNameById(token),
    value: amount?.decimalPlaces(DECIMAL_PLACES).toFormat(),
  });

  return (
    <Box component="section" sx={{ py: { xs: 6, md: 8 }, my: 'auto' }}>
      <Container maxWidth={false} sx={{ maxWidth: 908 }}>
        <TxStatus
          closeLink={closeLink}
          isError={isError}
          isLoading={isLoading}
          title={title}
          txHash={txHash}
        >
          {!isError && !isClaimDataError && (
            <TxStatusInfoRow
              description={
                isClaimDataLoading ? <Skeleton width={50} /> : amountText
              }
              title={t(keys.receive)}
            />
          )}
        </TxStatus>
      </Container>
    </Box>
  );
}
