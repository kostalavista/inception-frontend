import { useMemo } from 'react';
import { useSelector } from 'react-redux';

import { IReferralData } from 'modules/api';

import { selectReferralFilters } from '../store/referralFilters';
import { OSortKey } from '../types';

export function useFilteredReferrals(
  referrals: IReferralData[],
): IReferralData[] {
  const { sortKey, sortOrder } = useSelector(selectReferralFilters);

  const data = useMemo(() => {
    switch (sortKey) {
      case OSortKey.totalPoints:
      case OSortKey.myPoints:
        return sortByPoints(referrals);
      case OSortKey.firstRegistered:
        return sortByFirstRegistered(referrals);
      default:
        return referrals;
    }
  }, [referrals, sortKey]);

  return sortOrder === 'asc' ? data : [...data].reverse();
}

function sortByPoints(items: IReferralData[]): IReferralData[] {
  return [...items].sort((a, b) => (a.points.isLessThan(b.points) ? -1 : 1));
}

function sortByFirstRegistered(items: IReferralData[]): IReferralData[] {
  return [...items].sort((a, b) => a.firstRegistered - b.firstRegistered);
}
