import { getApiConfig } from 'modules/common/apiConfig';

interface IAuthInvestorArgs {
  address: string;
  key: string;
}

export async function authInvestor({
  address,
  key,
}: IAuthInvestorArgs): Promise<void> {
  const { investorUrl } = getApiConfig();

  try {
    const response = await fetch(`${investorUrl}/auth`, {
      method: 'POST',
      body: JSON.stringify({
        address,
        key,
      }),
    });

    const data = await response.json();

    if (data.detail) {
      throw new Error(data.detail);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    throw new Error(message);
  }
}
