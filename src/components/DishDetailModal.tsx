import React, { useState } from 'react';
import {
  AlertTriangle,
  ChefHat,
  Clock,
  Minus,
  Plus,
  Send,
  Sparkles,
  Utensils,
  Wine,
  X,
} from 'lucide-react';
import { Dish } from '../types/aurea';
import { formatBRL } from '../data/seed';
import { useAurea } from '../state/AureaStore';

interface DishDetailModalProps {
  dish: Dish | null;
  initialTable?: number;
  onClose: () => void;
}

const QUICK_NOTES = [
  'Sem cebola',
  'Ponto da carne: ao ponto menos',
  'Ponto da carne: bem passado',
  'Molho à parte',
  'Alergia severa — atenção',
];

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  dish,
  initialTable = 4,
  onClose,
}) => {
  const { tables, sendOrderToKitchen } = useAurea();
  const [selectedTable, setSelectedTable] = useState<number>(initialTable);
  const [guestLabel, setGuestLabel] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  if (!dish) return null;

  const appendQuickNote = (chip: string) => {
    setNotes((prev) => (prev.trim() ? `${prev.trim()} • ${chip}` : chip));
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    sendOrderToKitchen({
      tableNumber: selectedTable,
      guestLabel,
      dish,
      quantity,
      notes,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6">
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#2C2C2C] bg-[#1E1E1E] shadow-2xl lg:grid lg:grid-cols-12">
        {/* Botão Fechar */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#121212]/80 text-[#F5F2EB] backdrop-blur-md transition hover:border-[#C59B27] hover:text-[#C59B27]"
          aria-label="Fechar detalhes do prato"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Coluna Esquerda: Foto Ampliada + Ficha Técnica Sensorial */}
        <div className="overflow-y-auto border-b border-[#2C2C2C] bg-[#161616] lg:col-span-6 lg:border-b-0 lg:border-r">
          <div className="relative h-60 w-full overflow-hidden sm:h-72">
            <img
              src={dish.image}
              alt={dish.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-black/30" />
            {dish.tag && (
              <span className="absolute left-4 top-4 rounded-full border border-[#C59B27]/50 bg-[#121212]/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C59B27] backdrop-blur-md">
                {dish.tag}
              </span>
            )}
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C59B27]">
                  {dish.category} &bull; {dish.station}
                </span>
                <h2 className="mt-1 font-serif-display text-2xl font-semibold text-[#F5F2EB]">
                  {dish.name}
                </h2>
              </div>
              <span className="font-mono-num shrink-0 rounded-xl border border-[#C59B27]/40 bg-[#121212]/85 px-3 py-1.5 text-base font-bold text-[#C59B27]">
                {formatBRL(dish.price)}
              </span>
            </div>
          </div>

          <div className="space-y-4 p-5">
            {/* Descrição Sensorial */}
            <div>
              <h4 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C59B27]">
                <Sparkles className="h-3.5 w-3.5" /> Argumento Sensorial (Salão)
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#D4CFC4]">
                {dish.sensoryDescription}
              </p>
            </div>

            {/* Ingredientes */}
            <div>
              <h4 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#A39E93]">
                <Utensils className="h-3.5 w-3.5 text-[#C59B27]" /> Ingredientes Principais
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {dish.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-lg border border-[#2C2C2C] bg-[#1E1E1E] px-2.5 py-1 text-xs text-[#F5F2EB]"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Alergênicos */}
            {dish.allergens.length > 0 && (
              <div className="rounded-2xl border border-[#B85D43]/40 bg-[#B85D43]/10 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e3866c]">
                  <AlertTriangle className="h-4 w-4" /> Alerta de Alergênicos
                </div>
                <p className="mt-1 text-xs text-[#F5F2EB]">
                  {dish.allergens.join(' • ')}
                </p>
              </div>
            )}

            {/* Preparo & Harmonização */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#A39E93]">
                  <ChefHat className="h-3.5 w-3.5 text-[#C59B27]" /> Preparo &amp; Tempo
                </div>
                <p className="mt-1 text-xs text-[#F5F2EB]">{dish.prepMethod}</p>
                <div className="mt-1.5 flex items-center gap-1 font-mono-num text-xs font-bold text-[#C59B27]">
                  <Clock className="h-3.5 w-3.5" /> {dish.prepMinutes} min médios
                </div>
              </div>

              <div className="rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#A39E93]">
                  <Wine className="h-3.5 w-3.5 text-[#C59B27]" /> Harmonização
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#F5F2EB]">
                  {dish.pairingSuggestion}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Coluna Direita: Controles do Pedido (Ação do Garçom) */}
        <form
          onSubmit={handleConfirm}
          className="flex flex-col justify-between overflow-y-auto p-5 lg:col-span-6 lg:p-6"
        >
          <div className="space-y-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C59B27]">
                Lançamento de Comanda
              </span>
              <h3 className="mt-1 font-serif-display text-xl font-semibold text-[#F5F2EB]">
                Enviar Pedido para a Cozinha
              </h3>
            </div>

            {/* Seletor obrigatório da Mesa (01 a 20) */}
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#D4CFC4]">
                Número da Mesa (Obrigatório) *
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {tables.map((t) => {
                  const selected = selectedTable === t.tableNumber;
                  const occupied = t.status !== 'Livre';
                  return (
                    <button
                      key={t.tableNumber}
                      type="button"
                      onClick={() => setSelectedTable(t.tableNumber)}
                      className={`relative rounded-xl border py-2 font-mono-num text-xs font-bold transition ${
                        selected
                          ? 'border-[#C59B27] bg-[#C59B27] text-[#121212] shadow-md'
                          : occupied
                            ? 'border-[#B85D43]/40 bg-[#B85D43]/10 text-[#F5F2EB] hover:border-[#C59B27]/70'
                            : 'border-[#2C2C2C] bg-[#121212] text-[#A39E93] hover:border-[#C59B27]/50 hover:text-[#F5F2EB]'
                      }`}
                    >
                      M{String(t.tableNumber).padStart(2, '0')}
                      {occupied && !selected && (
                        <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#B85D43]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Identificação opcional cliente/cadeira */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#D4CFC4]">
                  Cliente / Cadeira (Opcional)
                </label>
                <input
                  type="text"
                  value={guestLabel}
                  onChange={(e) => setGuestLabel(e.target.value)}
                  placeholder="Ex: Cadeira 02 / Sr. Marcos"
                  className="w-full rounded-xl border border-[#2C2C2C] bg-[#121212] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder-[#6B675E] outline-none focus:border-[#C59B27]"
                />
              </div>

              {/* Controle de Quantidade (- 1 +) */}
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#D4CFC4]">
                  Quantidade
                </label>
                <div className="flex h-[42px] items-center justify-between rounded-xl border border-[#2C2C2C] bg-[#121212] px-2">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E1E1E] text-[#F5F2EB] transition hover:bg-[#2C2C2C]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-mono-num text-base font-bold text-[#F5F2EB]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E1E1E] text-[#F5F2EB] transition hover:bg-[#2C2C2C]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Observações da Cozinha */}
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#D4CFC4]">
                Observações da Cozinha
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: Sem cebola, ponto da carne bem passado, molho à parte..."
                className="w-full rounded-xl border border-[#2C2C2C] bg-[#121212] p-3 text-sm text-[#F5F2EB] placeholder-[#6B675E] outline-none focus:border-[#C59B27]"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK_NOTES.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => appendQuickNote(chip)}
                    className="rounded-lg border border-[#2C2C2C] bg-[#121212] px-2.5 py-1 text-[11px] font-medium text-[#A39E93] transition hover:border-[#C59B27]/50 hover:text-[#C59B27]"
                  >
                    + {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-[#2C2C2C] pt-4">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-[#A39E93]">
                Total para Mesa {String(selectedTable).padStart(2, '0')}
              </span>
              <strong className="font-mono-num text-xl font-bold text-[#C59B27]">
                {formatBRL(dish.price * quantity)}
              </strong>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#C59B27] px-5 py-3.5 text-sm font-extrabold text-[#121212] shadow-lg shadow-[#C59B27]/20 transition hover:bg-[#d4aa34] active:scale-[0.99]"
            >
              <Send className="h-4 w-4" />
              Adicionar ao Pedido / Enviar para Cozinha
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
