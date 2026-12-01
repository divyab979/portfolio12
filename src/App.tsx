import React, { useState, useEffect } from 'react';
import { SystemMode } from './types/os';
import { SoundProvider } from './context/SoundContext';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import { LanguageProvider } from './context/LanguageContext';
import { FileSystemProvider } from './context/FileSystemContext';
import { WindowManagerProvider } from './context/WindowManagerContext';

import { GlassStartMode } from './modes/GlassStartMode';
import { JourneySelectionMode } from './modes/JourneySelectionMode';
import { GameMode } from './modes/GameMode';
import { DesktopMode } from './modes/DesktopMode';
import { VideoGameMode } from './modes/VideoGameMode';
import { PaperMode } from './modes/PaperMode';
import { ShutdownMode } from './modes/ShutdownMode';
import { HeaderNav } from './components/common/HeaderNav';

const MODE_TO_ROUTE: Record<SystemMode, string> = {
  boot: '#/boot',
  login: '#/boot',
  journey: '#/journey',
  game: '#/experience',
  paper: '#/resume',
  desktop: '#/skills',
  videogame: '#/projects',
  shutdown_transition: '#/boot',
};

const getModeFromHash = (): SystemMode => {
  const hash = window.location.hash.toLowerCase();
  if (hash.includes('journey')) return 'journey';
  if (hash.includes('experience') || hash.includes('game')) return 'game';
  if (hash.includes('resume') || hash.includes('paper')) return 'paper';
  if (hash.includes('skills') || hash.includes('desktop')) return 'desktop';
  if (hash.includes('projects') || hash.includes('videogame')) return 'videogame';
  return 'boot';
};

const MainAppContent: React.FC = () => {
  const [currentMode, setCurrentModeState] = useState<SystemMode>(getModeFromHash());
  const { crtEnabled, crtCurvature } = useSettings();

  const handleSelectMode = (mode: SystemMode) => {
    setCurrentModeState(mode);
    const targetHash = MODE_TO_ROUTE[mode] || '#/boot';
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  };

  // Sync mode when user navigates using browser back/forward or changes URL hash
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentModeState(getModeFromHash());
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    
    // Set initial URL hash if empty
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/boot');
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const isBoot = currentMode === 'boot' || currentMode === 'login';
  const isJourney = currentMode === 'journey';

  // Base mode rendered underneath all overlays (defaults to main game page)
  const effectiveBaseMode = (isBoot || isJourney || currentMode === 'game') ? 'game' : currentMode;

  const showChrome = !isBoot && !isJourney;

  return (
    <div
      className={`relative flex min-h-screen w-screen flex-col overflow-hidden select-none ${crtCurvature ? 'crt-curvature' : ''}`}
    >
      {showChrome && (
        <HeaderNav currentMode={currentMode} onSelectMode={handleSelectMode} />
      )}

      {/* CRT Scanline Overlay Filter */}
      {crtEnabled && <div className="crt-overlay" aria-hidden="true" />}

      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      {/* Base Viewport Content rendered underneath overlays */}
      {effectiveBaseMode === 'game' && (
        <GameMode onSelectMode={handleSelectMode} />
      )}

      {effectiveBaseMode === 'desktop' && (
        <DesktopMode onSelectMode={handleSelectMode} />
      )}

      {effectiveBaseMode === 'videogame' && (
        <VideoGameMode />
      )}

      {effectiveBaseMode === 'paper' && (
        <PaperMode />
      )}

      {effectiveBaseMode === 'shutdown_transition' && (
        <ShutdownMode onRestart={() => handleSelectMode('boot')} />
      )}

      {/* Layer 2: Journey Selection Full-Screen Glass Overlay (/#/journey) */}
      {isJourney && (
        <JourneySelectionMode
          onSelectMode={handleSelectMode}
        />
      )}

      {/* Layer 3: First Boot Full-Screen Glass Start Overlay (/#/boot) */}
      {isBoot && (
        <GlassStartMode onStart={() => handleSelectMode('journey')} />
      )}
      </div>
    </div>
  );
};

export function App() {
  return (
    <SoundProvider>
      <SettingsProvider>
        <LanguageProvider>
          <FileSystemProvider>
            <WindowManagerProvider>
              <MainAppContent />
            </WindowManagerProvider>
          </FileSystemProvider>
        </LanguageProvider>
      </SettingsProvider>
    </SoundProvider>
  );
}

export default App;
