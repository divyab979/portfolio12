import React from 'react';
import { SystemMode } from '../../types/os';
import { siteConfig } from '../../config/site';
import skillsCharacterImg from '../../assets/skills_character.png';
import { 
  Heart, 
  Terminal, 
  Cpu, 
  Wrench, 
  Brain,
  Code2,
  Lock,
  GitBranch,
  Layers,
  Sparkles,
  Database
} from 'lucide-react';

interface SkillsDashboardProps {
  onSelectMode: (mode: SystemMode) => void;
}

export const SkillsDashboard: React.FC<SkillsDashboardProps> = () => {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto border-[6px] border-[#3a204c] bg-[#120a1c] p-3 font-arcade text-[#FFF5E9] select-none sm:p-4">
      <div className="mx-auto grid h-full min-h-[min(720px,100%)] w-full max-w-7xl grid-cols-1 items-stretch gap-3 overflow-hidden lg:grid-cols-12 sm:gap-4">
        
        {/* ================= LEFT COLUMN: PLAYER PROFILE ================= */}
        <div className="lg:col-span-4 flex flex-col h-full overflow-hidden">
          <div className="bg-[#1e102e] border-2 border-[#54306d] rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between items-center shadow-2xl relative overflow-hidden h-full">
            
            {/* Panel Header */}
            <div className="w-full flex items-center justify-between pb-2 border-b border-[#43265a] mb-3 text-xs sm:text-sm text-[#F47FA6]">
              <span className="flex items-center space-x-2 font-black tracking-wider uppercase">
                <Heart className="w-4 h-4 fill-current text-[#F47FA6]" />
                <span>Player Profile</span>
              </span>
              <Sparkles className="w-4 h-4 text-[#B58BC7]" />
            </div>

            {/* Character Avatar Sprite Container (Flex-1 fits remaining height) */}
            <div className="w-full flex-1 min-h-0 bg-[#140b1f] border-2 border-[#43265a] rounded-xl p-3 mb-3 flex items-center justify-center relative shadow-inner overflow-hidden group">
              <img
                src={skillsCharacterImg}
                alt="Diviya Skills Character"
                className="w-full h-full object-contain [image-rendering:pixelated] group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_6px_16px_rgba(0,0,0,0.8)]"
              />
            </div>

            {/* Profile Stats List */}
            <div className="w-full space-y-2 text-xs text-left font-medium">
              <div className="bg-[#140b1f] p-2.5 rounded-xl border border-[#3b2052] flex justify-between items-center shadow-sm">
                <span className="text-[#B58BC7] font-semibold text-xs">USERNAME</span>
                <span className="text-[#FFF5E9] font-black text-xs sm:text-sm">{siteConfig.handle}</span>
              </div>

              <div className="bg-[#140b1f] p-2.5 rounded-xl border border-[#3b2052] flex justify-between items-center shadow-sm">
                <span className="text-[#B58BC7] font-semibold text-xs">CLASS</span>
                <span className="text-[#85c3ff] font-bold text-xs">{siteConfig.role}</span>
              </div>

              <div className="bg-[#140b1f] p-2.5 rounded-xl border border-[#3b2052] flex justify-between items-center shadow-sm">
                <span className="text-[#B58BC7] font-semibold text-xs">LEVEL</span>
                <span className="text-[#FFD166] font-extrabold text-xs">∞ (Always Learning)</span>
              </div>

              {/* XP Bar */}
              <div className="bg-[#140b1f] p-2.5 rounded-xl border border-[#3b2052] space-y-1 shadow-sm">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#B58BC7]">XP</span>
                  <span className="text-[#F47FA6]">980 / 1000</span>
                </div>
                <div className="w-full h-2.5 bg-[#2a173f] rounded-full overflow-hidden p-0.5 border border-[#5c357b]">
                  <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-[#F47FA6] to-[#FF9FBD] shadow-[0_0_10px_rgba(244,127,166,0.5)]" />
                </div>
              </div>
            </div>

          </div>
        </div>


        {/* ================= RIGHT COLUMN: EQUIPPED, INVENTORY & CURRENTLY LEARNING ================= */}
        <div className="lg:col-span-8 flex flex-col justify-between gap-3 sm:gap-3.5 h-full overflow-hidden">
          
          {/* 1. EQUIPPED (MAIN STACK) PANEL */}
          <div className="bg-[#1e102e] border-2 border-[#54306d] rounded-2xl p-3.5 sm:p-4 shadow-xl flex flex-col justify-between">
            <div className="flex items-center space-x-2 text-xs sm:text-sm text-[#F47FA6] font-black tracking-wider uppercase pb-2 border-b border-[#43265a] mb-2.5">
              <Lock className="w-4 h-4 text-[#F47FA6]" />
              <span>Equipped (Main Stack)</span>
            </div>

            {/* Equipped Skill Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {/* React */}
              <div className="bg-[#140b1f] border-2 border-[#6f3c91] hover:border-[#85c3ff] rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-between text-center transition-all duration-200 hover:scale-105 shadow-md group">
                <div className="w-8 h-8 my-0.5 flex items-center justify-center text-[#85c3ff] group-hover:drop-shadow-[0_0_10px_rgba(133,195,255,0.95)]">
                  <Code2 className="w-7 h-7" />
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#FFF5E9] my-0.5 tracking-wide">REACT</span>
                <span className="text-[9px] bg-[#F47FA6] text-[#120a1c] px-2 py-0.5 rounded font-black uppercase tracking-wider">
                  EQUIPPED
                </span>
              </div>

              {/* Python */}
              <div className="bg-[#140b1f] border-2 border-[#6f3c91] hover:border-[#FFD166] rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-between text-center transition-all duration-200 hover:scale-105 shadow-md group">
                <div className="w-8 h-8 my-0.5 flex items-center justify-center text-[#FFD166] group-hover:drop-shadow-[0_0_10px_rgba(255,209,102,0.95)]">
                  <Terminal className="w-7 h-7" />
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#FFF5E9] my-0.5 tracking-wide">PYTHON</span>
                <span className="text-[9px] bg-[#F47FA6] text-[#120a1c] px-2 py-0.5 rounded font-black uppercase tracking-wider">
                  EQUIPPED
                </span>
              </div>

              {/* TypeScript */}
              <div className="bg-[#140b1f] border-2 border-[#6f3c91] hover:border-[#85c3ff] rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-between text-center transition-all duration-200 hover:scale-105 shadow-md group">
                <div className="w-8 h-8 my-0.5 flex items-center justify-center text-[#85c3ff] group-hover:drop-shadow-[0_0_10px_rgba(133,195,255,0.95)]">
                  <span className="text-sm font-black border-2 border-[#85c3ff] px-1 rounded">TS</span>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#FFF5E9] my-0.5 tracking-wide">TYPESCRIPT</span>
                <span className="text-[9px] bg-[#F47FA6] text-[#120a1c] px-2 py-0.5 rounded font-black uppercase tracking-wider">
                  EQUIPPED
                </span>
              </div>

              {/* Django */}
              <div className="bg-[#140b1f] border-2 border-[#6f3c91] hover:border-[#06D6A0] rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-between text-center transition-all duration-200 hover:scale-105 shadow-md group">
                <div className="w-8 h-8 my-0.5 flex items-center justify-center text-[#06D6A0] group-hover:drop-shadow-[0_0_10px_rgba(6,214,160,0.95)]">
                  <span className="text-sm font-black tracking-tighter">dj</span>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#FFF5E9] my-0.5 tracking-wide">DJANGO</span>
                <span className="text-[9px] bg-[#F47FA6] text-[#120a1c] px-2 py-0.5 rounded font-black uppercase tracking-wider">
                  EQUIPPED
                </span>
              </div>
            </div>
          </div>


          {/* 2. INVENTORY (ALL SKILLS) PANEL */}
          <div className="bg-[#1e102e] border-2 border-[#54306d] rounded-2xl p-3.5 sm:p-4 shadow-xl flex flex-col justify-between">
            <div className="flex items-center space-x-2 text-xs sm:text-sm text-[#F47FA6] font-black tracking-wider uppercase pb-2 border-b border-[#43265a] mb-2.5">
              <Layers className="w-4 h-4 text-[#F47FA6]" />
              <span>Inventory (All Skills)</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              {/* FRONTEND CATEGORY */}
              <div className="space-y-1.5">
                <span className="text-[#85c3ff] font-extrabold text-xs sm:text-sm flex items-center space-x-1.5">
                  <span className="w-2 h-2 bg-[#85c3ff] rounded-full inline-block" />
                  <span>FRONTEND</span>
                </span>
                <div className="flex flex-col gap-1.5">
                  <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#85c3ff] rounded-xl p-2 flex items-center space-x-2 transition-colors">
                    <Code2 className="w-4 h-4 text-[#85c3ff]" />
                    <span className="text-xs font-bold">REACT</span>
                  </div>
                  <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#85c3ff] rounded-xl p-2 flex items-center space-x-2 transition-colors">
                    <span className="text-xs font-black text-[#85c3ff]">NXT</span>
                    <span className="text-xs font-bold">NEXT.JS</span>
                  </div>
                  <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#85c3ff] rounded-xl p-2 flex items-center space-x-2 transition-colors">
                    <span className="text-xs font-black text-[#85c3ff]">TS</span>
                    <span className="text-xs font-bold">TYPESCRIPT</span>
                  </div>
                </div>
              </div>

              {/* BACKEND CATEGORY */}
              <div className="space-y-1.5">
                <span className="text-[#06D6A0] font-extrabold text-xs sm:text-sm flex items-center space-x-1.5">
                  <span className="w-2 h-2 bg-[#06D6A0] rounded-full inline-block" />
                  <span>BACKEND</span>
                </span>
                <div className="flex flex-col gap-1.5">
                  <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#06D6A0] rounded-xl p-2 flex items-center space-x-2 transition-colors">
                    <span className="text-xs font-black text-[#06D6A0]">dj</span>
                    <span className="text-xs font-bold">DJANGO</span>
                  </div>
                  <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#06D6A0] rounded-xl p-2 flex items-center space-x-2 transition-colors">
                    <Terminal className="w-4 h-4 text-[#06D6A0]" />
                    <span className="text-xs font-bold">NODE.JS</span>
                  </div>
                  <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#06D6A0] rounded-xl p-2 flex items-center space-x-2 transition-colors">
                    <Cpu className="w-4 h-4 text-[#06D6A0]" />
                    <span className="text-xs font-bold">NEST.JS</span>
                  </div>
                </div>
              </div>

              {/* DATA / AI CATEGORY */}
              <div className="space-y-1.5">
                <span className="text-[#FFD166] font-extrabold text-xs sm:text-sm flex items-center space-x-1.5">
                  <span className="w-2 h-2 bg-[#FFD166] rounded-full inline-block" />
                  <span>DATA / AI</span>
                </span>
                <div className="flex flex-col gap-1.5">
                  <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#FFD166] rounded-xl p-2 flex items-center space-x-2 transition-colors">
                    <Terminal className="w-4 h-4 text-[#FFD166]" />
                    <span className="text-xs font-bold">PYTHON</span>
                  </div>
                  <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#FFD166] rounded-xl p-2 flex items-center space-x-2 transition-colors">
                    <Database className="w-4 h-4 text-[#FFD166]" />
                    <span className="text-xs font-bold">PANDAS</span>
                  </div>
                  <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#FFD166] rounded-xl p-2 flex items-center space-x-2 transition-colors">
                    <Brain className="w-4 h-4 text-[#FFD166]" />
                    <span className="text-xs font-bold">MACHINE LEARNING</span>
                  </div>
                </div>
              </div>

              {/* TOOLS CATEGORY */}
              <div className="space-y-1.5">
                <span className="text-[#FF9FBD] font-extrabold text-xs sm:text-sm flex items-center space-x-1.5">
                  <span className="w-2 h-2 bg-[#FF9FBD] rounded-full inline-block" />
                  <span>TOOLS</span>
                </span>
                <div className="flex flex-col gap-1.5">
                  <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#FF9FBD] rounded-xl p-2 flex items-center space-x-2 transition-colors">
                    <GitBranch className="w-4 h-4 text-[#FF9FBD]" />
                    <span className="text-xs font-bold">GIT</span>
                  </div>
                  <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#FF9FBD] rounded-xl p-2 flex items-center space-x-2 transition-colors">
                    <Cpu className="w-4 h-4 text-[#FF9FBD]" />
                    <span className="text-xs font-bold">DOCKER</span>
                  </div>
                  <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#FF9FBD] rounded-xl p-2 flex items-center space-x-2 transition-colors">
                    <Wrench className="w-4 h-4 text-[#FF9FBD]" />
                    <span className="text-xs font-bold">FIGMA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>


          {/* 3. CURRENTLY LEARNING (ACTIVE QUESTS) PANEL */}
          <div className="bg-[#1e102e] border-2 border-[#54306d] rounded-2xl p-3.5 sm:p-4 shadow-xl flex flex-col justify-between">
            <div className="flex items-center space-x-2 text-xs sm:text-sm text-[#F47FA6] font-black tracking-wider uppercase pb-2 border-b border-[#43265a] mb-2.5">
              <Brain className="w-4 h-4 text-[#F47FA6]" />
              <span>Currently Learning (Active Quests)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Quest 1: AI / ML */}
              <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#F47FA6] p-3 rounded-xl flex flex-col justify-between space-y-2 transition-colors">
                <div className="flex justify-between items-start">
                  <span className="font-extrabold text-xs sm:text-sm text-[#FFF5E9]">AI / ML</span>
                  <span className="text-[10px] text-[#F47FA6] bg-[#3b1d4c] px-1.5 py-0.5 rounded font-black">IN PROGRESS</span>
                </div>
                <p className="text-xs font-medium leading-snug text-[#CDB4DB]">
                  Models, training pipelines, and shipping small ML features.
                </p>
                <div className="w-full h-2 bg-[#2a173f] rounded-full overflow-hidden">
                  <div className="h-full bg-[#F47FA6] w-[60%]" />
                </div>
              </div>

              {/* Quest 2: SYSTEM DESIGN */}
              <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#85c3ff] p-3 rounded-xl flex flex-col justify-between space-y-2 transition-colors">
                <div className="flex justify-between items-start">
                  <span className="font-extrabold text-xs sm:text-sm text-[#FFF5E9]">SYSTEM DESIGN</span>
                  <span className="text-[10px] text-[#85c3ff] bg-[#1d354c] px-1.5 py-0.5 rounded font-black">IN PROGRESS</span>
                </div>
                <p className="text-xs font-medium leading-snug text-[#CDB4DB]">
                  Scaling, caching, and drawing clearer architecture diagrams.
                </p>
                <div className="w-full h-2 bg-[#2a173f] rounded-full overflow-hidden">
                  <div className="h-full bg-[#85c3ff] w-[45%]" />
                </div>
              </div>

              {/* Quest 3: ADVANCED BACKEND */}
              <div className="bg-[#140b1f] border border-[#43265a] hover:border-[#06D6A0] p-3 rounded-xl flex flex-col justify-between space-y-2 transition-colors">
                <div className="flex justify-between items-start">
                  <span className="font-extrabold text-xs sm:text-sm text-[#FFF5E9]">ADVANCED BACKEND</span>
                  <span className="text-[10px] text-[#06D6A0] bg-[#1d4c38] px-1.5 py-0.5 rounded font-black">IN PROGRESS</span>
                </div>
                <p className="text-xs font-medium leading-snug text-[#CDB4DB]">
                  Deeper work on APIs, auth, and deployment patterns.
                </p>
                <div className="w-full h-2 bg-[#2a173f] rounded-full overflow-hidden">
                  <div className="h-full bg-[#06D6A0] w-[55%]" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
