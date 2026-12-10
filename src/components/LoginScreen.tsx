import React, { useState } from 'react';
import {
  ChefHat,
  Crown,
  Lock,
  Mail,
  Receipt,
  Sparkles,
  UtensilsCrossed,
  ArrowRight,
} from 'lucide-react';
import { AureaLogo } from './AureaLogo';
import { useAurea } from '../state/AureaStore';
import { UserRole } from '../types/aurea';

const QUICK_ROLES: {
  role: UserRole;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}[] = [
  {
    role: 'owner',
    title: 'Dono / Gerente',
    subtitle: 'Dashboard financeiro, métricas, cardápio e equipe',
    icon: Crown,
    accent: 'border-[#C59B27]/40 hover:border-[#C59B27] hover:bg-[#C59B27]/10',
  },
  {
    role: 'cashier',
    title: 'Caixa',
    subtitle: 'Fechamento de contas, mesas abertas e recibos',
    icon: Receipt,
    accent: 'border-emerald-500/30 hover:border-emerald-400 hover:bg-emerald-500/10',
  },
  {
    role: 'waiter',
    title: 'Garçom (Tablet)',
    subtitle: 'Cardápio do dia, anotação e envio p/ cozinha',
    icon: UtensilsCrossed,
    accent: 'border-[#B85D43]/40 hover:border-[#B85D43] hover:bg-[#B85D43]/10',
  },
  {
    role: 'kitchen',
    title: 'Cozinha (KDS)',
    subtitle: 'Painel de preparo ao vivo e comanda térmica 80mm',
    icon: ChefHat,
    accent: 'border-amber-400/30 hover:border-amber-300 hover:bg-amber-400/10',
  },
];

export const LoginScreen: React.FC = () => {
  const { loginAsRole, loginWithCredentials } = useAurea();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginWithCredentials(email || 'carlos.salao@aureagastronomia.com.br');
  };

  return (
    <div className="grid min-h-screen bg-[#121212] text-[#F5F2EB] lg:grid-cols-2">
      {/* LADO ESQUERDO (50%): Fotografia gastronômica HD + Overlay + Boas-vindas */}
      <div className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-12">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85"
          alt="Salão Aurea Gastronomia"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/65 to-[#121212]/50" />

        <div className="relative z-10">
          <AureaLogo size="md" />
        </div>

        <div className="relative z-10 max-w-lg">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C59B27]/40 bg-[#121212]/70 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C59B27] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" /> Serviço de Salão &amp; Alta Cozinha
          </span>
          <h1 className="mt-5 font-serif-display text-4xl font-semibold leading-tight text-[#F5F2EB] xl:text-5xl">
            Cada detalhe à mesa, orquestrado com precisão da boqueta ao salão.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#D4CFC4]">
            Seja bem-vindo à operação digital da{' '}
            <strong className="text-[#C59B27]">AUREA Gastronomia</strong>. Cardápio
            sensorial para tablets, envio instantâneo para as praças da cozinha e
            fechamento sincronizado em tempo real.
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#A39E93]">
          <span>20 Mesas • 4 Praças de Preparo • Comanda Térmica 80mm</span>
          <span className="font-mono-num text-[#C59B27]">v1.0 • Antigravity</span>
        </div>
      </div>

      {/* LADO DIREITO (50%): Formulário + Acesso Rápido (4 Perfis Demo) */}
      <div className="flex flex-col justify-center bg-[#121212] px-5 py-10 sm:px-10 lg:px-14">
        <div className="mx-auto w-full max-w-lg">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <AureaLogo size="sm" />
          </div>

          <div className="rounded-3xl border border-[#2C2C2C] bg-[#1E1E1E] p-6 shadow-2xl sm:p-8">
            <h2 className="font-serif-display text-2xl font-semibold text-[#F5F2EB] sm:text-3xl">
              Acesso Operacional
            </h2>
            <p className="mt-1.5 text-sm text-[#A39E93]">
              Entre com sua credencial ou selecione um perfil no modo demonstração.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#D4CFC4]">
                  E-mail ou ID do Colaborador
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#A39E93]" />
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="carlos.salao@aureagastronomia.com.br"
                    className="w-full rounded-xl border border-[#2C2C2C] bg-[#121212] py-2.5 pl-10 pr-4 text-sm text-[#F5F2EB] placeholder-[#6B675E] outline-none transition focus:border-[#C59B27]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#D4CFC4]">
                  Senha / PIN
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#A39E93]" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-[#2C2C2C] bg-[#121212] py-2.5 pl-10 pr-4 text-sm text-[#F5F2EB] placeholder-[#6B675E] outline-none transition focus:border-[#C59B27]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C59B27] px-5 py-3 text-sm font-bold text-[#121212] shadow-lg shadow-[#C59B27]/15 transition hover:bg-[#d4aa34] active:scale-[0.99]"
              >
                Entrar no Sistema
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Acesso Rápido (Modo Demonstração) — 4 Perfis */}
            <div className="mt-8 border-t border-[#2C2C2C] pt-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C59B27]">
                  ⚡ Acesso Rápido (Modo Demonstração)
                </span>
                <span className="text-[11px] text-[#A39E93]">1 clique</span>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {QUICK_ROLES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.role}
                      type="button"
                      onClick={() => loginAsRole(item.role)}
                      className={`group flex items-start gap-3 rounded-2xl border bg-[#121212] p-3.5 text-left transition active:scale-[0.98] ${item.accent}`}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1E1E1E] text-[#C59B27] transition group-hover:scale-105">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#F5F2EB]">
                          {item.title}
                        </div>
                        <div className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#A39E93]">
                          {item.subtitle}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
