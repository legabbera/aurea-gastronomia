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
    <div className="min-h-screen flex flex-col bg-[#121212] text-[#F5F2EB]">
      <OperationalHeader />
      <main className="flex-1">
        {activeView === 'waiter' && <WaiterTabletView />}
        {activeView === 'kitchen' && <KitchenKdsView />}
        {activeView === 'cashier' && <CashierView />}
        {activeView === 'owner' && <OwnerDashboardView />}
      </main>
      <footer className="w-full border-t border-white/10 bg-[#121212] text-center text-xs text-white/60 py-[10px] px-0">
        Desenvolvido por:{' '}
        <a
          href="https://intelligence-ia.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-white/80 underline-offset-4 transition hover:text-[#C59B27] hover:underline"
        >
          © 2026 intelligencIA. Todos os direitos reservados.
        </a>
      </footer>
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
