import React from 'react';
import { ViewState } from '../types';
import { Store, Sparkles, Compass, Feather, LogIn, ChevronRight } from 'lucide-react';

interface NavbarProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
  creatorMode: boolean;
  onToggleCreatorMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onViewChange,
  creatorMode,
  onToggleCreatorMode
}) => {
  return (
    <nav className="sticky top-0 z-40 bg-[#fff8f4]/95 backdrop-blur-md border-b border-[#eae1da] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => onViewChange('landing')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-[#99462a] flex items-center justify-center text-[#fff8f4] shadow-sm group-hover:scale-105 transition-transform duration-300">
              <Feather className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif-display text-2xl font-semibold tracking-wide text-[#99462a]">
                Habibis
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#88726c]">
                Artisanal Hub
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => onViewChange('landing')}
              className={`font-sans text-sm font-medium tracking-wide transition-colors duration-300 ${
                currentView === 'landing' 
                  ? 'text-[#99462a]' 
                  : 'text-[#55433d] hover:text-[#99462a]'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onViewChange('marketplace')}
              className={`flex items-center space-x-1.5 font-sans text-sm font-medium tracking-wide transition-colors duration-300 ${
                currentView === 'marketplace' || currentView === 'detail'
                  ? 'text-[#99462a]' 
                  : 'text-[#55433d] hover:text-[#99462a]'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Browse Marketplace</span>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onToggleCreatorMode}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full border text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                creatorMode
                  ? 'bg-[#496455] border-[#496455] text-[#fff8f4] shadow-sm'
                  : 'border-[#88726c] text-[#55433d] hover:bg-[#eae1da]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{creatorMode ? 'Creator Studio Active' : 'Creator Studio'}</span>
            </button>

            {/* Simulated User Profile */}
            <div className="flex items-center space-x-2 border-l border-[#eae1da] pl-4">
              <div className="w-9 h-9 rounded-full bg-[#eae1da] border border-[#dbc1b9] flex items-center justify-center text-[#55433d] font-bold text-xs shadow-sm">
                ME
              </div>
              <span className="hidden lg:inline text-xs font-medium text-[#55433d]">
                Visitor
              </span>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};
