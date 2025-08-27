import { useLayoutEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { reset, selectAppMode } from 'modules/layout/store/appMode';

export function useAppModeWatcher(): void {
  const dispatch = useDispatch();
  const { isAdvanced } = useSelector(selectAppMode);

  useLayoutEffect(() => {
    dispatch(reset());
  }, [dispatch, isAdvanced]);
}
