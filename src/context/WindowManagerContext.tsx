import React, { createContext, useContext, useState, useCallback } from 'react';
import { AppWindow, AppId, WindowPosition, WindowSize } from '../types/os';
import { useSound } from './SoundContext';

interface WindowManagerContextType {
  windows: AppWindow[];
  activeWindowId: string | null;
  openApp: (appKey: AppId, title?: string, iconName?: string, initialData?: any) => string;
  closeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  toggleMinimize: (id: string) => void;
  toggleMaximize: (id: string) => void;
  updatePosition: (id: string, position: WindowPosition) => void;
  updateSize: (id: string, size: WindowSize) => void;
  ariaAnnouncement: string;
}

const WindowManagerContext = createContext<WindowManagerContextType | null>(null);

export const WindowManagerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [windows, setWindows] = useState<AppWindow[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [topZIndex, setTopZIndex] = useState<number>(100);
  const [ariaAnnouncement, setAriaAnnouncement] = useState<string>('');
  const sound = useSound();

  const announce = (msg: string) => {
    setAriaAnnouncement(msg);
  };

  const focusWindow = useCallback((id: string) => {
    setActiveWindowId(id);
    setWindows((prev) =>
      prev.map((win) => {
        if (win.id === id) {
          const newZ = topZIndex + 1;
          setTopZIndex(newZ);
          return { ...win, zIndex: newZ, isMinimized: false };
        }
        return win;
      })
    );
  }, [topZIndex]);

  const openApp = useCallback(
    (appKey: AppId, customTitle?: string, customIcon?: string, initialData?: any): string => {
      sound.playWindowOpen();
      const existingSameApp = windows.find((w) => w.appKey === appKey && !initialData);
      
      if (existingSameApp) {
        focusWindow(existingSameApp.id);
        announce(`Focused ${existingSameApp.title}`);
        return existingSameApp.id;
      }

      const id = `${appKey}-${Date.now()}`;
      const newZ = topZIndex + 1;
      setTopZIndex(newZ);

      // Default cascade offset position
      const offset = (windows.length % 6) * 24;
      const initialPos: WindowPosition = {
        x: Math.max(20, Math.min(window.innerWidth - 650, 60 + offset)),
        y: Math.max(20, Math.min(window.innerHeight - 500, 60 + offset)),
      };

      const defaultSize: WindowSize = {
        width: 640,
        height: 480,
      };

      const windowTitle = customTitle || appKey.toUpperCase().replace('-', ' ');
      const windowIcon = customIcon || 'layout';

      const newWindow: AppWindow = {
        id,
        appKey,
        title: windowTitle,
        iconName: windowIcon,
        position: initialPos,
        size: defaultSize,
        minWidth: 320,
        minHeight: 240,
        isMinimized: false,
        isMaximized: false,
        zIndex: newZ,
        initialData,
      };

      setWindows((prev) => [...prev, newWindow]);
      setActiveWindowId(id);
      announce(`Opened window: ${windowTitle}`);

      return id;
    },
    [windows, topZIndex, sound, focusWindow]
  );

  const closeWindow = useCallback(
    (id: string) => {
      sound.playWindowClose();
      setWindows((prev) => {
        const winToClose = prev.find((w) => w.id === id);
        if (winToClose) announce(`Closed ${winToClose.title}`);
        const remaining = prev.filter((w) => w.id !== id);
        if (activeWindowId === id) {
          const topRemaining = [...remaining].sort((a, b) => b.zIndex - a.zIndex)[0];
          setActiveWindowId(topRemaining ? topRemaining.id : null);
        }
        return remaining;
      });
    },
    [activeWindowId, sound]
  );

  const toggleMinimize = useCallback(
    (id: string) => {
      sound.playClick();
      setWindows((prev) =>
        prev.map((win) => {
          if (win.id === id) {
            const nextMinimized = !win.isMinimized;
            announce(nextMinimized ? `Minimized ${win.title}` : `Restored ${win.title}`);
            return { ...win, isMinimized: nextMinimized };
          }
          return win;
        })
      );
    },
    [sound]
  );

  const toggleMaximize = useCallback(
    (id: string) => {
      sound.playClick();
      setWindows((prev) =>
        prev.map((win) => {
          if (win.id === id) {
            return { ...win, isMaximized: !win.isMaximized };
          }
          return win;
        })
      );
    },
    [sound]
  );

  const updatePosition = useCallback((id: string, position: WindowPosition) => {
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, position } : win))
    );
  }, []);

  const updateSize = useCallback((id: string, size: WindowSize) => {
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, size } : win))
    );
  }, []);

  return (
    <WindowManagerContext.Provider
      value={{
        windows,
        activeWindowId,
        openApp,
        closeWindow,
        focusWindow,
        toggleMinimize,
        toggleMaximize,
        updatePosition,
        updateSize,
        ariaAnnouncement,
      }}
    >
      {children}
      {/* Screen Reader Aria-Live Region */}
      <div
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        {ariaAnnouncement}
      </div>
    </WindowManagerContext.Provider>
  );
};

export const useWindowManager = () => {
  const context = useContext(WindowManagerContext);
  if (!context) throw new Error('useWindowManager must be used within a WindowManagerProvider');
  return context;
};
