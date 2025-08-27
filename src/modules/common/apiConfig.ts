import { ENV } from './const';

const BFF_URL = 'https://bff.prod.inceptionlrt.com';
const MISSIONSHUB_URL = 'https://api.missionshub.xyz';

interface IApiConfig {
  /**
   * Base URL for API
   */
  apiBaseUrl: string;
  /**
   * Base URL for BFF API
   */
  bff: string;
  /**
   * Base URL for Advanced API
   */
  AAPIBaseUrl: string;
  /**
   * URL for Multi RPC API
   */
  multiRPC: string;
  /**
   * URL for MissionsHub API
   */
  missionsHub: string;
  /**
   * ProtocolId for MissionsHub API
   */
  missionsHubProtocolId: string;
  /**
   * Genesis ProtocolId for MissionsHub API
   */
  genesisMissionsHubProtocolId: string;
  /**
   * URL for StakingWatch API
   */
  stakingWatch: string;
  /**
   * URL for notarize API
   */
  notarizeUrl: string;
  thresholdKey: string;
  /**
   * Base URL for API
   */
  genesisApiBaseUrl: string;
  /**
   * URL for DefiLama API
   */
  defilama: string;
  /**
   * URL for DefiLama API
   */
  investorUrl: string;
}

const DEV_CONFIG: IApiConfig = {
  apiBaseUrl: 'https://api.inceptionlrt.dev.taguslabs.xyz/v1',
  bff: BFF_URL,
  multiRPC: `${BFF_URL}/multi-rpc/proxy`,
  AAPIBaseUrl: `${BFF_URL}/advanced-api/proxy`,
  missionsHub: `${MISSIONSHUB_URL}/v1`,
  missionsHubProtocolId: 'cbc3d1d4-1084-4a18-b243-0e378a148e9a',
  genesisMissionsHubProtocolId: '5472336f-fc0e-477f-9e60-670195792264',
  stakingWatch: `${BFF_URL}/stakingwatch/proxy`,
  notarizeUrl: 'https://staging.protocol.ankr.com/v1alpha/notarize_transaction',
  thresholdKey: '903f73a0-33e4-46ed-9761-32f3209479e1',
  genesisApiBaseUrl: 'https://api.genesislrt.dev.taguslabs.xyz/v1',
  defilama: 'https://yields.llama.fi',
  investorUrl: 'https://investors-api.dev.inceptionlrt.com/api/v1',
};

const PROD_CONFIG: IApiConfig = {
  apiBaseUrl: 'https://api.inceptionlrt.com/v1',
  bff: BFF_URL,
  multiRPC: `${BFF_URL}/multi-rpc/proxy`,
  AAPIBaseUrl: `${BFF_URL}/advanced-api/proxy`,
  missionsHub: `${MISSIONSHUB_URL}/v1`,
  missionsHubProtocolId: 'cbc3d1d4-1084-4a18-b243-0e378a148e9a',
  genesisMissionsHubProtocolId: '5472336f-fc0e-477f-9e60-670195792264',
  stakingWatch: `${BFF_URL}/stakingwatch/proxy`,
  notarizeUrl: 'https://mainnet.protocol.ankr.com/v1alpha/notarize_transaction',
  thresholdKey: '6f6b2799-a37a-4b14-8efb-f36b446269b2',
  genesisApiBaseUrl: 'https://api.genesislrt.com/v1',
  defilama: 'https://yields.llama.fi',
  investorUrl: 'https://investors-api.inceptionlrt.com/api/v1',
};

/**
 * Returns API config for current environment.
 *
 * @param {TEnv} env - App environment. Default: 'dev'
 * @return {IApiConfig} - Api config
 */
export const getApiConfig = (env = ENV): IApiConfig => {
  switch (env) {
    case 'prod':
      return PROD_CONFIG;
    case 'dev':
    default:
      return DEV_CONFIG;
  }
};
