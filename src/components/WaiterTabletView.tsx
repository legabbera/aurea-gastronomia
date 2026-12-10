import React, { useState } from 'react';
import {
  BellRing,
  CheckCircle2,
  Clock,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { Dish } from '../types/aurea';
import { formatBRL } from '../data/seed';
import { useAurea } from '../state/AureaStore';
import { DishDetailModal } from './DishDetailModal';

const CATEGORIES = [
  'Todos',
  'Entradas',
  'Principais',
  'Massas & Risotos',
  'Sobremesas',
] as const;

export const WaiterTabletView: React.FC = () => {
  const { dishes, tables, orders, updateOrderStatus } = useAurea();
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [selectedTableFilter, setSelectedTableFilter] = useState<number>(4);
  const [categoryFilter, setCategoryFilter] = useState<string>('Todos');

  // 4 Pratos Principais do Dia (sempre em linha de 4 colunas no tablet paisagem)
  const dailySpecials = dishes
    .filter((d) => d.available && d.isDailySpecial)
    .slice(0, 4);

  const otherDishes = dishes.filter((d) => {
    if (!d.available) return false;
    if (categoryFilter === 'Todos') return !d.isDailySpecial;
    return d.category === categoryFilter;
  });

  const readyAtPass = orders.filter((o) => o.status === 'Pronto para Servir');

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 px-4 py-6 sm:px-6">
      {/* Alerta da Boqueta se houver pratos prontos para servir */}
      {readyAtPass.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
              <BellRing className="h-4 w-4 animate-bounce" />
            </span>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                Boqueta &bull; Pratos Prontos para Servir ({readyAtPass.length})
              </div>
              <div className="text-xs text-[#D4CFC4]">
                {readyAtPass
                  .map(
                    (o) =>
                      `Mesa ${String(o.tableNumber).padStart(2, '0')}: ${o.quantity}x ${o.dishName}`
                  )
                  .join(' • ')}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {readyAtPass.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => updateOrderStatus(o.id, 'Entregue')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/50 bg-[#121212] px-3 py-1.5 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500 hover:text-[#121212]"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Servido M{String(o.tableNumber).padStart(2, '0')}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Barra rápida de seleção de Mesa ativa no Salão */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] p-4 sm:flex-row sm:items-center">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C59B27]">
            Atendimento em Salão (Tablet)
          </span>
          <h2 className="font-serif-display text-lg font-semibold text-[#F5F2EB]">
            Mesa pré-selecionada para lançamento rápido:{' '}
            <span className="font-mono-num text-[#C59B27]">
              Mesa {String(selectedTableFilter).padStart(2, '0')}
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {tables.slice(0, 12).map((t) => {
            const active = selectedTableFilter === t.tableNumber;
            const busy = t.status !== 'Livre';
            return (
              <button
                key={t.tableNumber}
                type="button"
                onClick={() => setSelectedTableFilter(t.tableNumber)}
                className={`rounded-xl border px-2.5 py-1.5 font-mono-num text-xs font-bold transition ${
                  active
                    ? 'border-[#C59B27] bg-[#C59B27] text-[#121212]'
                    : busy
                      ? 'border-[#B85D43]/40 bg-[#B85D43]/15 text-[#F5F2EB]'
                      : 'border-[#2C2C2C] bg-[#121212] text-[#A39E93] hover:border-[#C59B27]/50'
                }`}
              >
                {String(t.tableNumber).padStart(2, '0')}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3.2 VITRINE DE PRATOS DO DIA — OBRIGATORIAMENTE EM 4 COLUNAS NO TABLET PAISAGEM */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C59B27]">
              <Sparkles className="h-3.5 w-3.5" /> Sugestões do Chef
            </span>
            <h1 className="mt-1 font-serif-display text-2xl font-semibold text-[#F5F2EB] sm:text-3xl">
              Pratos do Dia
            </h1>
          </div>
          <p className="text-xs text-[#A39E93]">
            Toque em qualquer prato para abrir a ficha técnica, alergênicos e enviar à
            cozinha.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {dailySpecials.map((dish) => (
            <button
              key={dish.id}
              type="button"
              onClick={() => setSelectedDish(dish)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] text-left shadow-lg transition duration-200 hover:-translate-y-0.5 hover:border-[#C59B27]/70 hover:shadow-2xl active:scale-[0.99]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121212]">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-transparent to-black/25" />
                {dish.tag && (
                  <span className="absolute left-3 top-3 rounded-full border border-[#C59B27]/50 bg-[#121212]/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#C59B27] backdrop-blur-md">
                    {dish.tag}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="font-serif-display text-lg font-semibold leading-snug text-[#F5F2EB] group-hover:text-[#C59B27]">
                    {dish.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A39E93]">
                    {dish.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#2C2C2C] pt-3">
                  <span className="inline-flex items-center gap-1 font-mono-num text-[11px] text-[#A39E93]">
                    <Clock className="h-3 w-3 text-[#B85D43]" />
                    {dish.prepMinutes}m
                  </span>
                  <span className="font-mono-num text-base font-bold text-[#C59B27]">
                    {formatBRL(dish.price)}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Cardápio Completo da Casa (Complementar aos 4 Pratos do Dia) */}
      <section className="border-t border-[#2C2C2C] pt-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="h-4 w-4 text-[#C59B27]" />
            <h2 className="font-serif-display text-xl font-semibold text-[#F5F2EB]">
              Cardápio Completo AUREA
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  categoryFilter === cat
                    ? 'bg-[#C59B27] text-[#121212]'
                    : 'border border-[#2C2C2C] bg-[#1E1E1E] text-[#A39E93] hover:text-[#F5F2EB]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {otherDishes.map((dish) => (
            <button
              key={dish.id}
              type="button"
              onClick={() => setSelectedDish(dish)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#2C2C2C] bg-[#1E1E1E] text-left transition hover:border-[#C59B27]/60"
            >
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {dish.tag && (
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#121212]/80 px-2.5 py-0.5 text-[10px] font-semibold text-[#C59B27]">
                    {dish.tag}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between p-3.5">
                <div>
                  <h4 className="font-serif-display text-base font-semibold text-[#F5F2EB]">
                    {dish.name}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-[11px] text-[#A39E93]">
                    {dish.subtitle}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#2C2C2C] pt-2.5">
                  <span className="text-[11px] text-[#A39E93]">{dish.station}</span>
                  <span className="font-mono-num text-sm font-bold text-[#C59B27]">
                    {formatBRL(dish.price)}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {selectedDish && (
        <DishDetailModal
          dish={selectedDish}
          initialTable={selectedTableFilter}
          onClose={() => setSelectedDish(null)}
        />
      )}
    </div>
  );
};
