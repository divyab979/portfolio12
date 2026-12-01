import React from 'react';
import { SystemMode } from '../types/os';
import { useSound } from '../context/SoundContext';

import experienceImg from '../assets/experience.png';
import resumeImg from '../assets/resume.png';
import skillsImg from '../assets/skills.png';
import projectsImg from '../assets/projects.png';

interface JourneySelectionModeProps {
  onSelectMode: (mode: SystemMode) => void;
}

export const JourneySelectionMode: React.FC<JourneySelectionModeProps> = ({
  onSelectMode,
}) => {
  const sound = useSound();

  const handleSelect = (mode: SystemMode) => {
    sound.playClick();
    onSelectMode(mode);
  };

  const journeys: { mode: SystemMode; label: string; image: string; alt: string }[] = [
    { mode: 'game', label: 'Full Experience', image: experienceImg, alt: 'Pixel room hub' },
    { mode: 'paper', label: 'Resume', image: resumeImg, alt: 'Resume document' },
    { mode: 'desktop', label: 'Skills', image: skillsImg, alt: 'Skills inventory' },
    { mode: 'videogame', label: 'Projects', image: projectsImg, alt: 'Project cartridges' },
  ];

  return (
    <div className="fixed inset-0 z-[99998] flex flex-col items-center justify-center overflow-y-auto p-4 sm:p-8 font-arcade select-none backdrop-blur-2xl bg-[#17121F]/65 border-[6px] border-[#6D527C]/30 shadow-[inset_0_0_120px_rgba(23,18,31,0.7)]">
      <div className="relative z-10 mb-10 sm:mb-14 text-center space-y-3">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#FFF9F5] tracking-wide drop-shadow-[0_6px_18px_rgba(0,0,0,0.9)]">
          Choose a section
        </h1>
        <p className="text-sm sm:text-base text-[#C8BEC9] max-w-md mx-auto leading-relaxed">
          Same portfolio, different views. Pick what you want to explore first.
        </p>
        <div className="w-24 h-1 bg-[#F47FA6] mx-auto rounded-full shadow-[0_0_12px_rgba(244,127,166,0.6)]" />
      </div>

      <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 px-4 pb-8">
        {journeys.map(({ mode, label, image, alt }) => (
          <button
            key={mode}
            type="button"
            onClick={() => handleSelect(mode)}
            className="group flex flex-col items-center justify-center gap-4 focus:outline-none transition-transform duration-200 motion-safe:hover:scale-[1.04] active:scale-[0.98]"
          >
            <div className="w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center p-3 bg-[#24182F]/70 border-2 border-[#6D527C]/50 rounded-3xl transition-colors duration-200 group-hover:border-[#F47FA6] group-hover:bg-[#352341] group-focus-visible:border-[#F47FA6] overflow-hidden">
              <img
                src={image}
                alt={alt}
                className="w-full h-full object-contain [image-rendering:pixelated]"
              />
            </div>
            <span className="text-base sm:text-xl font-bold text-[#FFF5E9] group-hover:text-[#F47FA6] transition-colors">
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
