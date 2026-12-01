import React, { useState } from 'react';
import { SystemMode } from '../types/os';
import { useSound } from '../context/SoundContext';
import { 
  Heart, 
  Gamepad2, 
  Sparkles,
  Calendar,
  Layers,
  Code,
  ExternalLink,
  Trophy
} from 'lucide-react';

interface ProjectInfo {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  techStack: string[];
  status: string;
  completedDate: string;
  liveUrl: string;
  githubUrl: string;
  themeColor: string;
  cartridgeColor: string; // Tailwind class color for cartridge
}

const PROJECTS_LIST: ProjectInfo[] = [
  {
    id: 'rydzee',
    title: 'RYDZEE',
    subtitle: 'RIDE. CONNECT. REPEAT.',
    tagline: 'RIDE-SHARING APP',
    description:
      'Full-stack ride-sharing app: accounts for riders and drivers, trip flow, and the usual supporting pieces (maps, payments, ratings). Links below are placeholders until you wire real URLs.',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
    status: 'DEPLOYED',
    completedDate: 'May 2024',
    liveUrl: 'https://rydzee.demo',
    githubUrl: 'https://github.com/diviya/rydzee',
    themeColor: '#F47FA6',
    cartridgeColor: 'bg-[#F47FA6]'
  },
  {
    id: 'aatman',
    title: 'AATMAN',
    subtitle: 'WELLNESS PLATFORM',
    tagline: 'WELLNESS APP',
    description:
      'Wellness product covering health check-ins, schedules, and content for mental and physical health. Frontend-heavy React build with a Node API.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js'],
    status: 'DEPLOYED',
    completedDate: 'Jan 2024',
    liveUrl: 'https://aatman.demo',
    githubUrl: 'https://github.com/diviya/aatman',
    themeColor: '#B58BC7',
    cartridgeColor: 'bg-[#B58BC7]'
  },
  {
    id: 'gameup',
    title: 'GAMEUP',
    subtitle: 'GAMING PLATFORM',
    tagline: 'TOURNAMENT HUB',
    description:
      'Multi-game tournament site with matchmaking hooks, leaderboards, and live updates over WebSockets.',
    techStack: ['React', 'TypeScript', 'Socket.io', 'Node.js', 'MongoDB'],
    status: 'DEPLOYED',
    completedDate: 'Nov 2023',
    liveUrl: 'https://gameup.demo',
    githubUrl: 'https://github.com/diviya/gameup',
    themeColor: '#85c3ff',
    cartridgeColor: 'bg-[#85c3ff]'
  },
  {
    id: 'metro',
    title: 'METRO',
    subtitle: 'TRANSIT WEBSITE',
    tagline: 'TRANSIT MAP SITE',
    description:
      'Static transit site with a Leaflet map, station info, and live-ish schedule data from external APIs.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Leaflet.js', 'API Integration'],
    status: 'DEPLOYED',
    completedDate: 'Aug 2023',
    liveUrl: 'https://metro.demo',
    githubUrl: 'https://github.com/diviya/metro',
    themeColor: '#FF9FBD',
    cartridgeColor: 'bg-[#FF9FBD]'
  }
];

interface VideoGameModeProps {
  onSelectMode?: (mode: SystemMode) => void;
}

