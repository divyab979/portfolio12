import React, { useState, useEffect, useRef } from 'react';
import { useWindowManager } from '../../context/WindowManagerContext';
import { useSound } from '../../context/SoundContext';
import { useSettings } from '../../context/SettingsContext';
import { AppId, SystemMode } from '../../types/os';
import { APP_REGISTRY } from '../../config/appRegistry';
import {
  Monitor,
  Power,
  FolderGit2,
  FileText,
  Palette,
  Calculator,
  MessageSquareCode,
  FileBadge2,
  Globe,
  Sliders,
  Bomb,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface TaskbarProps {
  onSelectMode: (mode: SystemMode) => void;
}

export const Taskbar: React.FC<TaskbarProps> = ({ onSelectMode }) => {
  const { windows, activeWindowId, openApp, focusWindow, toggleMinimize } = useWindowManager();
  const { isMuted, toggleMute } = useSound();
  const { crtEnabled, toggleCrt } = useSettings();
  const [isStartOpen, setIsStartOpen] = useState<boolean>(false);
  const [timeStr, setTimeStr] = useState<string>('');
  const startMenuRef = useRef<HTMLDivElement | null>(null);
  const sound = useSound();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 10000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (startMenuRef.current && !startMenuRef.current.contains(e.target as Node)) {
        setIsStartOpen(false);
      }
    };
    if (isStartOpen) {
      window.addEventListener('mousedown', handleClickOutside);
    }
    return () => window.removeEventListener('mousedown', handleClickOutside);
  }, [isStartOpen]);

  const toggleStartMenu = () => {
    sound.playClick();
    setIsStartOpen((prev) => !prev);
  };

  const handleLaunchApp = (appKey: AppId) => {
    sound.playClick();
    openApp(appKey);
    setIsStartOpen(false);
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case 'folder-git2': return <FolderGit2 className="w-4 h-4 text-yellow-500" />;
      case 'file-text': return <FileText className="w-4 h-4 text-gray-700" />;
      case 'palette': return <Palette className="w-4 h-4 text-pink-600" />;
      case 'calculator': return <Calculator className="w-4 h-4 text-blue-700" />;
      case 'message-square-code': return <MessageSquareCode className="w-4 h-4 text-emerald-600" />;
      case 'file-badge-2': return <FileBadge2 className="w-4 h-4 text-amber-600" />;
      case 'globe': return <Globe className="w-4 h-4 text-cyan-600" />;
      case 'sliders': return <Sliders className="w-4 h-4 text-orange-600" />;
      case 'bomb': return <Bomb className="w-4 h-4 text-red-600" />;
      default: return <Monitor className="w-4 h-4 text-blue-900" />;
    }
  };

  return (
    <div
      role="region"
      aria-label="Windows Taskbar"
      className="fixed bottom-0 left-0 right-0 h-9 bg-[#c0c0c0] border-t-2 border-white border-t-[#dfdfdf] flex items-center justify-between px-1 z-[99990] select-none text-xs font-sans"
    >
      {/* Start Button & Menu */}
      <div className="relative flex items-center space-x-1" ref={startMenuRef}>
        <button
          onClick={toggleStartMenu}
          aria-expanded={isStartOpen}
          className={`win-border-outset px-3 py-1 flex items-center space-x-1.5 font-bold active:translate-y-[1px] ${
            isStartOpen ? 'bg-[#808080] text-white border-inset' : 'bg-[#c0c0c0] text-black'
          }`}
        >
          <div className="w-4 h-4 bg-gradient-to-tr from-red-600 via-green-600 to-blue-600 rounded-sm flex items-center justify-center font-extrabold text-[10px] text-white">
            田
          </div>
          <span>Start</span>
        </button>

        {/* Start Menu Popup Dropdown */}
        {isStartOpen && (
          <div className="absolute bottom-10 left-0 w-64 win-border-outset bg-[#c0c0c0] shadow-2xl flex z-[99999]">
            {/* Left Vertical Windows Banner */}
            <div className="w-8 bg-[#000080] flex flex-col justify-end p-1">
              <span className="transform -rotate-90 origin-bottom-left text-white font-bold tracking-widest text-sm whitespace-nowrap mb-6">
                RETRO OS 95
              </span>
            </div>

            {/* Right Menu Items List */}
            <div className="flex-1 py-1 text-black font-sans text-xs">
              <div className="px-2 py-1 font-bold text-gray-700 border-b border-gray-400 mb-1">
                Applications
              </div>

              {Object.values(APP_REGISTRY).map((app) => (
                <button
                  key={app.id}
                  onClick={() => handleLaunchApp(app.id)}
                  className="w-full px-3 py-1.5 flex items-center space-x-2.5 hover:bg-[#000080] hover:text-white text-left"
                >
                  {renderIcon(app.iconName)}
                  <span>{app.title}</span>
                </button>
              ))}

              <div className="border-t border-gray-400 my-1.5" />

              <button
                onClick={() => {
                  sound.playClick();
                  onSelectMode('shutdown_transition');
                  setIsStartOpen(false);
                }}
                className="w-full px-3 py-1.5 flex items-center space-x-2.5 hover:bg-[#000080] hover:text-white text-left text-red-900 font-bold"
              >
                <Power className="w-4 h-4 text-red-600" />
                <span>Shut Down...</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Taskbar Active Windows List */}
      <div className="flex-1 flex items-center space-x-1 px-2 overflow-x-auto">
        {windows.map((win) => {
          const isActive = activeWindowId === win.id && !win.isMinimized;
          return (
            <button
              key={win.id}
              onClick={() => {
                sound.playClick();
                if (win.isMinimized) {
                  focusWindow(win.id);
                } else if (isActive) {
                  toggleMinimize(win.id);
                } else {
                  focusWindow(win.id);
                }
              }}
              className={`max-w-[160px] flex-1 px-2 py-1 flex items-center space-x-1.5 text-left truncate font-bold ${
                isActive
                  ? 'win-border-inset bg-white text-black'
                  : 'win-border-outset bg-[#c0c0c0] text-black hover:bg-[#d4d0c8]'
              }`}
            >
              {renderIcon(win.iconName)}
              <span className="truncate">{win.title}</span>
            </button>
          );
        })}
      </div>

      {/* System Tray (Clock, Sound, CRT) */}
      <div className="win-border-inset px-2 py-1 bg-[#c0c0c0] flex items-center space-x-2 text-gray-800">
        <button onClick={toggleCrt} title="Toggle CRT Overlay">
          <Monitor className={`w-3.5 h-3.5 ${crtEnabled ? 'text-green-700' : 'text-gray-400'}`} />
        </button>
        <button onClick={toggleMute} title="Toggle Sound">
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-600" /> : <Volume2 className="w-3.5 h-3.5 text-black" />}
        </button>
        <span className="font-mono text-[11px] font-bold pl-1">{timeStr}</span>
      </div>
    </div>
  );
};
