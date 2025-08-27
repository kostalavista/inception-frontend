const { generateStatic } = require('@ankr.com/utils');

const { buildFolderName } = require('../package.json');

const routes = [
  'portfolio',
  'claim-status',
  'restaking',
  'restaking/restake',
  'unstaking',
  'unstaking/status',
  'defi',
  'referral',
  'bridge',
  'bridge/bridging',
  'investor/auth',
];

generateStatic(`./${buildFolderName}`, routes);
