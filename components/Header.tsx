
import React from 'react';
import { Type, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Type className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              LaTeX Prettify
            </h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">AI-Powered Formatter</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            Gemini 3 Pro Powered
          </span>
        </div>
      </div>
    </header>
  );
};
