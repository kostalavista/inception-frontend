import { useMemo } from 'react';
import { useHref } from 'react-router-dom';
import Web3 from 'web3';

import { useProviderConnect } from 'modules/auth';
import { ROOT_PATH } from 'modules/common/const';

import { REFERRAL_QUERY_KEY } from '../const';

export function useReferralLink(): string {
  const { address = '' } = useProviderConnect();
  const root = useHref(ROOT_PATH);

  return useMemo(() => {
    const code = address ? Web3.utils.keccak256(address).slice(10, 16) : '';

    return `${window.location.origin}${root}/?${REFERRAL_QUERY_KEY}=${code}`;
  }, [address, root]);
}
