import { useRestakedBalances } from 'modules/common/hooks/useRestakedBalances';
import { getIsBalancePositive } from 'modules/dashboard/utils/getIsBalancePositive';

interface IPortfolioAssets {
  isBalancePositive: boolean;
  isLoading: boolean;
}

export const usePortfolioAssets = (): IPortfolioAssets => {
  const { isLoading, ...balances } = useRestakedBalances();

  const isBalancePositive = Object.values(balances).some(balance =>
    Object.values(balance).some(value => getIsBalancePositive(value)),
  );

  return {
    isBalancePositive,
    isLoading,
  };
};
