import React from 'react';

import { ConnectWalletModal } from 'modules/auth';
import { PointsUpgradeAlert } from 'modules/common/components/PointsUpgradeAlert';
import { usePageTitle } from 'modules/common/hooks/usePagetitle';
import { Footer } from 'modules/layout/components/Footer';
import { ILayoutProps, Layout } from 'modules/layout/components/Layout';

import { DefaultHeader } from './components/DefaultHeader';

interface IDefaultLayoutProps extends Pick<ILayoutProps, 'children'> {
  pageTitle?: string;
}

export function DefaultLayout({
  children,
  pageTitle,
}: IDefaultLayoutProps): JSX.Element {
  usePageTitle({ pageTitle });

  return (
    <div>
      <PointsUpgradeAlert />

      <Layout footerSlot={<Footer />} headerSlot={<DefaultHeader />}>
        {children}

        <ConnectWalletModal />
      </Layout>
    </div>
  );
}
