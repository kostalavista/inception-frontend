import { useMemo } from 'react';

import { useProviderConnect, useWalletConnectModal } from 'modules/auth';
import { ACTION_CACHE_TIME } from 'modules/common/const';
import { useGetReferralListQuery } from 'modules/referral/actions/getReferralList';

import { useFilteredReferrals } from '../../hooks/useFilteredReferrals';
import { AddressCell } from '../AddressCell';
import { EmptyReferrals } from '../EmptyReferrals';
import { ReferralHeader } from './ReferralHeader';
import { ReferralRow } from './ReferralRow';
import { ReferralRowSkeleton } from './ReferralRowSkeleton';
import { Table } from './Table';

export function ReferralTable(): JSX.Element | null {
  const { address = '', isConnected } = useProviderConnect();
  const { handleOpen } = useWalletConnectModal();

  const { data = [], isLoading } = useGetReferralListQuery(
    {
      code: address,
    },
    {
      skip: !isConnected || !address,
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    },
  );

  const referrals = useFilteredReferrals(data);

  const isEmpty = useMemo(
    () => !(isLoading || referrals.length),
    [referrals, isLoading],
  );

  return (
    <>
      {isEmpty && (
        <EmptyReferrals isConnected={isConnected} onConnect={handleOpen} />
      )}

      {!isEmpty && (
        <Table>
          <ReferralHeader />

          <Table.TBody>
            {isLoading && <ReferralRowSkeleton />}

            {referrals.map((referral, index) => (
              <ReferralRow
                key={referral.address}
                addressSlot={<AddressCell address={referral.address} />}
                date={referral.firstRegistered}
                index={index + 1}
                totalTotems={referral.points}
              />
            ))}
          </Table.TBody>
        </Table>
      )}
    </>
  );
}
