import React, { createContext, useContext, useState } from 'react';

interface SettingsContextType {
  crtEnabled: boolean;
  setCrtEnabled: (enabled: boolean) => void;
  toggleCrt: () => void;
  crtCurvature: boolean;
  setCrtCurvature: (enabled: boolean) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  wallpaper: string;
  setWallpaper: (wallpaper: string) => void;
}

const SettingsContext = createContext<SettingsContextType | null>(null);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [crtEnabled, setCrtEnabled] = useState<boolean>(true);
  const [crtCurvature, setCrtCurvature] = useState<boolean>(true);
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [wallpaper, setWallpaper] = useState<string>('teal');

  const toggleCrt = () => setCrtEnabled((prev) => !prev);

  // Wallpaper colors apply inside the retro desktop shell (Taskbar/DesktopGrid), not on document.body,
  // so arcade modes keep the site palette from index.css.

  return (
    <SettingsContext.Provider
      value={{
        crtEnabled,
        setCrtEnabled,
        toggleCrt,
        crtCurvature,
        setCrtCurvature,
        highContrast,
        setHighContrast,
        wallpaper,
        setWallpaper,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within a SettingsProvider');
  return context;
};
