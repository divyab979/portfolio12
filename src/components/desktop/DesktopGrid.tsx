import React, { useState } from 'react';
import { useWindowManager } from '../../context/WindowManagerContext';
import { AppId } from '../../types/os';
import { APP_REGISTRY } from '../../config/appRegistry';
import {
  FolderGit2,
  FileText,
  Palette,
  Calculator,
  MessageSquareCode,
  FileBadge2,
  Globe,
  Sliders,
  Bomb,
  HardDrive,
} from 'lucide-react';

interface DesktopIcon {
  appKey: AppId;
  title: string;
  iconName: string;
}

const DESKTOP_ICONS: DesktopIcon[] = [
  { appKey: 'file-explorer', title: 'File Explorer', iconName: 'folder-git2' },
  { appKey: 'notepad', title: 'Notepad', iconName: 'file-text' },
  { appKey: 'paint', title: 'Paint', iconName: 'palette' },
  { appKey: 'calculator', title: 'Calculator', iconName: 'calculator' },
  { appKey: 'messenger', title: 'AI Assistant', iconName: 'message-square-code' },
  { appKey: 'resume-viewer', title: 'Resume CV', iconName: 'file-badge-2' },
  { appKey: 'mini-browser', title: 'Web Browser', iconName: 'globe' },
  { appKey: 'settings', title: 'Control Panel', iconName: 'sliders' },
  { appKey: 'minesweeper', title: 'Minesweeper', iconName: 'bomb' },
];

export const DesktopGrid: React.FC = () => {
  const { openApp } = useWindowManager();
  const [selectedApp, setSelectedApp] = useState<AppId | null>(null);

  const renderIcon = (name: string) => {
    switch (name) {
      case 'folder-git2': return <FolderGit2 className="w-9 h-9 text-yellow-400 drop-shadow-md" />;
      case 'file-text': return <FileText className="w-9 h-9 text-gray-200 drop-shadow-md" />;
      case 'palette': return <Palette className="w-9 h-9 text-pink-400 drop-shadow-md" />;
      case 'calculator': return <Calculator className="w-9 h-9 text-blue-300 drop-shadow-md" />;
      case 'message-square-code': return <MessageSquareCode className="w-9 h-9 text-emerald-400 drop-shadow-md" />;
      case 'file-badge-2': return <FileBadge2 className="w-9 h-9 text-[#ffd700] drop-shadow-md" />;
      case 'globe': return <Globe className="w-9 h-9 text-cyan-300 drop-shadow-md" />;
      case 'sliders': return <Sliders className="w-9 h-9 text-orange-400 drop-shadow-md" />;
      case 'bomb': return <Bomb className="w-9 h-9 text-red-400 drop-shadow-md" />;
      default: return <HardDrive className="w-9 h-9 text-gray-300 drop-shadow-md" />;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, appKey: AppId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openApp(appKey);
    }
  };

  return (
    <div
      role="region"
      aria-label="Desktop Icons Grid"
      className="p-4 grid grid-flow-col grid-rows-6 gap-6 auto-cols-max z-10 select-none outline-none"
    >
      {DESKTOP_ICONS.map((item, index) => {
        const appDef = APP_REGISTRY[item.appKey];
        const isSelected = selectedApp === item.appKey;

        return (
          <button
            key={item.appKey}
            tabIndex={index === 0 ? 0 : -1}
            onClick={() => setSelectedApp(item.appKey)}
            onDoubleClick={() => openApp(item.appKey)}
            onKeyDown={(e) => handleKeyDown(e, item.appKey)}
            className={`w-24 h-22 flex flex-col items-center justify-center p-2 rounded focus:outline-none transition-colors ${
              isSelected
                ? 'bg-[#000080]/80 text-white ring-1 ring-dotted ring-white'
                : 'hover:bg-white/10 text-white'
            }`}
          >
            {renderIcon(item.iconName)}
            <span className="mt-1 text-center font-sans text-xs font-semibold leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
              {appDef?.title || item.title}
            </span>
          </button>
        );
      })}
    </div>
  );
};
