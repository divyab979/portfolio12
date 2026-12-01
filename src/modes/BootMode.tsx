import React, { useState, useEffect } from 'react';
import { useSound } from '../context/SoundContext';

interface BootModeProps {
  onComplete: () => void;
}

export const BootMode: React.FC<BootModeProps> = ({ onComplete }) => {
  const [ram, setRam] = useState<number>(0);
  const [stage, setStage] = useState<number>(0);
  const sound = useSound();

  useEffect(() => {
    sound.playBootChime();

    // RAM counter animation
    const interval = setInterval(() => {
      setRam((prev) => {
        if (prev >= 65536) {
          clearInterval(interval);
          return 65536;
        }
        return prev + 4096;
      });
    }, 50);

    // Progressive BIOS text stages
    const timer1 = setTimeout(() => setStage(1), 1200);
    const timer2 = setTimeout(() => setStage(2), 2200);
    const timer3 = setTimeout(() => setStage(3), 3200);
    const timer4 = setTimeout(() => onComplete(), 4200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [sound, onComplete]);

  // Allow pressing ESC or ENTER to immediately skip boot screen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  return (
    <div
      onClick={onComplete}
      className="fixed inset-0 bg-black text-green-500 font-mono text-sm p-8 flex flex-col justify-between select-none cursor-pointer z-[99999]"
    >
      <div className="space-y-3">
        <div className="flex justify-between border-b border-green-800 pb-2">
          <span className="font-bold text-base">RETRO PC BIOS v4.06 (C) 1998</span>
          <span>SYSTEM CHIPSET 80486-DX4</span>
        </div>

        <div className="space-y-1 pt-2">
          <div>Award Plug and Play System BIOS Extension v1.0A</div>
          <div>Copyright (C) 1998 Award Software, Inc.</div>
        </div>

        <div className="pt-4 text-white font-bold">
          RAM TEST: <span className="text-yellow-400 font-mono text-lg">{ram} KB</span> OK
        </div>

        {stage >= 1 && (
          <div className="space-y-1 text-gray-300">
            <div>Detecting Primary Master ... HARD DISK 2.4GB [IDE 0]</div>
            <div>Detecting Primary Slave  ... CD-ROM DRIVE [IDE 1]</div>
          </div>
        )}

        {stage >= 2 && (
          <div className="space-y-1 text-green-400">
            <div>Loading Operating System Kernel ...</div>
            <div>Initializing Window Manager and Synthesizer Audio ...</div>
          </div>
        )}

        {stage >= 3 && (
          <div className="text-yellow-300 font-bold animate-pulse pt-2">
            System Check Complete! Launching Retro Desktop Shell...
          </div>
        )}
      </div>

      {/* Footer Instructions */}
      <div className="flex justify-between text-gray-500 text-xs border-t border-green-900 pt-2">
        <span>Press ESC or Click anywhere to Skip</span>
        <span>DEL: Entering BIOS Setup</span>
      </div>
    </div>
  );
};
