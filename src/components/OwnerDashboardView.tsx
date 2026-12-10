import React from 'react';
import {
  ChefHat,
  Crown,
  DollarSign,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { useAurea } from '../state/AureaStore';
import { STAFF_USERS, formatBRL } from '../data/seed';

export const OwnerDashboardView: React.FC = () => {
  const {
    dishes,
    tables,
    orders,
    closedReceipts,
    toggleDishDailySpecial,
    toggleDishAvailable,
    resetDemoData,
  } = useAurea();

  const openRevenue = orders.reduce(
    (acc, o) => acc + o.unitPrice * o.quantity,
    0
  );
  const closedRevenue = closedReceipts.reduce((acc, r) => acc + r.total, 0);
  const totalDayRevenue = openRevenue + closedRevenue;
  const activeTables = tables.filter((t) => t.status !== 'Livre').length;
  const totalDishesOrdered =
    orders.reduce((acc, o) => acc + o.quantity, 0) +
    closedReceipts.reduce(
      (acc, r) => acc + r.items.reduce((s, i) => s + i.quantity, 0),
      0
    );
  const avgTicket = activeTables > 0 ? totalDayRevenue / (activeTables + closedReceipts.length) : 0;

  // Faturamento por Praça da Cozinha
  const stationsSummary = ['Grelha & Carnes', 'Massas & Molhos', 'Garde Manger', 'Confeitaria'].map(
    (station) => {
      const val = orders
        .filter((o) => o.station === station)
        .reduce((acc, o) => acc + o.unitPrice * o.quantity, 0);
      return { station, value: val };
    }
  );
  const maxStationVal = Math.max(...stationsSummary.map((s) => s.value), 1);

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-6">
      {/* Cabeçalho Executivo */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C59B27]">
            <Crown className="h-4 w-4" /> Cockpit Executivo • Dono / Gerência
          </span>
          <h1 className="mt-1 font-serif-display text-3xl font-semibold text-[#F5F2EB]">
            Visão Geral do Salão &amp; Faturamento em Tempo Real
          </h1>
        </div>

        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#2C2C2C] bg-[#1E1E1E] px-4 py-2 text-xs font-semibold text-[#D4CFC4] transition hover:border-[#C59B27] hover:text-[#C59B27]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Restaurar Dados Demo
        </button>
      </div>

      {/* 4 KPIs Principais */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#A39E93]">
            <span>Faturamento Total do Dia</span>
            <DollarSign className="h-4 w-4 text-[#C59B27]" />
          </div>
          <div className="mt-2 font-mono-num text-2xl font-extrabold text-[#C59B27]">
            {formatBRL(totalDayRevenue)}
          </div>
          <div className="mt-2 text-[11px] text-[#A39E93]">
            Em aberto: <strong className="text-[#F5F2EB]">{formatBRL(openRevenue)}</strong> &bull;
            Recebido: <strong className="text-emerald-400">{formatBRL(closedRevenue)}</strong>
          </div>
        </div>

        <div className="rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#A39E93]">
            <span>Ocupação de Salão</span>
            <UtensilsCrossed className="h-4 w-4 text-[#B85D43]" />
          </div>
          <div className="mt-2 font-mono-num text-2xl font-extrabold text-[#F5F2EB]">
            {activeTables} / 20 mesas
          </div>
          <div className="mt-2 text-[11px] text-[#A39E93]">
            Taxa de ocupação:{' '}
            <strong className="font-mono-num text-[#C59B27]">
              {Math.round((activeTables / 20) * 100)}%
            </strong>
          </div>
        </div>

        <div className="rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#A39E93]">
            <span>Ticket Médio por Mesa</span>
            <TrendingUp className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 font-mono-num text-2xl font-extrabold text-[#F5F2EB]">
            {formatBRL(avgTicket)}
          </div>
          <div className="mt-2 text-[11px] text-[#A39E93]">
            <strong className="font-mono-num text-[#F5F2EB]">{totalDishesOrdered}</strong>{' '}
            pratos servidos / em preparo
          </div>
        </div>

        <div className="rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#A39E93]">
            <span>Fila da Cozinha (KDS)</span>
            <ChefHat className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2 font-mono-num text-2xl font-extrabold text-[#F5F2EB]">
            {orders.filter((o) => o.status !== 'Entregue').length} comandas
          </div>
          <div className="mt-2 text-[11px] text-[#A39E93]">
            Prontos na boqueta:{' '}
            <strong className="font-mono-num text-emerald-400">
              {orders.filter((o) => o.status === 'Pronto para Servir').length}
            </strong>
          </div>
        </div>
      </div>

      {/* Praça da Cozinha + Equipe */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Volume em Aberto por Praça */}
        <div className="rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-5 lg:col-span-7">
          <h2 className="font-serif-display text-lg font-semibold text-[#F5F2EB]">
            Demanda por Praça de Preparo (Comandas Ativas)
          </h2>
          <div className="mt-4 space-y-3.5">
            {stationsSummary.map((st) => (
              <div key={st.station}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#D4CFC4]">{st.station}</span>
                  <span className="font-mono-num font-bold text-[#C59B27]">
                    {formatBRL(st.value)}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#121212]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#B85D43] to-[#C59B27] transition-all"
                    style={{
                      width: `${Math.max(6, Math.round((st.value / maxStationVal) * 100))}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Equipe em Turno */}
        <div className="rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif-display text-lg font-semibold text-[#F5F2EB]">
              Equipe Escalada no Turno
            </h2>
            <Users className="h-4 w-4 text-[#C59B27]" />
          </div>
          <div className="space-y-2.5">
            {STAFF_USERS.map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between rounded-xl border border-[#2C2C2C] bg-[#121212] px-3.5 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={u.avatarUrl}
                    alt={u.name}
                    className="h-9 w-9 rounded-full border border-[#C59B27]/40 object-cover"
                  />
                  <div>
                    <div className="text-xs font-bold text-[#F5F2EB]">{u.name}</div>
                    <div className="text-[11px] text-[#A39E93]">{u.roleLabel}</div>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                  ● Em turno
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gestão Rápida de Cardápio & Sugestões do Chef */}
      <div className="rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif-display text-lg font-semibold text-[#F5F2EB]">
              Gestão de Cardápio &amp; Vitrine &ldquo;Pratos do Dia&rdquo;
            </h2>
            <p className="text-xs text-[#A39E93]">
              Ative ou pause pratos no tablet do garçom em tempo real.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C59B27]">
            <Sparkles className="h-3.5 w-3.5" /> 4 colunas ativas na vitrine principal
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {dishes.map((dish) => (
            <div
              key={dish.id}
              className="flex flex-col justify-between rounded-2xl border border-[#2C2C2C] bg-[#121212] p-3.5"
            >
              <div className="flex items-start gap-3">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-12 w-12 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <div className="truncate font-serif-display text-sm font-semibold text-[#F5F2EB]">
                    {dish.name}
                  </div>
                  <div className="font-mono-num text-xs font-bold text-[#C59B27]">
                    {formatBRL(dish.price)}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-[#2C2C2C] pt-2.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => toggleDishDailySpecial(dish.id)}
                  className={`flex-1 rounded-lg px-2 py-1 font-bold transition ${
                    dish.isDailySpecial
                      ? 'bg-[#C59B27] text-[#121212]'
                      : 'border border-[#2C2C2C] text-[#A39E93] hover:text-[#F5F2EB]'
                  }`}
                >
                  {dish.isDailySpecial ? '★ Prato do Dia' : 'Destacar'}
                </button>
                <button
                  type="button"
                  onClick={() => toggleDishAvailable(dish.id)}
                  className={`rounded-lg px-2.5 py-1 font-bold transition ${
                    dish.available
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'bg-red-500/15 text-red-300'
                  }`}
                >
                  {dish.available ? 'Ativo' : 'Pausado'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
