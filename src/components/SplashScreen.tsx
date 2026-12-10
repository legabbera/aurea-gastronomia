import React, { useEffect, useState } from 'react';
import { AureaLogo } from './AureaLogo';
import { useAurea } from '../state/AureaStore';

export const SplashScreen: React.FC = () => {
  const { setScreen } = useAurea();
  const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in');

  useEffect(() => {
    // 1.0s Fade-In -> 1.5s visível -> 1.0s Fade-Out -> Login
    const holdTimer = setTimeout(() => setPhase('hold'), 1000);
    const outTimer = setTimeout(() => setPhase('out'), 2500);
    const doneTimer = setTimeout(() => setScreen('login'), 3500);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(outTimer);
      clearTimeout(doneTimer);
    };
  }, [setScreen]);

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#121212] px-6">
      {/* Brilho sutil dourado de fundo */}
      <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#C59B27]/10 blur-[120px]" />

      <div
        className={`relative z-10 flex flex-col items-center text-center ${
          phase === 'out' ? 'animate-aurea-out' : 'animate-aurea-in'
        }`}
      >
        <AureaLogo size="lg" showTagline />
        <div className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-[#C59B27]/60 to-transparent" />
        <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.35em] text-[#A39E93]">
          Experiência de Salão &amp; Cozinha de Precisão
        </p>
      </div>

      <button
        type="button"
        onClick={() => setScreen('login')}
        className="absolute bottom-8 right-8 text-xs font-medium tracking-wider text-[#A39E93]/70 transition hover:text-[#C59B27]"
      >
        Pular introdução →
      </button>
    </div>
  );
};
