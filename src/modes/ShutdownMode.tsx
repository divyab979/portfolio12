import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSound } from '../context/SoundContext';
import { Power, RotateCcw } from 'lucide-react';

interface ShutdownModeProps {
  onRestart: () => void;
}

export const ShutdownMode: React.FC<ShutdownModeProps> = ({ onRestart }) => {
  const { t } = useTranslation();
  const sound = useSound();

  const handleRestartClick = () => {
    sound.playClick();
    onRestart();
  };

  return (
    <div className="fixed inset-0 bg-black text-amber-500 font-sans flex flex-col items-center justify-center p-6 select-none z-[99999]">
      <div className="max-w-xl text-center space-y-8 animate-fade-in">
        <div className="w-20 h-20 mx-auto rounded-full bg-amber-950/60 border-2 border-amber-500 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.3)]">
          <Power className="w-10 h-10 text-amber-400" />
        </div>

        <h1 className="text-3xl font-extrabold tracking-wide text-amber-400 leading-tight">
          {t('shutdown.title')}
        </h1>

        <p className="text-sm text-amber-600 font-mono">
          System state saved to virtual CMOS memory.
        </p>

        <div>
          <button
            onClick={handleRestartClick}
            className="win-border-outset px-6 py-3 bg-[#c0c0c0] text-black font-extrabold text-sm flex items-center space-x-2 mx-auto hover:bg-white active:translate-y-[1px]"
          >
            <RotateCcw className="w-5 h-5 text-blue-900" />
            <span>{t('shutdown.restart')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
