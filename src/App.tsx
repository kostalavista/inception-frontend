import React, { JSX } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { cookie3Analytics } from '@cookie3/analytics';
import BigNumber from 'bignumber.js';
import { PersistGate } from 'redux-persist/integration/react';

import { QueryLoading } from 'modules/common/components/QueryLoading';
import { AppBase } from 'modules/layout';
import { initReferralKeyUsage } from 'modules/referral';

import packageJson from '../package.json';
import { COOKIE3_SITE_ID } from './modules/common/const';
import { Cookie3Provider } from './modules/common/hooks/useCookie3';
import { AppRoutes } from './Routes';
import { persistor, store } from './store';

initReferralKeyUsage();

const analytics = cookie3Analytics({
  siteId: COOKIE3_SITE_ID,
});

BigNumber.config({
  ROUNDING_MODE: BigNumber.ROUND_DOWN,
});

function App(): JSX.Element {
  return (
    <Provider store={store}>
      <PersistGate loading={<QueryLoading />} persistor={persistor}>
        <BrowserRouter basename={packageJson.homepage}>
          <Cookie3Provider value={analytics}>
            <AppBase>
              <AppRoutes />
            </AppBase>
          </Cookie3Provider>
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}

export default App;
