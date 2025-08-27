import { Typography } from '@mui/material';

import { useReferral } from 'modules/referral';

export function ReferralKey(): JSX.Element {
  const { referralCode: key } = useReferral();

  return (
    <Typography>
      <b>Referral key: </b>

      {key ?? 'no key'}
    </Typography>
  );
}
