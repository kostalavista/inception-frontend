import { useEffect, useState } from 'react';

import { useProviderConnect } from 'modules/auth';
import { IS_PROD, PROD_HOSTNAME } from 'modules/common/const';

function isInitiated() {
  return window?.MetaCRMTracking?.manualConnectWallet;
}

const API_KEY = '63o6l1bz78c';

async function initialize() {
  return new Promise(resolve => {
    const script = document.createElement('script');
    script.crossOrigin = 'anonymous';
    script.id = 'widget-dom-id';
    script.src = 'https://widget.metacrm.inc/static/js/widget-1-1-1.js';
    script.integrity =
      'sha384-ji2u5U9/JI7Hmw0pnnwGTwGIlS2Mq2l88sUkalfM+y/gVZOPmCaJgWzBx+gkcIzd';
    script.onload = () => resolve(script);

    document.body.appendChild(script);
  });
}

export function useMetaCRM(): void {
  const { address: account = '' } = useProviderConnect();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (
      IS_PROD &&
      window.location.hostname === PROD_HOSTNAME &&
      account &&
      !isInitiated() &&
      !isLoading
    ) {
      setIsLoading(true);
      void initialize().then(() => {
        setIsLoaded(true);
        window.MetaCRMTracking?.init({
          apiKey: API_KEY,
        });
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account]);

  useEffect(() => {
    if (isLoaded && account && isInitiated()) {
      window.MetaCRMTracking.manualConnectWallet(account);
    }

    const handleConnectWidget = () => {
      window.MetaCRMWidget.manualConnectWallet(account);
    };
    document.addEventListener('MetaCRMLoaded', handleConnectWidget);

    return () => {
      document.removeEventListener('MetaCRMLoaded', handleConnectWidget);
    };
  }, [account, isLoaded]);
}
