import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { useSound } from '../context/SoundContext';
import { siteConfig } from '../config/site';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

const BOT_RESPONSES: Record<string, string> = {
  default:
    'I can point you to the Skills inventory, Projects shelf, or Resume page. Try asking about stack, projects, or contact.',
  skills:
    'Main stack: React, TypeScript, Python, Django, Node. See the Skills tab for the full list.',
  experience:
    'Work history lives on the Resume page — add your roles there when you update the site.',
  projects:
    'Open Projects from the top bar (Game Boy view) for Rydzee, Aatman, GameUp, and Metro.',
  contact: siteConfig.email
    ? `Email: ${siteConfig.email}${siteConfig.githubUrl ? ` · GitHub: ${siteConfig.githubUrl}` : ''}`
    : 'Add email and links in src/config/site.ts, then ask again.',
  hire: 'Availability isn’t listed here — add a line on the resume when you want that public.',
};

export const MessengerApp: React.FC<{ windowId: string }> = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: `Hi — I'm a helper bot for ${siteConfig.displayName}'s portfolio. Ask about skills, projects, or how to get in touch.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const sound = useSound();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    sound.playClick();
    const userText = inputValue.trim();
    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    // Generate intelligent Bot reply
    setTimeout(() => {
      sound.playBeep(600, 0.1);
      const query = userText.toLowerCase();
      let botReply = BOT_RESPONSES.default;

      if (query.includes('skill') || query.includes('stack') || query.includes('tech')) {
        botReply = BOT_RESPONSES.skills;
      } else if (query.includes('exp') || query.includes('work') || query.includes('job') || query.includes('role')) {
        botReply = BOT_RESPONSES.experience;
      } else if (query.includes('proj') || query.includes('demo') || query.includes('app')) {
        botReply = BOT_RESPONSES.projects;
      } else if (query.includes('contact') || query.includes('email') || query.includes('reach')) {
        botReply = BOT_RESPONSES.contact;
      } else if (query.includes('hire') || query.includes('available') || query.includes('salary')) {
        botReply = BOT_RESPONSES.hire;
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    }, 600);
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] font-sans text-xs select-none p-2">
      {/* Top Messenger Status Banner */}
      <div className="win-border-outset p-2 bg-[#000080] text-white flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Bot className="w-6 h-6 text-yellow-400" />
            <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border border-black" />
          </div>
          <div>
            <div className="font-bold text-sm">AlexBot v2.4 (Online)</div>
            <div className="text-[10px] text-gray-300">Retro AI Virtual Assistant</div>
          </div>
        </div>
        <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
      </div>

      {/* Messages Scroll View */}
      <div className="flex-1 win-border-inset bg-white p-3 overflow-y-auto space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.sender === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div className="flex items-center space-x-1 text-[10px] text-gray-500 mb-0.5">
              {msg.sender === 'user' ? (
                <>
                  <span>You</span>
                  <User className="w-3 h-3 text-blue-600" />
                </>
              ) : (
                <>
                  <Bot className="w-3 h-3 text-purple-600" />
                  <span>AlexBot</span>
                </>
              )}
              <span>• {msg.timestamp}</span>
            </div>
            <div
              className={`p-2.5 rounded max-w-[80%] leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[#000080] text-white rounded-br-none'
                  : 'bg-[#f0f0f0] text-black border border-gray-300 rounded-bl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSendMessage} className="mt-2 flex items-center space-x-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask a question (e.g., 'What are your skills?')"
          className="flex-1 win-border-inset p-2 bg-white text-black outline-none font-sans"
        />
        <button
          type="submit"
          className="win-border-outset px-3 py-2 bg-[#c0c0c0] font-bold flex items-center space-x-1 active:translate-y-[1px]"
        >
          <Send className="w-3.5 h-3.5 text-blue-800" />
          <span>Send</span>
        </button>
      </form>
    </div>
  );
};
