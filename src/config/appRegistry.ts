import React from 'react';
import { AppDefinition, AppId } from '../types/os';
import { FileExplorerApp } from '../apps/FileExplorerApp';
import { NotepadApp } from '../apps/NotepadApp';
import { PaintApp } from '../apps/PaintApp';
import { CalculatorApp } from '../apps/CalculatorApp';
import { MessengerApp } from '../apps/MessengerApp';
import { ResumeViewerApp } from '../apps/ResumeViewerApp';
import { MiniBrowserApp } from '../apps/MiniBrowserApp';
import { SettingsApp } from '../apps/SettingsApp';
import { MinesweeperApp } from '../apps/MinesweeperApp';

export const APP_REGISTRY: Record<AppId, AppDefinition> = {
  'file-explorer': {
    id: 'file-explorer',
    title: 'File Explorer',
    iconName: 'folder-git2',
    defaultWidth: 640,
    defaultHeight: 480,
    minWidth: 400,
    minHeight: 300,
    resizable: true,
    component: FileExplorerApp,
  },
  'notepad': {
    id: 'notepad',
    title: 'Notepad',
    iconName: 'file-text',
    defaultWidth: 560,
    defaultHeight: 420,
    minWidth: 320,
    minHeight: 240,
    resizable: true,
    component: NotepadApp,
  },
  'paint': {
    id: 'paint',
    title: 'Paint',
    iconName: 'palette',
    defaultWidth: 620,
    defaultHeight: 500,
    minWidth: 450,
    minHeight: 380,
    resizable: true,
    component: PaintApp,
  },
  'calculator': {
    id: 'calculator',
    title: 'Calculator',
    iconName: 'calculator',
    defaultWidth: 280,
    defaultHeight: 360,
    minWidth: 260,
    minHeight: 340,
    resizable: false,
    component: CalculatorApp,
  },
  'messenger': {
    id: 'messenger',
    title: 'AI Developer Assistant',
    iconName: 'message-square-code',
    defaultWidth: 440,
    defaultHeight: 520,
    minWidth: 350,
    minHeight: 400,
    resizable: true,
    component: MessengerApp,
  },
  'resume-viewer': {
    id: 'resume-viewer',
    title: 'Resume & CV Viewer',
    iconName: 'file-badge-2',
    defaultWidth: 680,
    defaultHeight: 560,
    minWidth: 480,
    minHeight: 400,
    resizable: true,
    component: ResumeViewerApp,
  },
  'mini-browser': {
    id: 'mini-browser',
    title: 'Retro Web Browser',
    iconName: 'globe',
    defaultWidth: 680,
    defaultHeight: 520,
    minWidth: 450,
    minHeight: 350,
    resizable: true,
    component: MiniBrowserApp,
  },
  'settings': {
    id: 'settings',
    title: 'Control Panel',
    iconName: 'sliders',
    defaultWidth: 520,
    defaultHeight: 460,
    minWidth: 380,
    minHeight: 340,
    resizable: true,
    component: SettingsApp,
  },
  'minesweeper': {
    id: 'minesweeper',
    title: 'Minesweeper',
    iconName: 'bomb',
    defaultWidth: 320,
    defaultHeight: 380,
    minWidth: 300,
    minHeight: 360,
    resizable: false,
    component: MinesweeperApp,
  },
};
