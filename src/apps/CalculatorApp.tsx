import React, { useState } from 'react';
import { useSound } from '../context/SoundContext';

export const CalculatorApp: React.FC<{ windowId: string }> = () => {
  const [display, setDisplay] = useState<string>('0');
  const [memory, setMemory] = useState<number>(0);
  const [prevVal, setPrevVal] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForNext, setWaitingForNext] = useState<boolean>(false);
  const sound = useSound();

  const handleDigit = (digit: string) => {
    sound.playClick();
    if (display === '0' || waitingForNext) {
      setDisplay(digit);
      setWaitingForNext(false);
    } else {
      setDisplay(display + digit);
    }
  };

  const handleDot = () => {
    sound.playClick();
    if (waitingForNext) {
      setDisplay('0.');
      setWaitingForNext(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperator = (op: string) => {
    sound.playClick();
    const current = parseFloat(display);
    if (prevVal === null) {
      setPrevVal(current);
    } else if (operator) {
      const result = calculate(prevVal, current, operator);
      setPrevVal(result);
      setDisplay(String(result));
    }
    setOperator(op);
    setWaitingForNext(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleEquals = () => {
    sound.playClick();
    if (prevVal !== null && operator) {
      const current = parseFloat(display);
      const result = calculate(prevVal, current, operator);
      setDisplay(String(result));
      setPrevVal(null);
      setOperator(null);
      setWaitingForNext(true);
    }
  };

  const handleClear = () => {
    sound.playClick();
    setDisplay('0');
    setPrevVal(null);
    setOperator(null);
    setWaitingForNext(false);
  };

  const handleClearEntry = () => {
    sound.playClick();
    setDisplay('0');
  };

  const handleBackspace = () => {
    sound.playClick();
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleMemory = (action: string) => {
    sound.playClick();
    const val = parseFloat(display);
    if (action === 'MC') setMemory(0);
    if (action === 'MR') setDisplay(String(memory));
    if (action === 'M+') setMemory(memory + val);
    if (action === 'MS') setMemory(val);
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] font-sans text-xs select-none p-3 space-y-3">
      {/* Display Screen */}
      <div className="win-border-inset bg-white p-2 text-right font-mono text-xl font-bold tracking-widest text-black overflow-x-auto">
        {display}
      </div>

      {/* Memory Status Indicator */}
      <div className="flex justify-between items-center text-[11px] text-gray-700 px-1">
        <span className="win-border-inset px-2 py-0.5 bg-[#c0c0c0] font-mono">
          {memory !== 0 ? 'M' : ' '}
        </span>
        <span className="font-mono text-blue-900 font-bold">{operator ? `Op: ${operator}` : ''}</span>
      </div>

      {/* Keypad Grid */}
      <div className="grid grid-cols-5 gap-1.5 flex-1">
        {/* Top Control row */}
        <button onClick={handleBackspace} className="win-border-outset font-bold text-red-700 active:translate-y-[1px]">Back</button>
        <button onClick={handleClearEntry} className="win-border-outset font-bold text-red-700 active:translate-y-[1px]">CE</button>
        <button onClick={handleClear} className="win-border-outset font-bold text-red-700 active:translate-y-[1px]">C</button>
        <button onClick={() => handleMemory('MC')} className="win-border-outset font-bold text-blue-900 active:translate-y-[1px]">MC</button>
        <button onClick={() => handleMemory('MR')} className="win-border-outset font-bold text-blue-900 active:translate-y-[1px]">MR</button>

        {/* Row 1 */}
        <button onClick={() => handleDigit('7')} className="win-border-outset font-bold text-lg bg-white active:translate-y-[1px]">7</button>
        <button onClick={() => handleDigit('8')} className="win-border-outset font-bold text-lg bg-white active:translate-y-[1px]">8</button>
        <button onClick={() => handleDigit('9')} className="win-border-outset font-bold text-lg bg-white active:translate-y-[1px]">9</button>
        <button onClick={() => handleOperator('/')} className="win-border-outset font-bold text-red-700 text-base active:translate-y-[1px]"> / </button>
        <button onClick={() => handleMemory('MS')} className="win-border-outset font-bold text-blue-900 active:translate-y-[1px]">MS</button>

        {/* Row 2 */}
        <button onClick={() => handleDigit('4')} className="win-border-outset font-bold text-lg bg-white active:translate-y-[1px]">4</button>
        <button onClick={() => handleDigit('5')} className="win-border-outset font-bold text-lg bg-white active:translate-y-[1px]">5</button>
        <button onClick={() => handleDigit('6')} className="win-border-outset font-bold text-lg bg-white active:translate-y-[1px]">6</button>
        <button onClick={() => handleOperator('*')} className="win-border-outset font-bold text-red-700 text-base active:translate-y-[1px]"> * </button>
        <button onClick={() => handleMemory('M+')} className="win-border-outset font-bold text-blue-900 active:translate-y-[1px]">M+</button>

        {/* Row 3 */}
        <button onClick={() => handleDigit('1')} className="win-border-outset font-bold text-lg bg-white active:translate-y-[1px]">1</button>
        <button onClick={() => handleDigit('2')} className="win-border-outset font-bold text-lg bg-white active:translate-y-[1px]">2</button>
        <button onClick={() => handleDigit('3')} className="win-border-outset font-bold text-lg bg-white active:translate-y-[1px]">3</button>
        <button onClick={() => handleOperator('-')} className="win-border-outset font-bold text-red-700 text-base active:translate-y-[1px]"> - </button>
        <button onClick={handleEquals} className="win-border-outset font-bold text-red-700 text-lg row-span-2 active:translate-y-[1px] bg-yellow-100">=</button>

        {/* Row 4 */}
        <button onClick={() => handleDigit('0')} className="win-border-outset font-bold text-lg bg-white col-span-2 active:translate-y-[1px]">0</button>
        <button onClick={handleDot} className="win-border-outset font-bold text-lg bg-white active:translate-y-[1px]">.</button>
        <button onClick={() => handleOperator('+')} className="win-border-outset font-bold text-red-700 text-base active:translate-y-[1px]"> + </button>
      </div>
    </div>
  );
};
