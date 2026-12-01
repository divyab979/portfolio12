export type SystemMode = 
  | 'boot'
  | 'login'
  | 'journey'
  | 'desktop'
  | 'game'
  | 'videogame'
  | 'paper'
  | 'shutdown_transition';

export type AppId = 
  | 'file-explorer'
  | 'notepad'
  | 'paint'
  | 'calculator'
  | 'messenger'
  | 'resume-viewer'
  | 'mini-browser'
  | 'settings'
  | 'minesweeper';

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface AppWindow {
  id: string;
  appKey: AppId;
  title: string;
  iconName: string;
  position: WindowPosition;
  size: WindowSize;
  minWidth?: number;
  minHeight?: number;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  initialData?: any;
}

export interface AppDefinition {
  id: AppId;
  title: string;
  iconName: string;
  defaultWidth: number;
  defaultHeight: number;
  minWidth?: number;
  minHeight?: number;
  resizable?: boolean;
  component: React.ComponentType<{ windowId: string; initialData?: any }>;
}

export type FileType = 'text' | 'markdown' | 'image' | 'directory' | 'application' | 'link';

export interface FileNode {
  id: string;
  name: string;
  path: string;
  type: FileType;
  content?: string;
  icon?: string;
  appTarget?: AppId;
  children?: Record<string, FileNode>;
  size?: string;
  modifiedDate?: string;
}
