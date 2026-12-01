import React, { useState } from 'react';
import { Globe, ArrowLeft, ArrowRight, RotateCw, ExternalLink, Bookmark } from 'lucide-react';
import { useSound } from '../context/SoundContext';

const BOOKMARKS = [
  { title: 'GitHub Profile', url: 'https://github.com' },
  { title: 'LinkedIn', url: 'https://linkedin.com' },
  { title: 'Tech Blog', url: 'https://dev.to' },
  { title: 'Web Audio Spec', url: 'https://w3.org' },
];

export const MiniBrowserApp: React.FC<{ windowId: string }> = () => {
  const [url, setUrl] = useState<string>('https://portfolio-search.dev');
  const [activeUrl, setActiveUrl] = useState<string>('https://portfolio-search.dev');
  const sound = useSound();

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playClick();
    setActiveUrl(url);
  };

  const handleBookmarkClick = (bmUrl: string) => {
    sound.playClick();
    setUrl(bmUrl);
    setActiveUrl(bmUrl);
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] font-sans text-xs select-none p-2 space-y-2">
      {/* Top Address Navigation Bar */}
      <div className="win-border-outset p-2 bg-[#d4d0c8] flex items-center space-x-2">
        <button
          onClick={() => sound.playClick()}
          className="win-border-outset p-1 active:translate-y-[1px]"
          title="Back"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-gray-700" />
        </button>
        <button
          onClick={() => sound.playClick()}
          className="win-border-outset p-1 active:translate-y-[1px]"
          title="Forward"
        >
          <ArrowRight className="w-3.5 h-3.5 text-gray-700" />
        </button>
        <button
          onClick={() => sound.playClick()}
          className="win-border-outset p-1 active:translate-y-[1px]"
          title="Refresh"
        >
          <RotateCw className="w-3.5 h-3.5 text-gray-700" />
        </button>

        <form onSubmit={handleNavigate} className="flex-1 flex items-center space-x-1">
          <span className="font-bold">Location:</span>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 win-border-inset p-1 bg-white font-mono text-black outline-none"
          />
          <button
            type="submit"
            className="win-border-outset px-2 py-1 bg-[#c0c0c0] font-bold active:translate-y-[1px]"
          >
            Go
          </button>
        </form>
      </div>

      {/* Bookmarks Bar */}
      <div className="flex items-center space-x-2 px-1 text-[11px]">
        <Bookmark className="w-3.5 h-3.5 text-yellow-600" />
        <span className="font-bold">Bookmarks:</span>
        {BOOKMARKS.map((bm) => (
          <button
            key={bm.title}
            onClick={() => handleBookmarkClick(bm.url)}
            className="win-border-outset px-2 py-0.5 bg-[#d4d0c8] hover:bg-[#000080] hover:text-white"
          >
            {bm.title}
          </button>
        ))}
      </div>

      {/* Main Browser Viewport */}
      <div className="flex-1 win-border-inset bg-white p-4 overflow-y-auto">
        {activeUrl.includes('portfolio-search.dev') ? (
          <div className="max-w-md mx-auto text-center space-y-6 pt-8">
            <div className="flex justify-center items-center space-x-2">
              <Globe className="w-12 h-12 text-[#000080]" />
              <h1 className="text-3xl font-bold font-mono tracking-tight text-[#000080]">RETRO EXPLORER</h1>
            </div>

            <div className="win-border-inset p-2 bg-[#f8f8f8] flex items-center space-x-2">
              <input
                type="text"
                placeholder="Search developer portfolio projects..."
                className="flex-1 bg-transparent outline-none font-sans text-xs"
              />
              <button className="win-border-outset px-3 py-1 bg-[#c0c0c0] font-bold">Search</button>
            </div>

            <div className="text-left win-border-outset p-4 bg-[#fffff0]">
              <h2 className="font-bold text-sm text-[#000080] mb-1">Featured Developer Links</h2>
              <ul className="space-y-2 text-xs">
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-800 underline font-bold flex items-center space-x-1"
                  >
                    <span>GitHub Repositories & Open Source Code</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <p className="text-gray-600">Explore source code for Retro OS, AI Assistant, and canvas engines.</p>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-800 underline font-bold flex items-center space-x-1"
                  >
                    <span>LinkedIn Professional Network</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <p className="text-gray-600">Connect with candidate for senior full-stack roles and recommendations.</p>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
            <Globe className="w-16 h-16 text-blue-700 animate-spin" />
            <div>
              <h2 className="text-base font-bold">Navigating to external page:</h2>
              <p className="font-mono text-blue-900 underline mt-1">{activeUrl}</p>
            </div>
            <a
              href={activeUrl}
              target="_blank"
              rel="noreferrer"
              className="win-border-outset px-4 py-2 bg-[#000080] text-white font-bold flex items-center space-x-2 active:translate-y-[1px]"
            >
              <span>Open in New Browser Tab</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>

      {/* Browser Footer */}
      <div className="win-border-inset px-2 py-0.5 bg-[#c0c0c0] text-[11px] text-gray-700 flex justify-between">
        <span>Status: Ready</span>
        <span>SSL Secured 128-bit</span>
      </div>
    </div>
  );
};
