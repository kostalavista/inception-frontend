declare global {
  interface Window {
    MetaCRMTracking: {
      manualConnectWallet: (account: string) => void;
      init: ({ apiKey: string }) => void;
    };
    MetaCRMWidget: {
      manualConnectWallet: (account: string) => void;
    };
  }
}

export {};