export const VideoGameMode: React.FC<VideoGameModeProps> = () => {
  const sound = useSound();
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const activeProject = PROJECTS_LIST[selectedIndex];

  const handlePrev = () => {
    sound.playClick();
    setSelectedIndex((prev) => (prev === 0 ? PROJECTS_LIST.length - 1 : prev - 1));
  };

  const handleNext = () => {
    sound.playClick();
    setSelectedIndex((prev) => (prev === PROJECTS_LIST.length - 1 ? 0 : prev + 1));
  };

  const handleSelectProject = (index: number) => {
    sound.playClick();
    setSelectedIndex(index);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto border-[6px] border-[#3a204c] bg-[#120a1c] p-3 font-arcade text-[#FFF5E9] select-none sm:p-5">
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
        
        {/* ================= LEFT COLUMN: GAME LIBRARY ================= */}
        <div className="lg:col-span-3 flex flex-col justify-between h-full bg-[#1e102e] border-2 border-[#54306d] rounded-2xl p-3.5 shadow-lg overflow-hidden">
          <div className="flex-1 flex flex-col">
            {/* Header Title */}
            <div className="w-full flex items-center justify-between pb-2 border-b border-[#43265a] mb-3 text-xs sm:text-sm text-[#F47FA6] font-bold">
              <span className="flex items-center space-x-1.5 font-black uppercase">
                <Gamepad2 className="w-4 h-4" />
                <span>Game Library</span>
              </span>
              <Sparkles className="w-4 h-4 text-[#B58BC7]" />
            </div>
            
            <p className="text-[10px] text-[#B58BC7] tracking-widest uppercase mb-4">SELECT A GAME</p>

            {/* Cartridges Shelf Grid (Strictly no dots or pills under it) */}
            <div className="grid grid-cols-2 gap-3 relative flex-1 min-h-0 items-start overflow-y-auto pr-1">
              {PROJECTS_LIST.map((project, idx) => {
                const isSelected = selectedIndex === idx;
                return (
                  <button
                    key={project.id}
                    onClick={() => handleSelectProject(idx)}
                    className={`group relative flex flex-col items-center justify-center p-2 rounded-xl border-2 transition-all duration-200 transform hover:scale-105 active:scale-95 ${
                      isSelected 
                        ? 'border-[#F47FA6] bg-[#352341] shadow-[0_0_12px_rgba(244,127,166,0.6)]' 
                        : 'border-[#6D527C] bg-[#140b1f] hover:border-[#B58BC7]'
                    }`}
                  >
                    {/* Cartridge Ridge Top (Shows empty slot outline if inserted in Gameboy) */}
                    <div className={`w-12 h-2 rounded-t-sm border border-[#6D527C]/30 -mt-1 mb-1.5 transition-all ${
                      isSelected ? 'bg-transparent border-dashed opacity-40' : 'bg-[#24182F]'
                    }`} />
                    
                    {/* Cartridge Title label */}
                    <span className={`text-[10px] font-black tracking-wide ${isSelected ? 'text-[#F47FA6] line-through opacity-60' : 'text-[#FFF5E9]'}`}>
                      {project.title}
                    </span>
                    
                    {/* Cartridge Icon badge */}
                    <div className="w-10 h-10 mt-1 flex items-center justify-center rounded-lg bg-[#24182F] border border-[#4A315C] shadow-inner group-hover:bg-[#352341]">
                      {isSelected ? (
                        <span className="text-[8px] text-[#F47FA6] font-bold uppercase tracking-tighter">IN USE</span>
                      ) : (
                        <>
                          {project.id === 'rydzee' && <Code className="w-5 h-5 text-[#F47FA6]" />}
                          {project.id === 'aatman' && <Heart className="w-5 h-5 text-[#B58BC7]" />}
                          {project.id === 'gameup' && <Trophy className="w-5 h-5 text-[#85c3ff]" />}
                          {project.id === 'metro' && <Layers className="w-5 h-5 text-[#FF9FBD]" />}
                        </>
                      )}
                    </div>

                    <span className="text-[8px] text-[#B58BC7] mt-1.5">{project.subtitle}</span>
                  </button>
                );
              })}
            </div>
          </div>


        </div>

        {/* ================= CENTER COLUMN: THE GAMEBOY CONSOLE ================= */}
        <div className="lg:col-span-5 flex flex-col justify-center items-center h-full bg-[#1e102e] border-2 border-[#54306d] rounded-2xl p-4 shadow-lg overflow-hidden relative">
          
          {/* Game Boy Shell Outer Container (Wider & Longer) */}
          <div className="w-full max-w-[420px] h-[98%] bg-[#8A75A0] border-4 border-[#5A4570] rounded-3xl p-5 shadow-[0_20px_45px_rgba(0,0,0,0.85),inset_0_2px_4px_rgba(255,255,255,0.3)] flex flex-col justify-between items-center relative z-10">
            
            {/* Dynamic Inserted Game Cartridge Chip Sticking Out From Top Slot */}
            <div className={`absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-6 rounded-t-lg border-2 border-[#5A4570] border-b-0 shadow-lg flex items-center justify-center transition-all duration-300 z-[-1] ${activeProject.cartridgeColor}`}>
              <span className="text-[8px] font-black text-[#120a1c] tracking-widest">{activeProject.title}</span>
            </div>

            {/* Screen Bezel Area (Dark Grey Border) */}
            <div className="w-full bg-[#3a3642] border-4 border-[#2f2b35] rounded-2xl p-4 shadow-inner flex flex-col items-center relative">
              
              {/* Screen Bezel Top Bar with Screen Guard Lines */}
              <div className="w-full flex items-center justify-between text-[7px] text-[#8c8894] font-bold mb-2 px-1">
                <span className="flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ab5574] motion-safe:animate-pulse" />
                  <span className="text-red-400 font-extrabold">POWER</span>
                </span>
                <span className="tracking-widest">DOT MATRIX WITH STEREO SOUND</span>
              </div>

              {/* Handheld Screen Display Box */}
              <div className="w-full aspect-[4/3] bg-[#b49ba8]/20 border-4 border-[#25222b] rounded-lg p-2.5 relative shadow-inner flex flex-col justify-between overflow-hidden">
                
                {/* Screen Header */}
                <div className="flex justify-between items-center text-[10px] text-[#FF9FBD] font-bold pb-1 border-b border-[#25222b]/40">
                  <span>{activeProject.title}</span>
                  <span className="text-[#85c3ff] text-[8px]">{activeProject.subtitle}</span>
                </div>

                {/* Dummy Screen Image (Fallback included) */}
                <div className="flex-1 min-h-0 w-full my-2.5 rounded border border-[#25222b] relative bg-[#120a1c]">
                  <img
                    src={`/project_${activeProject.id}_screen.png`}
                    alt={activeProject.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback image URL
                      e.currentTarget.src = "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80";
                    }}
                  />
                </div>

                {/* Screen Footer tag */}
                <div className="text-center text-[9px] text-[#FFF5E9]/80 uppercase tracking-widest font-black">
                  {activeProject.tagline}
                </div>
              </div>
            </div>

            {/* D-Pad & A/B Action Keys panel */}
            <div className="w-full flex items-center justify-between mt-6 px-3">
              
              {/* Retro Cross D-Pad */}
              <div className="relative w-20 h-20 flex items-center justify-center">
                <div className="w-18 h-5.5 bg-[#25222b] border-2 border-[#120a1c] rounded shadow absolute" />
                <div className="w-5.5 h-18 bg-[#25222b] border-2 border-[#120a1c] rounded shadow absolute" />
                {/* D-pad click controls */}
                <button onClick={handlePrev} className="absolute left-0 w-6 h-6 hover:bg-[#352341]/40 rounded active:scale-95 z-10" />
                <button onClick={handleNext} className="absolute right-0 w-6 h-6 hover:bg-[#352341]/40 rounded active:scale-95 z-10" />
                <div className="w-4 h-4 bg-[#120a1c] rounded-full z-20" />
              </div>

              {/* Diagonal A / B Action Buttons */}
              <div className="flex items-center space-x-4 transform -rotate-12">
                {/* B Button */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => window.open(activeProject.githubUrl, '_blank')}
                    className="w-11 h-11 bg-[#ab5574] hover:bg-[#c96c8d] border-2 border-[#120a1c] rounded-full shadow-[0_4px_6px_rgba(0,0,0,0.5)] active:scale-90 flex items-center justify-center text-[#FFF5E9] font-black text-sm"
                  >
                    B
                  </button>
                  <span className="text-[7px] text-[#FFF5E9] font-black mt-1">CODE</span>
                </div>

                {/* A Button */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => window.open(activeProject.liveUrl, '_blank')}
                    className="w-11 h-11 bg-[#ab5574] hover:bg-[#c96c8d] border-2 border-[#120a1c] rounded-full shadow-[0_4px_6px_rgba(0,0,0,0.5)] active:scale-90 flex items-center justify-center text-[#FFF5E9] font-black text-sm"
                  >
                    A
                  </button>
                  <span className="text-[7px] text-[#FFF5E9] font-black mt-1">LIVE</span>
                </div>
              </div>
            </div>

            {/* Select & Start Pill Buttons */}
            <div className="flex space-x-6 mt-6 mb-1">
              <div className="flex flex-col items-center">
                <button onClick={handlePrev} className="w-10 h-3 bg-[#3a3642] rounded-full border border-[#120a1c] active:scale-95 shadow transform -rotate-12" />
                <span className="text-[7px] text-[#FFF5E9] mt-1 font-bold">SELECT</span>
              </div>
              <div className="flex flex-col items-center">
                <button onClick={handleNext} className="w-10 h-3 bg-[#3a3642] rounded-full border border-[#120a1c] active:scale-95 shadow transform -rotate-12" />
                <span className="text-[7px] text-[#FFF5E9] mt-1 font-bold">START</span>
              </div>
            </div>

            {/* Grille holes on bottom right, cat icon on bottom left */}
            <div className="w-full flex items-center justify-between px-6 pb-1 opacity-60">
              {/* Heart Cat icon */}
              <Heart className="w-4 h-4 text-[#FFF9F5]/40 fill-current" />
              
              {/* Speaker Grille lines */}
              <div className="flex space-x-1.5 transform rotate-28">
                <div className="w-1 h-7 bg-[#5A4570] rounded-full" />
                <div className="w-1 h-7 bg-[#5A4570] rounded-full" />
                <div className="w-1 h-7 bg-[#5A4570] rounded-full" />
                <div className="w-1 h-7 bg-[#5A4570] rounded-full" />
              </div>
            </div>
          </div>



        </div>

        {/* ================= RIGHT COLUMN: ABOUT THIS PROJECT & STATS ================= */}
        <div className="lg:col-span-4 flex flex-col justify-between h-full gap-4 overflow-hidden">
          
          {/* Project Details Panel */}
          <div className="bg-[#1e102e] border-2 border-[#54306d] rounded-2xl p-4.5 shadow-lg flex-1 flex flex-col justify-between overflow-hidden">
            <div>
              {/* Title */}
              <div className="flex items-center space-x-2 text-xs sm:text-sm text-[#F47FA6] font-bold pb-2 border-b border-[#43265a] mb-3">
                <Heart className="w-4 h-4 fill-current text-[#F47FA6]" />
                <span>ABOUT THIS PROJECT</span>
              </div>

              {/* Description Paragraph */}
              <p className="text-xs sm:text-sm text-[#FFF5E9] leading-relaxed mb-4">
                {activeProject.description}
              </p>

              {/* Split Tech Stack & Status Details */}
              <div className="grid grid-cols-12 gap-3 pt-3 border-t border-[#43265a]">
                
                {/* Tech Stack List */}
                <div className="col-span-7 space-y-2">
                  <h4 className="text-[10px] text-[#B58BC7] font-extrabold uppercase">TECH STACK</h4>
                  <div className="space-y-1.5 text-xs">
                    {activeProject.techStack.map((tech) => (
                      <div key={tech} className="flex items-center space-x-1.5 text-[#FFF5E9] font-medium">
                        <Code className="w-3.5 h-3.5 text-[#85c3ff]" />
                        <span>{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status & Completed date */}
                <div className="col-span-5 space-y-3.5 border-l border-[#43265a] pl-3">
                  {/* Status */}
                  <div className="space-y-1">
                    <h4 className="text-[10px] text-[#B58BC7] font-extrabold uppercase">STATUS</h4>
                    <div className="flex items-center space-x-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      <span className="text-[11px] font-black text-emerald-400">{activeProject.status}</span>
                    </div>
                  </div>

                  {/* Completed */}
                  <div className="space-y-1">
                    <h4 className="text-[10px] text-[#B58BC7] font-extrabold uppercase">COMPLETED</h4>
                    <div className="flex items-center space-x-1.5 text-xs text-[#FFF5E9]">
                      <Calendar className="w-3.5 h-3.5 text-[#FF9FBD]" />
                      <span>{activeProject.completedDate}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Action Buttons Link */}
            <div className="flex items-center gap-3 mt-4">
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#F47FA6] hover:bg-[#FF9FBD] text-[#120a1c] font-black py-2.5 rounded-xl flex items-center justify-center space-x-1.5 transition-transform active:scale-95 shadow-md text-xs sm:text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>A LIVE DEMO</span>
              </a>

              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#2a173f] hover:bg-[#40235e] border border-[#5c357b] text-[#FFF5E9] font-black py-2.5 rounded-xl flex items-center justify-center space-x-1.5 transition-transform active:scale-95 shadow-md text-xs sm:text-sm"
              >
                <Code className="w-4 h-4 text-[#FFF5E9]" />
                <span>B GITHUB CODE</span>
              </a>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
