import React, { createContext, useContext, useState } from 'react';
import { FileNode } from '../types/os';
import { getAllProjects } from '../utils/projectLoader';

interface FileSystemContextType {
  root: FileNode;
  getNodeByPath: (path: string) => FileNode | null;
  saveFileContent: (path: string, content: string) => void;
}

const initialProjects = getAllProjects();

const initialFileSystem: FileNode = {
  id: 'c-root',
  name: 'C:',
  path: 'C:',
  type: 'directory',
  children: {
    'Desktop': {
      id: 'desktop-dir',
      name: 'Desktop',
      path: 'C:/Desktop',
      type: 'directory',
      children: {
        'My Computer.lnk': {
          id: 'sys-my-computer',
          name: 'My Computer',
          path: 'C:/Desktop/My Computer.lnk',
          type: 'application',
          appTarget: 'file-explorer',
          icon: 'hard-drive',
        },
        'Projects.lnk': {
          id: 'sys-projects-lnk',
          name: 'Portfolio Projects',
          path: 'C:/Desktop/Projects.lnk',
          type: 'application',
          appTarget: 'file-explorer',
          icon: 'folder-git2',
        },
        'Notepad.lnk': {
          id: 'sys-notepad-lnk',
          name: 'Notepad',
          path: 'C:/Desktop/Notepad.lnk',
          type: 'application',
          appTarget: 'notepad',
          icon: 'file-text',
        },
        'Paint.lnk': {
          id: 'sys-paint-lnk',
          name: 'Paint',
          path: 'C:/Desktop/Paint.lnk',
          type: 'application',
          appTarget: 'paint',
          icon: 'palette',
        },
        'Calculator.lnk': {
          id: 'sys-calculator-lnk',
          name: 'Calculator',
          path: 'C:/Desktop/Calculator.lnk',
          type: 'application',
          appTarget: 'calculator',
          icon: 'calculator',
        },
        'AI Assistant.lnk': {
          id: 'sys-messenger-lnk',
          name: 'AI Developer Bot',
          path: 'C:/Desktop/AI Assistant.lnk',
          type: 'application',
          appTarget: 'messenger',
          icon: 'message-square-code',
        },
        'Resume.lnk': {
          id: 'sys-resume-lnk',
          name: 'Resume & CV',
          path: 'C:/Desktop/Resume.lnk',
          type: 'application',
          appTarget: 'resume-viewer',
          icon: 'file-badge-2',
        },
        'Web Browser.lnk': {
          id: 'sys-browser-lnk',
          name: 'Retro Browser',
          path: 'C:/Desktop/Web Browser.lnk',
          type: 'application',
          appTarget: 'mini-browser',
          icon: 'globe',
        },
        'Settings.lnk': {
          id: 'sys-settings-lnk',
          name: 'Control Panel',
          path: 'C:/Desktop/Settings.lnk',
          type: 'application',
          appTarget: 'settings',
          icon: 'sliders',
        },
        'Minesweeper.lnk': {
          id: 'sys-minesweeper-lnk',
          name: 'Minesweeper',
          path: 'C:/Desktop/Minesweeper.lnk',
          type: 'application',
          appTarget: 'minesweeper',
          icon: 'bomb',
        },
      },
    },
    'Documents': {
      id: 'documents-dir',
      name: 'Documents',
      path: 'C:/Documents',
      type: 'directory',
      children: {
        'bio.txt': {
          id: 'doc-bio',
          name: 'bio.txt',
          path: 'C:/Documents/bio.txt',
          type: 'text',
          size: '1.4 KB',
          modifiedDate: '2026-08-27',
          content: `WELCOME TO MY DEVELOPER PORTFOLIO!
-----------------------------------
Role: Senior Full Stack & Creative Technologist
Location: San Francisco / Remote
Specialties: React 19, TypeScript, Game Engine Dev, Web Audio, WCAG Accessibility

"Passionate about building state-of-the-art interactive web experiences that blend retro nostalgia with modern high-performance engineering."

Contact: alex.developer@portfolio.dev
GitHub: https://github.com/developer
LinkedIn: https://linkedin.com/in/developer
`,
        },
        'skills.txt': {
          id: 'doc-skills',
          name: 'skills.txt',
          path: 'C:/Documents/skills.txt',
          type: 'text',
          size: '850 B',
          modifiedDate: '2026-08-27',
          content: `TECHNICAL SKILLS MATRIX
======================
Frontend: React 19, TypeScript, Next.js, Vite, Tailwind CSS v4, HTML5 Canvas, WebGL/Three.js
State Management: Context API, Redux Toolkit, XState State Machines
Testing & CI: Vitest, Jest, Cypress, GitHub Actions
Audio & Gaming: Web Audio API, Canvas 2D Game Engines, Sprite Animation
Accessibility: WCAG 2.1 AA/AAA, Screen Reader Testing, ARIA Live Regions, Roving Tabindex
`,
        },
      },
    },
    'Projects': {
      id: 'projects-dir',
      name: 'Projects',
      path: 'C:/Projects',
      type: 'directory',
      children: Object.fromEntries(
        initialProjects.map((p) => [
          `${p.id}.md`,
          {
            id: `proj-${p.id}`,
            name: `${p.id}.md`,
            path: `C:/Projects/${p.id}.md`,
            type: 'markdown',
            size: '2.8 KB',
            modifiedDate: '2026-08-27',
            content: p.contentMarkdown,
          },
        ])
      ),
    },
  },
};

const FileSystemContext = createContext<FileSystemContextType | null>(null);

export const FileSystemProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [root, setRoot] = useState<FileNode>(initialFileSystem);

  const getNodeByPath = (path: string): FileNode | null => {
    if (path === 'C:' || path === 'C:/') return root;
    const parts = path.replace(/^C:\/?/, '').split('/').filter(Boolean);
    let current: FileNode | undefined = root;

    for (const part of parts) {
      if (current && current.children && current.children[part]) {
        current = current.children[part];
      } else {
        return null;
      }
    }
    return current || null;
  };

  const saveFileContent = (path: string, content: string) => {
    const parts = path.replace(/^C:\/?/, '').split('/').filter(Boolean);
    const fileName = parts.pop();
    if (!fileName) return;

    setRoot((prevRoot) => {
      const newRoot = JSON.parse(JSON.stringify(prevRoot)) as FileNode;
      let current = newRoot;
      for (const part of parts) {
        if (current.children && current.children[part]) {
          current = current.children[part];
        }
      }
      if (current.children) {
        if (current.children[fileName]) {
          current.children[fileName].content = content;
        } else {
          current.children[fileName] = {
            id: `file-${Date.now()}`,
            name: fileName,
            path,
            type: 'text',
            content,
            size: `${content.length} B`,
            modifiedDate: new Date().toISOString().split('T')[0],
          };
        }
      }
      return newRoot;
    });
  };

  return (
    <FileSystemContext.Provider value={{ root, getNodeByPath, saveFileContent }}>
      {children}
    </FileSystemContext.Provider>
  );
};

export const useFileSystem = () => {
  const context = useContext(FileSystemContext);
  if (!context) throw new Error('useFileSystem must be used within a FileSystemProvider');
  return context;
};
