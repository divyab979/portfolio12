import React from 'react';
import { useTranslation } from 'react-i18next';
import { SystemMode } from '../../types/os';
import { useSettings } from '../../context/SettingsContext';
import { useSound } from '../../context/SoundContext';
import { useLanguage, SupportedLanguage } from '../../context/LanguageContext';
import { Gamepad2, Monitor, Disc3, FileText, Tv, Volume2, VolumeX, Globe } from 'lucide-react';

interface HeaderNavProps {
  currentMode: SystemMode;
  onSelectMode: (mode: SystemMode) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ currentMode, onSelectMode }) => {
  const { t } = useTranslation();
  const { crtEnabled, toggleCrt } = useSettings();
  const { isMuted, toggleMute } = useSound();
  const { language, setLanguage } = useLanguage();

  if (currentMode === 'boot' || currentMode === 'login' || currentMode === 'shutdown_transition') {
    return null;
  }

  return (
    <header
      role="banner"
      className="z-[99980] flex shrink-0 flex-wrap items-center justify-between gap-2 border-b-2 border-white border-b-[#808080] bg-[#c0c0c0] px-3 py-1.5 text-xs font-sans shadow-md select-none"
    >
      {/* Skip Navigation Link for WCAG Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[99999] focus:bg-[#000080] focus:text-white focus:px-4 focus:py-2 focus:font-bold focus:win-border-outset"
      >
        Skip to main content
      </a>

      {/* Main Mode Navigation Tabs */}
      <nav aria-label="System Modes" className="flex items-center space-x-1.5 flex-wrap">
        <button
          onClick={() => onSelectMode('journey')}
          className={`win-border-outset px-2.5 py-1 flex items-center space-x-1.5 font-bold transition-transform active:translate-y-[1px] ${
            currentMode === 'journey' ? 'bg-[#000080] text-white' : 'bg-[#c0c0c0] hover:bg-[#d4d0c8]'
          }`}
        >
          <Globe className="w-4 h-4 text-pink-400" />
          <span>Journey</span>
        </button>

        <button
          onClick={() => onSelectMode('game')}
          className={`win-border-outset px-2.5 py-1 flex items-center space-x-1.5 font-bold transition-transform active:translate-y-[1px] ${
            currentMode === 'game' ? 'bg-[#000080] text-white' : 'bg-[#c0c0c0] hover:bg-[#d4d0c8]'
          }`}
          aria-current={currentMode === 'game' ? 'page' : undefined}
        >
          <Gamepad2 className="w-4 h-4 text-yellow-400" />
          <span>Full Experience</span>
        </button>

        <button
          onClick={() => onSelectMode('paper')}
          className={`win-border-outset px-2.5 py-1 flex items-center space-x-1.5 font-bold transition-transform active:translate-y-[1px] ${
            currentMode === 'paper' ? 'bg-[#000080] text-white' : 'bg-[#c0c0c0] hover:bg-[#d4d0c8]'
          }`}
          aria-current={currentMode === 'paper' ? 'page' : undefined}
        >
          <FileText className="w-4 h-4 text-emerald-400" />
          <span>Resume</span>
        </button>

        <button
          onClick={() => onSelectMode('desktop')}
          className={`win-border-outset px-2.5 py-1 flex items-center space-x-1.5 font-bold transition-transform active:translate-y-[1px] ${
            currentMode === 'desktop' ? 'bg-[#000080] text-white' : 'bg-[#c0c0c0] hover:bg-[#d4d0c8]'
          }`}
          aria-current={currentMode === 'desktop' ? 'page' : undefined}
        >
          <Monitor className="w-4 h-4 text-cyan-300" />
          <span>Skills</span>
        </button>

        <button
          onClick={() => onSelectMode('videogame')}
          className={`win-border-outset px-2.5 py-1 flex items-center space-x-1.5 font-bold transition-transform active:translate-y-[1px] ${
            currentMode === 'videogame' ? 'bg-[#000080] text-white' : 'bg-[#c0c0c0] hover:bg-[#d4d0c8]'
          }`}
          aria-current={currentMode === 'videogame' ? 'page' : undefined}
        >
          <Disc3 className="w-4 h-4 text-purple-400" />
          <span>Projects</span>
        </button>
      </nav>

      {/* Global Quick Controls (CRT, Audio, Language) */}
      <div className="flex items-center space-x-2">
        {/* CRT Scanline Toggle */}
        <button
          onClick={toggleCrt}
          className={`win-border-outset px-2 py-1 flex items-center space-x-1 font-semibold ${
            crtEnabled ? 'bg-amber-100 text-amber-900 border-amber-500' : 'bg-[#c0c0c0]'
          }`}
          title="Toggle CRT Scanline Overlay"
          aria-label="Toggle CRT Scanlines"
        >
          <Tv className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t('nav.crt')}</span>
        </button>

        {/* Audio Mute Toggle */}
        <button
          onClick={toggleMute}
          className={`win-border-outset px-2 py-1 flex items-center space-x-1 font-semibold ${
            isMuted ? 'bg-red-100 text-red-900' : 'bg-[#c0c0c0]'
          }`}
          title="Toggle Sound Effects"
          aria-label="Toggle Sound"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-600" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{isMuted ? t('nav.mute') : t('nav.unmute')}</span>
        </button>

        {/* Language Selector Dropdown */}
        <div className="flex items-center space-x-1 win-border-inset px-1 py-0.5 bg-white">
          <Globe className="w-3.5 h-3.5 text-blue-800" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
            className="bg-transparent font-bold outline-none cursor-pointer text-xs"
            aria-label="Select Language"
          >
            <option value="en">EN</option>
            <option value="pt">PT</option>
            <option value="es">ES</option>
          </select>
        </div>
      </div>
    </header>
  );
};
