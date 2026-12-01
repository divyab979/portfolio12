import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { SystemMode } from '../types/os';
import { Direction, Position, InteractableObject } from '../types/rpg';
import { useSound } from '../context/SoundContext';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

interface GameModeProps {
  onSelectMode: (mode: SystemMode) => void;
}

const INTERACTABLES: InteractableObject[] = [
  {
    id: 'terminal',
    name: 'Retro PC Terminal',
    x: 180,
    y: 100,
    width: 80,
    height: 70,
    targetMode: 'desktop',
    description: 'Open the retro desktop skills view',
    icon: 'monitor',
  },
  {
    id: 'console',
    name: 'PlayStation 2 Console',
    x: 420,
    y: 100,
    width: 80,
    height: 70,
    targetMode: 'videogame',
    description: 'Browse projects (Game Boy shelf)',
    icon: 'disc3',
  },
  {
    id: 'desk',
    name: 'Developer Desk',
    x: 300,
    y: 280,
    width: 100,
    height: 70,
    targetMode: 'paper',
    description: 'Open the printable resume',
    icon: 'fileText',
  },
];

export const GameMode: React.FC<GameModeProps> = ({ onSelectMode }) => {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [playerPos, setPlayerPos] = useState<Position>({ x: 340, y: 200 });
  const [direction, setDirection] = useState<Direction>('down');
  const [nearbyObject, setNearbyObject] = useState<InteractableObject | null>(null);
  const sound = useSound();

  const MOVE_SPEED = 8;
  const ROOM_BOUNDS = { minX: 60, maxX: 620, minY: 60, maxY: 380 };

  // Keyboard Movement Event Handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      let newX = playerPos.x;
      let newY = playerPos.y;
      let newDir: Direction = direction;

      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        newY = Math.max(ROOM_BOUNDS.minY, playerPos.y - MOVE_SPEED);
        newDir = 'up';
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        newY = Math.min(ROOM_BOUNDS.maxY, playerPos.y + MOVE_SPEED);
        newDir = 'down';
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        newX = Math.max(ROOM_BOUNDS.minX, playerPos.x - MOVE_SPEED);
        newDir = 'left';
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        newX = Math.min(ROOM_BOUNDS.maxX, playerPos.x + MOVE_SPEED);
        newDir = 'right';
      } else if (e.key === ' ' || e.key === 'Enter') {
        if (nearbyObject && nearbyObject.targetMode) {
          sound.playClick();
          onSelectMode(nearbyObject.targetMode);
        }
        return;
      } else {
        return;
      }

      setPlayerPos({ x: newX, y: newY });
      setDirection(newDir);
      sound.playStep();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [playerPos, direction, nearbyObject, sound, onSelectMode]);

  // Check proximity to interactable objects
  useEffect(() => {
    const found = INTERACTABLES.find((obj) => {
      const dx = playerPos.x - (obj.x + obj.width / 2);
      const dy = playerPos.y - (obj.y + obj.height / 2);
      const dist = Math.sqrt(dx * dx + dy * dy);
      return dist < 75;
    });
    setNearbyObject(found || null);
  }, [playerPos]);

  // Canvas 2D Pixel Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear background
    ctx.fillStyle = '#22252a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Isometric / Grid Room Floor
    ctx.fillStyle = '#3a3e47';
    ctx.fillRect(40, 40, 640, 360);

    // Checkerboard floor tile pattern
    for (let r = 40; r < 400; r += 40) {
      for (let c = 40; c < 680; c += 40) {
        if ((r / 40 + c / 40) % 2 === 0) {
          ctx.fillStyle = '#444954';
          ctx.fillRect(c, r, 40, 40);
        }
      }
    }

    // Draw Room Walls
    ctx.fillStyle = '#1b1d22';
    ctx.fillRect(40, 0, 640, 40);

    // Draw Furniture / Interactables
    INTERACTABLES.forEach((obj) => {
      // Base Furniture Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.fillRect(obj.x + 4, obj.y + obj.height - 6, obj.width, 10);

      if (obj.id === 'terminal') {
        // PC Terminal Desk
        ctx.fillStyle = '#8b5a2b';
        ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
        // Monitor Screen
        ctx.fillStyle = '#000080';
        ctx.fillRect(obj.x + 15, obj.y + 10, 50, 35);
        ctx.fillStyle = '#00ffff';
        ctx.fillText('OS 95', obj.x + 25, obj.y + 32);
      } else if (obj.id === 'console') {
        // PS2 Console Table
        ctx.fillStyle = '#1e1e1e';
        ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
        ctx.fillStyle = '#0000ff';
        ctx.fillRect(obj.x + 10, obj.y + 20, 60, 20);
        ctx.fillStyle = '#ffffff';
        ctx.font = '10px monospace';
        ctx.fillText('PS2', obj.x + 30, obj.y + 35);
      } else if (obj.id === 'desk') {
        // Developer Paper Desk
        ctx.fillStyle = '#654321';
        ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(obj.x + 20, obj.y + 15, 30, 40);
        ctx.fillStyle = '#000000';
        ctx.fillRect(obj.x + 60, obj.y + 20, 25, 30);
      }

      // Highlight pulse if player is near
      if (nearbyObject?.id === obj.id) {
        ctx.strokeStyle = '#ffff00';
        ctx.lineWidth = 3;
        ctx.strokeRect(obj.x - 2, obj.y - 2, obj.width + 4, obj.height + 4);
      }
    });

    // Draw Player Avatar
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(playerPos.x, playerPos.y + 12, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body
    ctx.fillStyle = '#000080';
    ctx.fillRect(playerPos.x - 10, playerPos.y - 10, 20, 20);

    // Head
    ctx.fillStyle = '#ffcc99';
    ctx.beginPath();
    ctx.arc(playerPos.x, playerPos.y - 18, 10, 0, Math.PI * 2);
    ctx.fill();

    // Facing indicator eyes
    ctx.fillStyle = '#000000';
    if (direction === 'down') {
      ctx.fillRect(playerPos.x - 4, playerPos.y - 18, 2, 2);
      ctx.fillRect(playerPos.x + 2, playerPos.y - 18, 2, 2);
    } else if (direction === 'up') {
      // Back of head
    } else if (direction === 'left') {
      ctx.fillRect(playerPos.x - 6, playerPos.y - 18, 2, 2);
    } else if (direction === 'right') {
      ctx.fillRect(playerPos.x + 4, playerPos.y - 18, 2, 2);
    }
  }, [playerPos, direction, nearbyObject]);

  const handleMobileMove = (dir: Direction) => {
    let newX = playerPos.x;
    let newY = playerPos.y;

    if (dir === 'up') newY = Math.max(ROOM_BOUNDS.minY, playerPos.y - MOVE_SPEED * 2);
    if (dir === 'down') newY = Math.min(ROOM_BOUNDS.maxY, playerPos.y + MOVE_SPEED * 2);
    if (dir === 'left') newX = Math.max(ROOM_BOUNDS.minX, playerPos.x - MOVE_SPEED * 2);
    if (dir === 'right') newX = Math.min(ROOM_BOUNDS.maxX, playerPos.x + MOVE_SPEED * 2);

    setPlayerPos({ x: newX, y: newY });
    setDirection(dir);
    sound.playStep();
  };

  return (
    <div id="main-content" className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto bg-[#17121F] p-3 text-[#FFF5E9] sm:p-4">
      <div className="relative win-border-outset bg-[#24182F] p-2 sm:p-3 shadow-2xl max-w-full">
        <canvas
          ref={canvasRef}
          width={720}
          height={440}
          className="max-w-full h-auto border-2 border-[#111014] bg-[#22252a]"
        />

        {/* Speech Bubble Proximity Prompt */}
        {nearbyObject && (
          <div className="absolute top-4 left-1/2 z-10 max-w-[90%] -translate-x-1/2 win-border-outset bg-[#FFF5E9] px-3 py-2 text-xs font-bold text-[#111014] shadow-lg sm:px-4">
            <span>{nearbyObject.description}</span>
            <button
              type="button"
              onClick={() => nearbyObject.targetMode && onSelectMode(nearbyObject.targetMode)}
              className="ml-2 win-border-outset bg-[#000080] px-2 py-0.5 text-white"
            >
              [SPACE] {t('rpg.interact')}
            </button>
          </div>
        )}
      </div>

      {/* Control Help & On-screen Virtual D-Pad */}
      <div className="mt-3 flex w-full max-w-[720px] flex-wrap items-center justify-between gap-3 rounded-lg border border-[#6D527C]/40 bg-[#24182F] p-3 text-xs text-[#C8BEC9]">
        <div className="space-y-1">
          <p className="font-bold text-[#F47FA6]">{t('rpg.title')}</p>
          <p className="leading-relaxed">{t('rpg.instructions')}</p>
        </div>

        {/* On-screen D-Pad for Touch/Mobile Devices */}
        <div className="flex items-center space-x-2">
          <div className="grid grid-cols-3 gap-1 w-28 h-20">
            <div />
            <button
              onClick={() => handleMobileMove('up')}
              className="win-border-outset bg-gray-700 hover:bg-gray-600 flex items-center justify-center p-1"
            >
              <ArrowUp className="w-4 h-4 text-white" />
            </button>
            <div />
            <button
              onClick={() => handleMobileMove('left')}
              className="win-border-outset bg-gray-700 hover:bg-gray-600 flex items-center justify-center p-1"
            >
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={() => handleMobileMove('down')}
              className="win-border-outset bg-gray-700 hover:bg-gray-600 flex items-center justify-center p-1"
            >
              <ArrowDown className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={() => handleMobileMove('right')}
              className="win-border-outset bg-gray-700 hover:bg-gray-600 flex items-center justify-center p-1"
            >
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
