import React, { useState, useRef } from 'react';
import { useWindowManager } from '../../context/WindowManagerContext';
import { APP_REGISTRY } from '../../config/appRegistry';
import { AppWindow } from '../../types/os';
import { Minus, Square, Copy, X } from 'lucide-react';

export const WindowManager: React.FC = () => {
  const { windows, activeWindowId, closeWindow, focusWindow, toggleMinimize, toggleMaximize, updatePosition, updateSize } =
    useWindowManager();

  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [resizingId, setResizingId] = useState<string | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; posX: number; posY: number }>({ x: 0, y: 0, posX: 0, posY: 0 });
  const resizeStartRef = useRef<{ x: number; y: number; w: number; h: number }>({ x: 0, y: 0, w: 0, h: 0 });

  // Drag Titlebar handlers
  const handleTitleMouseDown = (e: React.MouseEvent, win: AppWindow) => {
    if (win.isMaximized) return;
    focusWindow(win.id);
    setDraggingId(win.id);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      posX: win.position.x,
      posY: win.position.y,
    };
  };

  // Resize corner handler
  const handleResizeMouseDown = (e: React.MouseEvent, win: AppWindow) => {
    e.stopPropagation();
    if (win.isMaximized) return;
    focusWindow(win.id);
    setResizingId(win.id);
    resizeStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      w: win.size.width,
      h: win.size.height,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggingId) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      updatePosition(draggingId, {
        x: Math.max(0, dragStartRef.current.posX + dx),
        y: Math.max(0, dragStartRef.current.posY + dy),
      });
    } else if (resizingId) {
      const dx = e.clientX - resizeStartRef.current.x;
      const dy = e.clientY - resizeStartRef.current.y;
      const targetWin = windows.find((w) => w.id === resizingId);
      const minW = targetWin?.minWidth || 300;
      const minH = targetWin?.minHeight || 200;
      updateSize(resizingId, {
        width: Math.max(minW, resizeStartRef.current.w + dx),
        height: Math.max(minH, resizeStartRef.current.h + dy),
      });
    }
  };

  const handleMouseUp = () => {
    setDraggingId(null);
    setResizingId(null);
  };

  return (
    <div
      className="fixed inset-0 pointer-events-none z-20 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {windows.map((win) => {
        if (win.isMinimized) return null;

        const isActive = activeWindowId === win.id;
        const appDef = APP_REGISTRY[win.appKey];
        const AppComponent = appDef?.component;

        const windowStyle: React.CSSProperties = win.isMaximized
          ? {
              top: 0,
              left: 0,
              width: '100vw',
              height: 'calc(100vh - 36px)',
              zIndex: win.zIndex,
            }
          : {
              top: win.position.y,
              left: win.position.x,
              width: win.size.width,
              height: win.size.height,
              zIndex: win.zIndex,
            };

        return (
          <div
            key={win.id}
            style={windowStyle}
            onMouseDown={() => focusWindow(win.id)}
            className="absolute pointer-events-auto win-border-outset bg-[#c0c0c0] flex flex-col shadow-2xl overflow-hidden text-xs select-none"
          >
            {/* Title Bar Drag Handle */}
            <div
              onMouseDown={(e) => handleTitleMouseDown(e, win)}
              className={`win-titlebar ${!isActive ? 'inactive' : ''} cursor-move`}
            >
              <div className="flex items-center space-x-1.5 truncate">
                <span className="truncate font-bold">{win.title}</span>
              </div>

              {/* Window Controls (Minimize, Maximize, Close) */}
              <div className="flex items-center space-x-1" onMouseDown={(e) => e.stopPropagation()}>
                <button
                  onClick={() => toggleMinimize(win.id)}
                  aria-label={`Minimize ${win.title}`}
                  className="win-border-outset w-5 h-4 bg-[#c0c0c0] text-black flex items-center justify-center font-bold active:translate-y-[1px]"
                >
                  <Minus className="w-3 h-3 text-black" />
                </button>

                {appDef?.resizable !== false && (
                  <button
                    onClick={() => toggleMaximize(win.id)}
                    aria-label={win.isMaximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
                    className="win-border-outset w-5 h-4 bg-[#c0c0c0] text-black flex items-center justify-center font-bold active:translate-y-[1px]"
                  >
                    {win.isMaximized ? <Copy className="w-3 h-3 text-black" /> : <Square className="w-3 h-3 text-black" />}
                  </button>
                )}

                <button
                  onClick={() => closeWindow(win.id)}
                  aria-label={`Close ${win.title}`}
                  className="win-border-outset w-5 h-4 bg-[#c0c0c0] text-black hover:bg-red-600 hover:text-white flex items-center justify-center font-bold active:translate-y-[1px]"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Inner Window App Content Body */}
            <div className="flex-1 p-1 bg-[#c0c0c0] overflow-hidden">
              {AppComponent ? (
                <AppComponent windowId={win.id} initialData={win.initialData} />
              ) : (
                <div className="p-4 text-center text-red-600 font-bold">App Not Found</div>
              )}
            </div>

            {/* Resizable Corner Handle */}
            {!win.isMaximized && appDef?.resizable !== false && (
              <div
                onMouseDown={(e) => handleResizeMouseDown(e, win)}
                className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize flex items-end justify-end p-0.5"
              >
                <div className="w-2 h-2 border-r-2 border-b-2 border-gray-800" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
