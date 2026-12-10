import React from 'react';
import { Printer, X, CheckCircle2, Flame } from 'lucide-react';
import { useAurea } from '../state/AureaStore';

export const ThermalPrintModal: React.FC = () => {
  const {
    activePrintOrder,
    setActivePrintOrder,
    markOrderPrinted,
    updateOrderStatus,
  } = useAurea();

  if (!activePrintOrder) return null;

  const createdStr = new Date(activePrintOrder.createdAt).toLocaleTimeString(
    'pt-BR',
    { hour: '2-digit', minute: '2-digit', second: '2-digit' }
  );

  const handlePrint = () => {
    markOrderPrinted(activePrintOrder.id);
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl border border-[#2C2C2C] bg-[#1E1E1E] p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-serif-display text-lg font-semibold text-[#F5F2EB]">
              Comanda Térmica 80mm
            </h3>
            <p className="text-xs text-[#A39E93]">
              Pré-visualização de impressão para praça:{' '}
              <strong className="text-[#C59B27]">{activePrintOrder.station}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActivePrintOrder(null)}
            className="rounded-xl p-2 text-[#A39E93] transition hover:bg-[#2C2C2C] hover:text-[#F5F2EB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Papel Térmico 80mm */}
        <div className="flex justify-center rounded-2xl bg-[#121212] p-4">
          <div
            id="thermal-receipt-print"
            className="w-[80mm] rounded-sm bg-[#FFFDF7] p-4 font-mono-num text-[12px] leading-relaxed text-[#121212] shadow-xl"
          >
            <div className="border-b-2 border-dashed border-[#121212] pb-2 text-center">
              <div className="text-sm font-bold uppercase tracking-widest">
                AUREA GASTRONOMIA
              </div>
              <div className="text-[10px] uppercase">
                Comanda de Produção • Cozinha
              </div>
            </div>

            <div className="my-2.5 space-y-1 border-b border-dashed border-[#121212]/60 pb-2.5">
              <div className="flex justify-between text-base font-extrabold">
                <span>MESA {String(activePrintOrder.tableNumber).padStart(2, '0')}</span>
                <span>#{activePrintOrder.id.toUpperCase()}</span>
              </div>
              {activePrintOrder.guestLabel && (
                <div className="text-[11px]">
                  Cliente/Ref: {activePrintOrder.guestLabel}
                </div>
              )}
              <div className="flex justify-between text-[11px]">
                <span>Garçom: {activePrintOrder.waiterName}</span>
                <span>{createdStr}</span>
              </div>
              <div className="text-[11px] font-bold uppercase">
                Praça: {activePrintOrder.station}
              </div>
            </div>

            <div className="my-3 border-b border-dashed border-[#121212]/60 pb-3">
              <div className="flex items-start justify-between gap-2 text-sm font-extrabold">
                <span>
                  {activePrintOrder.quantity}x {activePrintOrder.dishName}
                </span>
              </div>
              <div className="mt-2 rounded border border-[#121212] p-1.5 text-[11px] font-bold uppercase">
                OBS: {activePrintOrder.notes}
              </div>
            </div>

            <div className="text-center text-[10px]">
              <div>Tempo padrão estimado: {activePrintOrder.targetMinutes} min</div>
              <div className="mt-1 font-bold">*** CONFERIR BOQUETA ***</div>
            </div>
          </div>
        </div>

        {/* Ações do Modal */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C59B27] px-4 py-2.5 text-xs font-bold text-[#121212] transition hover:bg-[#d4aa34]"
          >
            <Printer className="h-4 w-4" />
            Imprimir Comanda
          </button>

          {activePrintOrder.status === 'Pendente' ? (
            <button
              type="button"
              onClick={() => {
                updateOrderStatus(activePrintOrder.id, 'Em Preparo');
                setActivePrintOrder(null);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#B85D43] bg-[#B85D43]/15 px-4 py-2.5 text-xs font-bold text-[#F5F2EB] transition hover:bg-[#B85D43]/30"
            >
              <Flame className="h-4 w-4 text-[#B85D43]" />
              Marcar Em Preparo
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                updateOrderStatus(activePrintOrder.id, 'Pronto para Servir');
                setActivePrintOrder(null);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25"
            >
              <CheckCircle2 className="h-4 w-4" />
              Marcar Pronto
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
