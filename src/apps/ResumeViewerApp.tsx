import React, { useState } from 'react';
import { Download, Printer, Copy, Check, FileBadge } from 'lucide-react';
import { useSound } from '../context/SoundContext';

export const ResumeViewerApp: React.FC<{ windowId: string }> = () => {
  const [copied, setCopied] = useState<boolean>(false);
  const sound = useSound();

  const handleCopyEmail = () => {
    sound.playClick();
    navigator.clipboard.writeText('alex.developer@portfolio.dev');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    sound.playClick();
    window.print();
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] font-sans text-xs select-none p-2">
      {/* Top Toolbar */}
      <div className="win-border-outset p-2 bg-[#d4d0c8] flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <FileBadge className="w-5 h-5 text-blue-900" />
          <span className="font-bold text-sm">Resume_Alex_Developer_2026.pdf</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopyEmail}
            className="win-border-outset px-2 py-1 flex items-center space-x-1 active:translate-y-[1px]"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-700" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Email'}</span>
          </button>
          <button
            onClick={handlePrint}
            className="win-border-outset px-2 py-1 flex items-center space-x-1 active:translate-y-[1px]"
          >
            <Printer className="w-3.5 h-3.5 text-black" />
            <span>Print PDF</span>
          </button>
          <a
            href="mailto:alex.developer@portfolio.dev"
            className="win-border-outset px-2 py-1 flex items-center space-x-1 bg-[#000080] text-white active:translate-y-[1px]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Contact Candidate</span>
          </a>
        </div>
      </div>

      {/* Main Resume Viewer Scroll Container */}
      <div className="flex-1 win-border-inset bg-white p-6 overflow-y-auto font-sans leading-relaxed text-black shadow-inner select-text">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Header */}
          <div className="border-b-2 border-black pb-4 flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#000080]">Alex Developer</h1>
              <p className="text-sm font-semibold text-gray-700">Senior Full-Stack & Creative Frontend Technologist</p>
            </div>
            <div className="text-right text-xs text-gray-600">
              <p>San Francisco, CA (Open to Remote)</p>
              <p>alex.developer@portfolio.dev</p>
              <p>github.com/developer</p>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#000080] border-b border-gray-300 pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-gray-800">
              Versatile Lead Engineer with 6+ years of experience delivering interactive web applications, gamified developer tools, custom canvas graphics engines, and resilient cloud software. Passionate about retro aesthetics, performant frontend state management, and WCAG AA accessibility standards.
            </p>
          </div>

          {/* Core Technical Stack */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#000080] border-b border-gray-300 pb-1 mb-2">
              Technical Stack
            </h2>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div><strong className="text-black">Languages:</strong> TypeScript, JavaScript (ES2026), HTML5, CSS3/Tailwind</div>
              <div><strong className="text-black">Frameworks:</strong> React 19, Next.js, Vite, Node.js, Express</div>
              <div><strong className="text-black">Audio & Gaming:</strong> Web Audio API, Canvas 2D, WebGL, PixiJS</div>
              <div><strong className="text-black">Architecture:</strong> State Machines (XState), REST, GraphQL, WCAG</div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#000080] border-b border-gray-300 pb-1 mb-2">
              Work Experience
            </h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between font-bold text-xs">
                  <span>Senior Creative Frontend Engineer — RetroTech Labs</span>
                  <span>2024 – Present</span>
                </div>
                <ul className="list-disc list-inside text-gray-700 text-xs mt-1 space-y-1">
                  <li>Architected gamified web applications serving over 500,000 monthly active users.</li>
                  <li>Reduced web application bundle sizes by 42% through lazy-loaded dynamic imports.</li>
                  <li>Achieved 100% WCAG 2.1 AA compliance across all public web surfaces.</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between font-bold text-xs">
                  <span>Full-Stack Web Engineer — Studio Digital</span>
                  <span>2022 – 2024</span>
                </div>
                <ul className="list-disc list-inside text-gray-700 text-xs mt-1 space-y-1">
                  <li>Engineered real-time browser audio tools and HTML5 Canvas data visualization dashboards.</li>
                  <li>Collaborated with design teams to craft responsive design systems and UI component libraries.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#000080] border-b border-gray-300 pb-1 mb-1">
              Education & Certification
            </h2>
            <div className="flex justify-between text-xs font-semibold">
              <span>B.S. in Computer Science — University of Technology</span>
              <span>Graduated Honors</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
