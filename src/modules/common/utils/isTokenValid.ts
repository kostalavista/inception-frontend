import {
  OInceptionToken,
  OTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';

const validNativeTokens = Object.values(OTokenToRestake);
const validInceptionTokens = Object.values(OInceptionToken);

export function isNativeTokenValid(
  token?: string | null,
): token is TTokenToRestake {
  if (!token) {
    return false;
  }

  return validNativeTokens.reduce(
    (isValid, validToken) => isValid || validToken === token,
    false,
  );
}

export function isInceptionTokenValid(
  token?: string | null,
): token is TInceptionToken {
  if (!token) {
    return false;
  }

  return validInceptionTokens.reduce(
    (isValid, validToken) => isValid || validToken === token,
    false,
  );
}
