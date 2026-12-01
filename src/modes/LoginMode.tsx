import React, { useState } from 'react';
import { useSound } from '../context/SoundContext';
import { Key, UserCheck, ShieldCheck } from 'lucide-react';

interface LoginModeProps {
  onLogin: () => void;
}

export const LoginMode: React.FC<LoginModeProps> = ({ onLogin }) => {
  const [username, setUsername] = useState<string>('Guest Visitor');
  const [password, setPassword] = useState<string>('••••••••');
  const sound = useSound();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playBootChime();
    onLogin();
  };

  return (
    <div className="fixed inset-0 bg-[#008080] flex items-center justify-center p-4 select-none z-[99998]">
      <form
        onSubmit={handleSubmit}
        className="win-border-outset bg-[#c0c0c0] w-full max-w-md p-4 font-sans text-xs space-y-4 shadow-2xl"
      >
        {/* Title Bar */}
        <div className="win-titlebar flex items-center justify-between">
          <span className="flex items-center space-x-1.5">
            <Key className="w-4 h-4 text-yellow-300" />
            <span>Welcome to Retro OS 95</span>
          </span>
        </div>

        {/* Dialog Content Header */}
        <div className="flex items-start space-x-4 p-2 bg-[#d4d0c8] win-border-outset">
          <div className="win-border-inset p-2 bg-[#000080] text-yellow-300">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h2 className="font-bold text-sm text-[#000080]">Network User Authentication</h2>
            <p className="text-gray-700 leading-snug mt-1">
              Type a user name and password to log on to Retro OS Portfolio System.
            </p>
          </div>
        </div>

        {/* Input Fields */}
        <div className="space-y-3 px-2">
          <div className="flex items-center space-x-3">
            <label className="w-24 font-bold text-right">User name:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="flex-1 win-border-inset p-1.5 bg-white font-sans text-black outline-none font-semibold"
            />
          </div>

          <div className="flex items-center space-x-3">
            <label className="w-24 font-bold text-right">Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="flex-1 win-border-inset p-1.5 bg-white font-sans text-black outline-none font-semibold"
            />
          </div>
        </div>

        {/* Dialog Buttons */}
        <div className="flex justify-end space-x-3 pt-2 border-t border-[#808080]">
          <button
            type="submit"
            className="win-border-outset px-5 py-1.5 font-bold bg-[#c0c0c0] flex items-center space-x-1 hover:bg-[#000080] hover:text-white active:translate-y-[1px]"
          >
            <UserCheck className="w-4 h-4" />
            <span>OK (Log In)</span>
          </button>
          <button
            type="button"
            onClick={onLogin}
            className="win-border-outset px-4 py-1.5 font-bold bg-[#c0c0c0] hover:bg-gray-300 active:translate-y-[1px]"
          >
            Guest Login
          </button>
        </div>
      </form>
    </div>
  );
};
