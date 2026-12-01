import React from 'react';
import { useSettings } from '../context/SettingsContext';
import { useSound } from '../context/SoundContext';
import { useLanguage, SupportedLanguage } from '../context/LanguageContext';
import { Sliders, Volume2, VolumeX, Monitor, Languages, Palette } from 'lucide-react';

export const SettingsApp: React.FC<{ windowId: string }> = () => {
  const { crtEnabled, toggleCrt, crtCurvature, setCrtCurvature, wallpaper, setWallpaper } = useSettings();
  const { isMuted, volume, setVolume, toggleMute } = useSound();
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] font-sans text-xs select-none p-3 space-y-4 overflow-y-auto">
      {/* Title Header */}
      <div className="win-border-outset p-2.5 bg-[#000080] text-white flex items-center space-x-2">
        <Sliders className="w-5 h-5 text-yellow-400" />
        <span className="font-bold text-sm">Control Panel & OS Settings</span>
      </div>

      {/* Group 1: CRT Display & Visual Effects */}
      <div className="win-border-outset p-3 bg-[#d4d0c8] space-y-2">
        <div className="font-bold text-blue-900 flex items-center space-x-1.5 border-b pb-1">
          <Monitor className="w-4 h-4 text-black" />
          <span>Display & Retro CRT Scanlines</span>
        </div>
        <div className="flex flex-col space-y-2 pt-1">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={crtEnabled}
              onChange={toggleCrt}
              className="w-4 h-4"
            />
            <span className="font-semibold">Enable CRT Scanlines Overlay Filter</span>
          </label>

          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={crtCurvature}
              onChange={(e) => setCrtCurvature(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="font-semibold">Enable CRT Screen Curvature Shadow</span>
          </label>
        </div>
      </div>

      {/* Group 2: Desktop Wallpaper */}
      <div className="win-border-outset p-3 bg-[#d4d0c8] space-y-2">
        <div className="font-bold text-blue-900 flex items-center space-x-1.5 border-b pb-1">
          <Palette className="w-4 h-4 text-black" />
          <span>Desktop Background Wallpaper</span>
        </div>
        <div className="grid grid-cols-5 gap-2 pt-1">
          {[
            { id: 'teal', label: 'Classic Teal', color: '#008080' },
            { id: 'blue', label: 'Navy Blue', color: '#004080' },
            { id: 'plum', label: 'Retro Plum', color: '#4a235a' },
            { id: 'matrix', label: 'Matrix Dark', color: '#051905' },
            { id: 'black', label: 'Pure Black', color: '#000000' },
          ].map((wp) => (
            <button
              key={wp.id}
              onClick={() => setWallpaper(wp.id)}
              className={`win-border-outset p-2 flex flex-col items-center space-y-1 ${
                wallpaper === wp.id ? 'bg-[#000080] text-white font-bold' : 'bg-[#c0c0c0]'
              }`}
            >
              <div className="w-8 h-6 border border-black" style={{ backgroundColor: wp.color }} />
              <span className="text-[10px] text-center">{wp.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Group 3: Audio & Synthesizer Sound */}
      <div className="win-border-outset p-3 bg-[#d4d0c8] space-y-2">
        <div className="font-bold text-blue-900 flex items-center space-x-1.5 border-b pb-1">
          {isMuted ? <VolumeX className="w-4 h-4 text-red-600" /> : <Volume2 className="w-4 h-4 text-black" />}
          <span>Audio Synthesizer & Sound FX</span>
        </div>
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={toggleMute}
            className={`win-border-outset px-3 py-1.5 flex items-center space-x-1 font-bold ${
              isMuted ? 'bg-red-700 text-white' : 'bg-[#c0c0c0]'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{isMuted ? 'Sound Muted' : 'Sound Enabled'}</span>
          </button>

          <div className="flex items-center space-x-2">
            <span>Volume:</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-32 cursor-pointer"
            />
            <span className="font-mono w-8 text-right">{Math.round(volume * 100)}%</span>
          </div>
        </div>
      </div>

      {/* Group 4: Language Switcher */}
      <div className="win-border-outset p-3 bg-[#d4d0c8] space-y-2">
        <div className="font-bold text-blue-900 flex items-center space-x-1.5 border-b pb-1">
          <Languages className="w-4 h-4 text-black" />
          <span>System Language (i18n)</span>
        </div>
        <div className="flex space-x-2 pt-1">
          {[
            { code: 'en', label: 'English (US)' },
            { code: 'pt', label: 'Português (BR)' },
            { code: 'es', label: 'Español (ES)' },
          ].map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code as SupportedLanguage)}
              className={`win-border-outset px-3 py-1.5 flex-1 font-bold ${
                language === lang.code ? 'bg-[#000080] text-white' : 'bg-[#c0c0c0]'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
