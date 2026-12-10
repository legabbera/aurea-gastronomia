import React from 'react';
import { AureaProvider, useAurea } from './state/AureaStore';
import { SplashScreen } from './components/SplashScreen';
import { LoginScreen } from './components/LoginScreen';
import { OperationalHeader } from './components/OperationalHeader';
import { WaiterTabletView } from './components/WaiterTabletView';
import { KitchenKdsView } from './components/KitchenKdsView';
import { CashierView } from './components/CashierView';
import { OwnerDashboardView } from './components/OwnerDashboardView';
import { ThermalPrintModal } from './components/ThermalPrintModal';

const AureaShell: React.FC = () => {
  const { screen, activeView } = useAurea();

  if (screen === 'splash') {
    return <SplashScreen />;
  }

  if (screen === 'login') {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-[#121212] text-[#F5F2EB]">
      <OperationalHeader />
      <main>
        {activeView === 'waiter' && <WaiterTabletView />}
        {activeView === 'kitchen' && <KitchenKdsView />}
        {activeView === 'cashier' && <CashierView />}
        {activeView === 'owner' && <OwnerDashboardView />}
      </main>
      <ThermalPrintModal />
    </div>
  );
};

export default function App() {
  return (
    <AureaProvider>
      <AureaShell />
    </AureaProvider>
  );
}
