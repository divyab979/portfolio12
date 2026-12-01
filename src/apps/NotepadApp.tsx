import React, { useState, useEffect } from 'react';
import { useFileSystem } from '../context/FileSystemContext';
import { Save, FileText, Check } from 'lucide-react';

export const NotepadApp: React.FC<{ windowId: string; initialData?: any }> = ({ initialData }) => {
  const { saveFileContent } = useFileSystem();
  const fileNode = initialData?.fileNode;

  const [content, setContent] = useState<string>(
    fileNode?.content || 'Welcome to Notepad!\nType your notes or edit bio details here...'
  );
  const [filePath, setFilePath] = useState<string>(fileNode?.path || 'C:/Documents/untitled.txt');
  const [wordWrap, setWordWrap] = useState<boolean>(true);
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  useEffect(() => {
    if (fileNode?.content !== undefined) {
      setContent(fileNode.content);
    }
    if (fileNode?.path) {
      setFilePath(fileNode.path);
    }
  }, [fileNode]);

  const handleSave = () => {
    saveFileContent(filePath, content);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const lineCount = content.split('\n').length;
  const charCount = content.length;

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] font-sans text-xs select-none">
      {/* Menu Bar */}
      <div className="flex items-center space-x-3 px-2 py-1 bg-[#c0c0c0] border-b border-[#808080]">
        <button
          onClick={handleSave}
          className="flex items-center space-x-1 win-border-outset px-2 py-0.5 active:translate-y-[1px]"
        >
          {savedNotice ? <Check className="w-3.5 h-3.5 text-green-700" /> : <Save className="w-3.5 h-3.5" />}
          <span>{savedNotice ? 'Saved!' : 'Save'}</span>
        </button>

        <label className="flex items-center space-x-1 cursor-pointer">
          <input
            type="checkbox"
            checked={wordWrap}
            onChange={(e) => setWordWrap(e.target.checked)}
            className="rounded-none border-gray-400"
          />
          <span>Word Wrap</span>
        </label>
      </div>

      {/* Text Area */}
      <div className="flex-1 p-1 bg-[#c0c0c0]">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          wrap={wordWrap ? 'soft' : 'off'}
          className="w-full h-full win-border-inset p-2 font-mono text-sm bg-white text-black outline-none resize-none leading-relaxed"
          placeholder="Start typing..."
        />
      </div>

      {/* Status Bar */}
      <div className="win-border-inset px-2 py-0.5 bg-[#c0c0c0] flex justify-between text-[11px] text-gray-700">
        <div className="flex space-x-3">
          <span>Path: {filePath}</span>
        </div>
        <div>
          Lines: {lineCount} | Chars: {charCount}
        </div>
      </div>
    </div>
  );
};
