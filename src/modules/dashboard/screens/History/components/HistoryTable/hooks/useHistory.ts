import { useState } from 'react';

import { IHistoryEvent } from 'modules/api';

import { useHistoryData } from '../../../hooks/useHistoryData';

const HISTORY_ITEMS_LIMIT = 10;
const DEFAULT_PAGE = 1;
const PAGE_OFFSET = 1;
const FIRST_HISTORY_ITEM_INDEX = 0;

interface IUseHistory {
  history: IHistoryEvent[];
  isHistoryLoading: boolean;
  isHistoryError: boolean;
  isShowMoreButtonShown: boolean;
  onShowMoreClick: () => void;
}

export const useHistory = (): IUseHistory => {
  const [page, setPage] = useState(DEFAULT_PAGE);

  const { history, isHistoryError, isHistoryLoading } = useHistoryData();

  const sortedHistory = history.sort(
    (a, b) => b.date.getTime() - a.date.getTime(),
  );

  const shownItemsCount = page * HISTORY_ITEMS_LIMIT;
  const isShowMoreButtonShown = sortedHistory.length > shownItemsCount;

  const onShowMoreClick = () => {
    setPage(page + PAGE_OFFSET);
  };

  return {
    history: sortedHistory.slice(FIRST_HISTORY_ITEM_INDEX, shownItemsCount),
    isHistoryLoading,
    isHistoryError,
    isShowMoreButtonShown,
    onShowMoreClick,
  };
};
