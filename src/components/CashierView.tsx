import React, { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Printer,
  QrCode,
  Receipt,
  Banknote,
} from 'lucide-react';
import { useAurea } from '../state/AureaStore';
import { ClosedReceipt, PaymentMethod } from '../types/aurea';
import { formatBRL } from '../data/seed';

const PAYMENT_METHODS: {
  id: PaymentMethod;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'Cartão Crédito', icon: CreditCard },
  { id: 'Cartão Débito', icon: CreditCard },
  { id: 'Pix', icon: QrCode },
  { id: 'Dinheiro', icon: Banknote },
];

export const CashierView: React.FC = () => {
  const { tables, orders, closedReceipts, closeTableAccount } = useAurea();
  const [selectedTable, setSelectedTable] = useState<number>(7);
  const [includeService, setIncludeService] = useState(true);
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('Cartão Crédito');
  const [lastReceipt, setLastReceipt] = useState<ClosedReceipt | null>(null);

  const tableOrders = orders.filter((o) => o.tableNumber === selectedTable);
  const subtotal = tableOrders.reduce(
    (acc, o) => acc + o.unitPrice * o.quantity,
    0
  );
  const serviceFee = includeService ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const total = subtotal + serviceFee;

  const activeTableSession = tables.find((t) => t.tableNumber === selectedTable);

  const handleCloseTable = () => {
    const rec = closeTableAccount(selectedTable, paymentMethod, includeService);
    if (rec) setLastReceipt(rec);
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Esquerda: Mapa das 20 Mesas */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C59B27]">
                  Controle de Salão &amp; Caixa
                </span>
                <h1 className="font-serif-display text-2xl font-semibold text-[#F5F2EB]">
                  Mesas Abertas (01 a 20)
                </h1>
              </div>
              <div className="flex gap-3 text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[#A39E93]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2C2C2C]" /> Livre
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#F5F2EB]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C59B27]" /> Ocupada
                </span>
                <span className="inline-flex items-center gap-1.5 text-amber-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#B85D43]" /> Conta
                  Solicitada
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
              {tables.map((t) => {
                const tableSubtotal = orders
                  .filter((o) => o.tableNumber === t.tableNumber)
                  .reduce((acc, o) => acc + o.unitPrice * o.quantity, 0);
                const selected = selectedTable === t.tableNumber;

                return (
                  <button
                    key={t.tableNumber}
                    type="button"
                    onClick={() => {
                      setSelectedTable(t.tableNumber);
                      setLastReceipt(null);
                    }}
                    className={`flex flex-col justify-between rounded-2xl border p-3 text-left transition ${
                      selected
                        ? 'border-[#C59B27] bg-[#C59B27]/15 shadow-lg'
                        : t.status === 'Conta Solicitada'
                          ? 'border-[#B85D43]/60 bg-[#B85D43]/15'
                          : t.status === 'Ocupada'
                            ? 'border-[#C59B27]/35 bg-[#121212]'
                            : 'border-[#2C2C2C] bg-[#121212]/60 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-num text-sm font-extrabold text-[#F5F2EB]">
                        M{String(t.tableNumber).padStart(2, '0')}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          t.status === 'Conta Solicitada'
                            ? 'animate-pulse bg-[#B85D43]'
                            : t.status === 'Ocupada'
                              ? 'bg-[#C59B27]'
                              : 'bg-[#2C2C2C]'
                        }`}
                      />
                    </div>
                    <div className="mt-2 truncate text-[11px] text-[#A39E93]">
                      {t.guestName || t.status}
                    </div>
                    <div className="mt-1 font-mono-num text-xs font-bold text-[#C59B27]">
                      {tableSubtotal > 0 ? formatBRL(tableSubtotal) : '—'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Últimos Recibos Fechados */}
          <div className="rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-5">
            <h2 className="font-serif-display text-lg font-semibold text-[#F5F2EB]">
              Últimos Fechamentos do Turno
            </h2>
            <div className="mt-3 space-y-2">
              {closedReceipts.slice(0, 5).map((rec) => (
                <div
                  key={rec.id}
                  className="flex items-center justify-between rounded-xl border border-[#2C2C2C] bg-[#121212] px-4 py-2.5 text-xs"
                >
                  <div>
                    <strong className="font-mono-num text-[#F5F2EB]">
                      Mesa {String(rec.tableNumber).padStart(2, '0')}
                    </strong>{' '}
                    <span className="text-[#A39E93]">
                      &bull; {rec.paymentMethod} &bull;{' '}
                      {new Date(rec.closedAt).toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <strong className="font-mono-num text-emerald-400">
                    {formatBRL(rec.total)}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Direita: Fechamento de Conta & Recibo */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[#2C2C2C] bg-[#1E1E1E] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2C2C2C] pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C59B27]">
                  Fechamento de Conta
                </span>
                <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#F5F2EB]">
                  Mesa {String(selectedTable).padStart(2, '0')}
                </h2>
                <p className="text-xs text-[#A39E93]">
                  {activeTableSession?.guestName || 'Mesa livre no salão'}
                </p>
              </div>
              <Receipt className="h-6 w-6 text-[#C59B27]" />
            </div>

            {lastReceipt ? (
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-400" />
                  <h3 className="mt-2 font-serif-display text-lg font-semibold text-[#F5F2EB]">
                    Conta Encerrada com Sucesso
                  </h3>
                  <p className="mt-1 font-mono-num text-sm font-bold text-emerald-300">
                    {formatBRL(lastReceipt.total)} &bull; {lastReceipt.paymentMethod}
                  </p>
                </div>

                <div
                  id="thermal-receipt-print"
                  className="mx-auto w-[80mm] rounded bg-[#FFFDF7] p-4 font-mono-num text-[11px] text-[#121212]"
                >
                  <div className="border-b border-dashed border-[#121212] pb-2 text-center font-bold">
                    AUREA GASTRONOMIA — RECIBO #{lastReceipt.id.toUpperCase()}
                  </div>
                  <div className="my-2 space-y-1 border-b border-dashed border-[#121212] pb-2">
                    <div>
                      Mesa {String(lastReceipt.tableNumber).padStart(2, '0')} &bull;{' '}
                      {lastReceipt.guestName || 'Cliente Salão'}
                    </div>
                    {lastReceipt.items.map((it) => (
                      <div key={it.id} className="flex justify-between">
                        <span>
                          {it.quantity}x {it.dishName}
                        </span>
                        <span>{formatBRL(it.unitPrice * it.quantity)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{formatBRL(lastReceipt.subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Serviço (10%)</span>
                      <span>{formatBRL(lastReceipt.serviceFee)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-extrabold">
                      <span>TOTAL PAGO</span>
                      <span>{formatBRL(lastReceipt.total)}</span>
                    </div>
                    <div className="pt-1 text-center text-[10px]">
                      Forma: {lastReceipt.paymentMethod}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C59B27] px-4 py-3 text-xs font-bold text-[#121212]"
                >
                  <Printer className="h-4 w-4" /> Imprimir Recibo do Cliente (80mm)
                </button>
              </div>
            ) : tableOrders.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#A39E93]">
                Nenhum consumo lançado para esta mesa até o momento.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
                  {tableOrders.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-2 rounded-xl border border-[#2C2C2C] bg-[#121212] px-3 py-2.5 text-xs"
                    >
                      <div>
                        <div className="font-semibold text-[#F5F2EB]">
                          <span className="font-mono-num text-[#C59B27]">
                            {item.quantity}x
                          </span>{' '}
                          {item.dishName}
                        </div>
                        <div className="text-[10.5px] text-[#A39E93]">
                          {item.status} &bull; Garçom: {item.waiterName}
                        </div>
                      </div>
                      <span className="font-mono-num font-bold text-[#F5F2EB]">
                        {formatBRL(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Taxa de Serviço 10% */}
                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#2C2C2C] bg-[#121212] px-3.5 py-2.5 text-xs">
                  <span className="font-semibold text-[#D4CFC4]">
                    Incluir Taxa de Serviço (10%)
                  </span>
                  <input
                    type="checkbox"
                    checked={includeService}
                    onChange={(e) => setIncludeService(e.target.checked)}
                    className="h-4 w-4 accent-[#C59B27]"
                  />
                </label>

                {/* Forma de Pagamento */}
                <div>
                  <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#A39E93]">
                    Forma de Pagamento
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {PAYMENT_METHODS.map((pm) => {
                      const Icon = pm.icon;
                      const active = paymentMethod === pm.id;
                      return (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setPaymentMethod(pm.id)}
                          className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                            active
                              ? 'border-[#C59B27] bg-[#C59B27]/15 text-[#C59B27]'
                              : 'border-[#2C2C2C] bg-[#121212] text-[#A39E93] hover:text-[#F5F2EB]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {pm.id}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Totais */}
                <div className="space-y-1.5 border-t border-[#2C2C2C] pt-3 text-xs">
                  <div className="flex justify-between text-[#A39E93]">
                    <span>Consumo</span>
                    <span className="font-mono-num">{formatBRL(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#A39E93]">
                    <span>Serviço (10%)</span>
                    <span className="font-mono-num">{formatBRL(serviceFee)}</span>
                  </div>
                  <div className="flex justify-between pt-1 text-base font-bold text-[#F5F2EB]">
                    <span>Total a Receber</span>
                    <span className="font-mono-num text-[#C59B27]">
                      {formatBRL(total)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCloseTable}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#C59B27] px-5 py-3.5 text-sm font-extrabold text-[#121212] shadow-lg shadow-[#C59B27]/20 transition hover:bg-[#d4aa34]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Receber &amp; Emitir Recibo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
