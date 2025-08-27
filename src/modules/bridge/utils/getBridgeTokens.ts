import { OInceptionToken, TInceptionToken } from 'modules/api';
import { availableBridgeTokens } from 'modules/common/featureConfig';

export function getBridgeTokens(): TInceptionToken[] {
  return Object.values(OInceptionToken).filter(
    token => availableBridgeTokens[token as TInceptionToken],
  ) as TInceptionToken[];
}
