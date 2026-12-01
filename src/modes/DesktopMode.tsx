import React from 'react';
import { SystemMode } from '../types/os';
import { SkillsDashboard } from '../components/skills/SkillsDashboard';

interface DesktopModeProps {
  onSelectMode: (mode: SystemMode) => void;
}

export const DesktopMode: React.FC<DesktopModeProps> = ({ onSelectMode }) => {
  return (
    <div
      id="main-content"
      className="relative min-h-screen w-full select-none"
    >
      <SkillsDashboard onSelectMode={onSelectMode} />
    </div>
  );
};
