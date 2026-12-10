import React, { useEffect, useState } from 'react';
import {
  BellRing,
  ChefHat,
  Crown,
  LogOut,
  Receipt,
  Sun,
  Moon,
  UtensilsCrossed,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AureaLogo } from './AureaLogo';
import { useAurea } from '../state/AureaStore';
import { UserRole } from '../types/aurea';

const ROLE_SWITCH_BUTTONS: {
  role: UserRole;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { role: 'waiter', label: 'Salão (Tablet)', icon: UtensilsCrossed },
  { role: 'kitchen', label: 'Cozinha (KDS)', icon: ChefHat },
  { role: 'cashier', label: 'Caixa', icon: Receipt },
  { role: 'owner', label: 'Gerência', icon: Crown },
];

export const OperationalHeader: React.FC = () => {
  const {
    currentUser,
    activeView,
    setActiveView,
    logout,
    tables,
    orders,
    soundEnabled,
    setSoundEnabled,
  } = useAurea();

  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hour = now.getHours();
  const isLunch = hour >= 10 && hour < 17;
  const turnoLabel = isLunch ? 'Turno: Almoço' : 'Turno: Jantar';

  const clockStr = now.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const dateStr = now.toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });

  const activeTablesCount = tables.filter((t) => t.status !== 'Livre').length;
  const readyOrdersCount = orders.filter(
    (o) => o.status === 'Pronto para Servir'
  ).length;

  return (
    <header className="sticky top-0 z-40 border-b border-[#2C2C2C] bg-[#121212]/95 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
        {/* Esquerda: Mini-logo + Dados do Operador */}
        <div className="flex items-center gap-4">
          <AureaLogo size="sm" />

          <div className="hidden h-8 w-px bg-[#2C2C2C] sm:block" />

          {currentUser && (
            <div className="flex items-center gap-2.5 rounded-xl border border-[#2C2C2C] bg-[#1E1E1E] px-3 py-1.5">
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="h-8 w-8 rounded-full border border-[#C59B27]/50 object-cover"
              />
              <div className="leading-tight">
                <div className="text-xs font-bold text-[#F5F2EB]">
                  {currentUser.role === 'waiter'
                    ? `Garçom: ${currentUser.name}`
                    : currentUser.name}
                </div>
                <div className="text-[10.5px] font-medium text-[#C59B27]">
                  {currentUser.roleLabel}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Centro: Navegação rápida entre visões (para o Dono/Demo ou equipe testar fluxo em tempo real) */}
        <div className="order-3 flex w-full items-center justify-center gap-1.5 overflow-x-auto rounded-xl border border-[#2C2C2C] bg-[#1E1E1E] p-1 xl:order-2 xl:w-auto">
          {ROLE_SWITCH_BUTTONS.map((btn) => {
            const Icon = btn.icon;
            const active = activeView === btn.role;
            return (
              <button
                key={btn.role}
                type="button"
                onClick={() => setActiveView(btn.role)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#C59B27] text-[#121212] shadow'
                    : 'text-[#A39E93] hover:text-[#F5F2EB]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* Direita: Relógio, Data/Turno, Indicadores de Salão, Som e Sair */}
        <div className="order-2 flex flex-wrap items-center gap-2.5 xl:order-3">
          {/* Indicadores de Salão */}
          <div className="hidden items-center gap-2 md:flex">
            <div className="rounded-xl border border-[#2C2C2C] bg-[#1E1E1E] px-3 py-1.5 text-xs">
              <span className="text-[#A39E93]">Mesas Ativas: </span>
              <strong className="font-mono-num text-[#F5F2EB]">
                {activeTablesCount}/20
              </strong>
            </div>

            <button
              type="button"
              onClick={() => setActiveView('kitchen')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                readyOrdersCount > 0
                  ? 'animate-pulse border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                  : 'border-[#2C2C2C] bg-[#1E1E1E] text-[#A39E93]'
              }`}
              title="Pedidos prontos aguardando retirada na boqueta"
            >
              <BellRing className="h-3.5 w-3.5" />
              <span>
                Prontos na Boqueta:{' '}
                <strong className="font-mono-num">{readyOrdersCount}</strong>
              </span>
            </button>
          </div>

          {/* Relógio Digital + Turno */}
          <div className="hidden items-center gap-2 rounded-xl border border-[#2C2C2C] bg-[#1E1E1E] px-3 py-1.5 sm:flex">
            {isLunch ? (
              <Sun className="h-3.5 w-3.5 text-[#C59B27]" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-[#C59B27]" />
            )}
            <div className="leading-tight">
              <div className="font-mono-num text-xs font-bold text-[#F5F2EB]">
                {clockStr}
              </div>
              <div className="text-[10px] capitalize text-[#A39E93]">
                {dateStr} &bull; {turnoLabel}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSoundEnabled(!soundEnabled)}
            title={soundEnabled ? 'Som KDS ativado' : 'Som KDS silenciado'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#2C2C2C] bg-[#1E1E1E] text-[#A39E93] transition hover:border-[#C59B27] hover:text-[#C59B27]"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2C2C2C] bg-[#1E1E1E] px-3 py-2 text-xs font-semibold text-[#D4CFC4] transition hover:border-[#B85D43] hover:text-[#B85D43]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Trocar Usuário</span>
          </button>
        </div>
      </div>
    </header>
  );
};
