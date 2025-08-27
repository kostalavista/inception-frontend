import { getApiConfig } from 'modules/common/apiConfig';

export async function getInvestorInviteStatus(
  address: string,
): Promise<boolean> {
  const { investorUrl } = getApiConfig();

  try {
    const response = await fetch(`${investorUrl}/auth/address`, {
      method: 'POST',
      body: JSON.stringify({
        address,
      }),
    });

    if (!response.ok) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}
