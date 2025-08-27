import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

import { useQueryParams } from 'modules/common/hooks/useQueryParams';

interface Props {
  token?: string;
  chainId?: string;
  inceptionToken?: string;
}

export function useSetRestakeQueryParams({
  token,
  chainId,
  inceptionToken,
}: Props): void {
  const queryParams = useQueryParams();
  const [, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (token) {
      queryParams.set('token', token);
      setSearchParams(queryParams);
    }
  }, [token, queryParams, setSearchParams]);

  useEffect(() => {
    if (chainId) {
      queryParams.set('chainId', chainId);
      setSearchParams(queryParams);
    }
  }, [chainId, queryParams, setSearchParams]);

  useEffect(() => {
    if (inceptionToken) {
      queryParams.set('inceptionToken', inceptionToken);
      setSearchParams(queryParams);
    }
  }, [inceptionToken, queryParams, setSearchParams]);
}
