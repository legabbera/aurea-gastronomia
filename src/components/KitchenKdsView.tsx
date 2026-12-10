import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChefHat,
  Clock,
  Flame,
  Printer,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import { useAurea } from '../state/AureaStore';
import { KitchenOrderItem, OrderStatus } from '../types/aurea';

const STATIONS = [
  'Todas',
  'Grelha & Carnes',
  'Massas & Molhos',
  'Garde Manger',
  'Confeitaria',
];

function formatElapsed(createdAt: number, nowMs: number): { label: string; min: number } {
  const sec = Math.max(0, Math.floor((nowMs - createdAt) / 1000));
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return {
    label: `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`,
    min: mins,
  };
}

export const KitchenKdsView: React.FC = () => {
  const {
    orders,
    updateOrderStatus,
    setActivePrintOrder,
    autoPrintOnSend,
    setAutoPrintOnSend,
  } = useAurea();
  const [stationFilter, setStationFilter] = useState('Todas');
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const kdsOrders = orders.filter((o) => {
    if (o.status === 'Entregue') return false;
    if (stationFilter !== 'Todas' && o.station !== stationFilter) return false;
    return true;
  });

  const pendingCount = kdsOrders.filter((o) => o.status === 'Pendente').length;
  const prepCount = kdsOrders.filter((o) => o.status === 'Em Preparo').length;
  const readyCount = kdsOrders.filter((o) => o.status === 'Pronto para Servir').length;

  const statusBadge = (status: OrderStatus) => {
    if (status === 'Pendente') {
      return 'border-amber-400/50 bg-amber-500/15 text-amber-300';
    }
    if (status === 'Em Preparo') {
      return 'border-[#B85D43]/60 bg-[#B85D43]/20 text-[#f39e85]';
    }
    return 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300';
  };

  const renderCard = (order: KitchenOrderItem) => {
    const elapsed = formatElapsed(order.createdAt, nowMs);
    const late = elapsed.min >= order.targetMinutes;
    const warning = !late && elapsed.min >= order.targetMinutes * 0.75;
    const createdStr = new Date(order.createdAt).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    return (
      <div
        key={order.id}
        className={`flex flex-col justify-between rounded-2xl border bg-[#1E1E1E] p-4 shadow-lg transition ${
          order.status === 'Pendente'
            ? 'border-amber-400/60'
            : order.status === 'Pronto para Servir'
              ? 'border-emerald-500/60'
              : 'border-[#2C2C2C]'
        }`}
      >
        <div>
          {/* Topo: Mesa, Status e Cronômetro */}
          <div className="flex items-start justify-between gap-2 border-b border-[#2C2C2C] pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono-num rounded-lg bg-[#C59B27] px-2.5 py-0.5 text-sm font-extrabold text-[#121212]">
                  MESA {String(order.tableNumber).padStart(2, '0')}
                </span>
                <span
                  className={`rounded-lg border px-2 py-0.5 text-[10.5px] font-bold uppercase ${statusBadge(order.status)}`}
                >
                  {order.status}
                </span>
              </div>
              <div className="mt-1.5 text-[11px] text-[#A39E93]">
                Garçom: <strong className="text-[#F5F2EB]">{order.waiterName}</strong> &bull;{' '}
                <span className="font-mono-num">{createdStr}</span>
              </div>
            </div>

            <div
              className={`flex items-center gap-1 rounded-xl border px-2.5 py-1 font-mono-num text-xs font-extrabold ${
                late
                  ? 'animate-pulse border-red-500/60 bg-red-500/15 text-red-300'
                  : warning
                    ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                    : 'border-[#2C2C2C] bg-[#121212] text-[#F5F2EB]'
              }`}
              title={`Meta de preparo: ${order.targetMinutes} min`}
            >
              <Clock className="h-3.5 w-3.5" />
              {elapsed.label}
            </div>
          </div>

          {/* Item + Praça */}
          <div className="mt-3">
            <div className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#C59B27]">
              {order.station}
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono-num text-xl font-extrabold text-[#C59B27]">
                {order.quantity}x
              </span>
              <h3 className="font-serif-display text-lg font-semibold leading-snug text-[#F5F2EB]">
                {order.dishName}
              </h3>
            </div>
          </div>

          {/* Observações em Destaque */}
          <div className="mt-3 rounded-xl border border-[#B85D43]/40 bg-[#B85D43]/15 p-2.5 text-xs font-semibold text-[#F5F2EB]">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#f39e85]">
              Observações:{' '}
            </span>
            {order.notes}
          </div>
        </div>

        {/* Rodapé: Botões Impressão Térmica 80mm e Avanço de Status */}
        <div className="mt-4 flex items-center gap-2 border-t border-[#2C2C2C] pt-3">
          <button
            type="button"
            onClick={() => setActivePrintOrder(order)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#2C2C2C] bg-[#121212] px-3 py-2 text-xs font-semibold text-[#D4CFC4] transition hover:border-[#C59B27] hover:text-[#C59B27]"
            title="Visualizar / Imprimir Comanda 80mm"
          >
            <Printer className="h-3.5 w-3.5" />
            {order.printedAt ? 'Reimprimir' : '80mm'}
          </button>

          {order.status === 'Pendente' && (
            <button
              type="button"
              onClick={() => updateOrderStatus(order.id, 'Em Preparo')}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#B85D43] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#c86a4f]"
            >
              <Flame className="h-3.5 w-3.5" />
              Iniciar Preparo
            </button>
          )}

          {order.status === 'Em Preparo' && (
            <button
              type="button"
              onClick={() => updateOrderStatus(order.id, 'Pronto para Servir')}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Pronto p/ Boqueta
            </button>
          )}

          {order.status === 'Pronto para Servir' && (
            <button
              type="button"
              onClick={() => updateOrderStatus(order.id, 'Entregue')}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500 hover:text-[#121212]"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Confirmar Saída
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-6">
      {/* Cabeçalho KDS */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-5 lg:flex-row lg:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C59B27]">
            <ChefHat className="h-4 w-4" /> Kitchen Display System (KDS)
          </span>
          <h1 className="mt-1 font-serif-display text-2xl font-semibold text-[#F5F2EB]">
            Linha de Produção &amp; Impressão Térmica 80mm
          </h1>
          <div className="mt-2 flex flex-wrap gap-3 text-xs">
            <span className="rounded-lg bg-amber-500/15 px-2.5 py-1 font-bold text-amber-300">
              Pendentes: {pendingCount}
            </span>
            <span className="rounded-lg bg-[#B85D43]/20 px-2.5 py-1 font-bold text-[#f39e85]">
              Em Preparo: {prepCount}
            </span>
            <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 font-bold text-emerald-300">
              Prontos na Boqueta: {readyCount}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setAutoPrintOnSend(!autoPrintOnSend)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2C2C2C] bg-[#121212] px-3.5 py-2 text-xs font-semibold text-[#F5F2EB] transition hover:border-[#C59B27]"
          >
            {autoPrintOnSend ? (
              <ToggleRight className="h-5 w-5 text-[#C59B27]" />
            ) : (
              <ToggleLeft className="h-5 w-5 text-[#A39E93]" />
            )}
            <span>Impressão Automática no Envio</span>
          </button>
        </div>
      </div>

      {/* Filtro de Praças */}
      <div className="flex flex-wrap gap-2">
        {STATIONS.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStationFilter(st)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              stationFilter === st
                ? 'bg-[#C59B27] text-[#121212]'
                : 'border border-[#2C2C2C] bg-[#1E1E1E] text-[#A39E93] hover:text-[#F5F2EB]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Grid de Comandas ao Vivo */}
      {kdsOrders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#2C2C2C] bg-[#1E1E1E]/60 py-16 text-center text-sm text-[#A39E93]">
          Nenhuma comanda pendente nesta praça no momento. Envie um pedido pelo tablet do
          garçom para ver aparecer aqui em tempo real!
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {kdsOrders.map(renderCard)}
        </div>
      )}
    </div>
  );
};
