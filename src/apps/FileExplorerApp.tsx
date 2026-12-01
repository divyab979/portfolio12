import React, { useState } from 'react';
import { useFileSystem } from '../context/FileSystemContext';
import { useWindowManager } from '../context/WindowManagerContext';
import { FileNode } from '../types/os';
import { Folder, FileText, HardDrive, CornerUpLeft, Code, AppWindow as AppIcon } from 'lucide-react';

export const FileExplorerApp: React.FC<{ windowId: string; initialData?: any }> = ({ initialData }) => {
  const { getNodeByPath } = useFileSystem();
  const { openApp } = useWindowManager();
  const [currentPath, setCurrentPath] = useState<string>(initialData?.path || 'C:');
  const [selectedNode, setSelectedNode] = useState<FileNode | null>(null);

  const currentNode = getNodeByPath(currentPath);

  const handleNavigate = (path: string) => {
    const target = getNodeByPath(path);
    if (target && target.type === 'directory') {
      setCurrentPath(path);
      setSelectedNode(null);
    }
  };

  const handleGoUp = () => {
    if (currentPath === 'C:' || currentPath === 'C:/') return;
    const parts = currentPath.split('/');
    parts.pop();
    const parentPath = parts.join('/') || 'C:';
    handleNavigate(parentPath);
  };

  const handleItemClick = (node: FileNode) => {
    setSelectedNode(node);
  };

  const handleItemDoubleClick = (node: FileNode) => {
    if (node.type === 'directory') {
      handleNavigate(node.path);
    } else if (node.type === 'application' && node.appTarget) {
      openApp(node.appTarget);
    } else if (node.type === 'markdown' || node.type === 'text') {
      openApp('notepad', node.name, 'file-text', { fileNode: node });
    }
  };

  const renderIcon = (node: FileNode) => {
    if (node.type === 'directory') return <Folder className="w-8 h-8 text-yellow-500" />;
    if (node.type === 'application') return <AppIcon className="w-8 h-8 text-blue-700" />;
    if (node.type === 'markdown') return <Code className="w-8 h-8 text-purple-600" />;
    return <FileText className="w-8 h-8 text-gray-600" />;
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-black font-sans text-xs select-none">
      {/* Top Address & Action Toolbar */}
      <div className="p-2 border-b border-[#808080] flex items-center space-x-2 bg-[#d4d0c8]">
        <button
          onClick={handleGoUp}
          disabled={currentPath === 'C:' || currentPath === 'C:/'}
          className="win-border-outset px-2 py-1 flex items-center space-x-1 disabled:opacity-40 active:translate-y-[1px]"
          title="Up One Level"
        >
          <CornerUpLeft className="w-3.5 h-3.5" />
          <span>Up</span>
        </button>
        <span className="font-bold">Address:</span>
        <div className="flex-1 win-border-inset px-2 py-1 bg-white font-mono flex items-center space-x-1">
          <HardDrive className="w-3.5 h-3.5 text-gray-600" />
          <span>{currentPath}</span>
        </div>
      </div>

      {/* Main Split View */}
      <div className="flex-1 flex overflow-hidden p-2 gap-2">
        {/* Left Side Tree Quick Links */}
        <div className="w-44 win-border-inset bg-white p-2 flex flex-col space-y-1 overflow-y-auto">
          <div className="font-bold text-[#000080] border-b pb-1 mb-1">System Drives</div>
          <button
            onClick={() => handleNavigate('C:')}
            className={`flex items-center space-x-1.5 p-1 text-left hover:bg-[#000080] hover:text-white rounded-none ${
              currentPath === 'C:' ? 'bg-[#000080] text-white' : ''
            }`}
          >
            <HardDrive className="w-4 h-4" />
            <span>C: (Local Disk)</span>
          </button>
          <button
            onClick={() => handleNavigate('C:/Desktop')}
            className={`flex items-center space-x-1.5 p-1 text-left hover:bg-[#000080] hover:text-white rounded-none ${
              currentPath === 'C:/Desktop' ? 'bg-[#000080] text-white' : ''
            }`}
          >
            <Folder className="w-4 h-4 text-yellow-500" />
            <span>Desktop</span>
          </button>
          <button
            onClick={() => handleNavigate('C:/Documents')}
            className={`flex items-center space-x-1.5 p-1 text-left hover:bg-[#000080] hover:text-white rounded-none ${
              currentPath === 'C:/Documents' ? 'bg-[#000080] text-white' : ''
            }`}
          >
            <Folder className="w-4 h-4 text-yellow-500" />
            <span>Documents</span>
          </button>
          <button
            onClick={() => handleNavigate('C:/Projects')}
            className={`flex items-center space-x-1.5 p-1 text-left hover:bg-[#000080] hover:text-white rounded-none ${
              currentPath === 'C:/Projects' ? 'bg-[#000080] text-white' : ''
            }`}
          >
            <Folder className="w-4 h-4 text-purple-600" />
            <span>Projects</span>
          </button>
        </div>

        {/* Right Side File Grid */}
        <div className="flex-1 win-border-inset bg-white p-3 overflow-y-auto">
          {currentNode && currentNode.children ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {Object.values(currentNode.children).map((child) => (
                <button
                  key={child.id}
                  onClick={() => handleItemClick(child)}
                  onDoubleClick={() => handleItemDoubleClick(child)}
                  className={`flex flex-col items-center p-2 rounded focus:outline-none ${
                    selectedNode?.id === child.id ? 'bg-[#000080] text-white' : 'hover:bg-blue-50'
                  }`}
                >
                  {renderIcon(child)}
                  <span className="mt-1.5 text-center break-all line-clamp-2 leading-tight">
                    {child.name}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-gray-500 italic p-4">Empty Directory</div>
          )}
        </div>
      </div>

      {/* Footer Status Bar */}
      <div className="win-border-inset px-2 py-1 bg-[#c0c0c0] flex justify-between text-[11px] text-gray-700">
        <span>
          {currentNode?.children ? `${Object.keys(currentNode.children).length} object(s)` : '0 objects'}
        </span>
        <span>{selectedNode ? selectedNode.name : 'Select an item to view details'}</span>
      </div>
    </div>
  );
};
