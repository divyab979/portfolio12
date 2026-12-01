import React, { useRef, useState, useEffect } from 'react';
import { Eraser, Paintbrush, RotateCcw, Download } from 'lucide-react';

const COLORS = [
  '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080',
  '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff',
];

export const PaintApp: React.FC<{ windowId: string }> = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [selectedColor, setSelectedColor] = useState<string>('#000000');
  const [brushSize, setBrushSize] = useState<number>(4);
  const [isEraser, setIsEraser] = useState<boolean>(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Fill white canvas background initially
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = isEraser ? '#ffffff' : selectedColor;
    ctx.lineWidth = isEraser ? brushSize * 4 : brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.closePath();
    setIsDrawing(false);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = 'retro-paint-artwork.png';
    link.click();
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] font-sans text-xs select-none p-2 space-y-2">
      {/* Paint Tools Bar */}
      <div className="win-border-outset p-2 bg-[#d4d0c8] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          {/* Tool Selector */}
          <button
            onClick={() => setIsEraser(false)}
            className={`win-border-outset p-1.5 flex items-center space-x-1 ${
              !isEraser ? 'bg-[#000080] text-white' : 'bg-[#c0c0c0]'
            }`}
            title="Brush Tool"
          >
            <Paintbrush className="w-4 h-4" />
            <span>Brush</span>
          </button>
          <button
            onClick={() => setIsEraser(true)}
            className={`win-border-outset p-1.5 flex items-center space-x-1 ${
              isEraser ? 'bg-[#000080] text-white' : 'bg-[#c0c0c0]'
            }`}
            title="Eraser Tool"
          >
            <Eraser className="w-4 h-4" />
            <span>Eraser</span>
          </button>

          {/* Size Slider */}
          <div className="flex items-center space-x-1 pl-2 border-l border-gray-400">
            <span>Size:</span>
            <input
              type="range"
              min="1"
              max="20"
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="w-20 cursor-pointer"
            />
            <span className="font-mono w-4">{brushSize}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleClear}
            className="win-border-outset px-2 py-1 flex items-center space-x-1 active:translate-y-[1px]"
            title="Clear Canvas"
          >
            <RotateCcw className="w-3.5 h-3.5 text-red-600" />
            <span>Clear</span>
          </button>
          <button
            onClick={handleDownload}
            className="win-border-outset px-2 py-1 flex items-center space-x-1 active:translate-y-[1px]"
            title="Save Image PNG"
          >
            <Download className="w-3.5 h-3.5 text-blue-700" />
            <span>Export PNG</span>
          </button>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 win-border-inset bg-white flex items-center justify-center p-2 overflow-auto">
        <canvas
          ref={canvasRef}
          width={580}
          height={340}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          className="border border-gray-300 cursor-crosshair shadow-inner"
        />
      </div>

      {/* Color Palette Footer */}
      <div className="win-border-outset p-2 bg-[#d4d0c8] flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="font-bold">Active Color:</span>
          <div
            className="w-6 h-6 border-2 border-black win-border-inset"
            style={{ backgroundColor: isEraser ? '#ffffff' : selectedColor }}
          />
        </div>

        {/* Palette Grid */}
        <div className="grid grid-cols-8 gap-1">
          {COLORS.map((color) => (
            <button
              key={color}
              onClick={() => {
                setSelectedColor(color);
                setIsEraser(false);
              }}
              className="w-5 h-5 border border-black win-border-outset hover:scale-110"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
