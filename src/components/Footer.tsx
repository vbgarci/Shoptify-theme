import React from 'react';
import { Feather, Mail, Shield, Award, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#f5ece5] border-t border-[#eae1da] text-[#55433d] pt-16 pb-12 mt-auto transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Segment */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-[#eae1da]">
          
          {/* Logo & Philosophy */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-[#99462a] flex items-center justify-center text-[#fff8f4]">
                <Feather className="w-4 h-4" />
              </div>
              <span className="font-serif-display text-xl font-bold tracking-wide text-[#99462a]">
                Habibis
              </span>
            </div>
            <p className="font-sans text-sm text-[#55433d]/80 leading-relaxed max-w-sm">
              We connect digital creators with mindful audiences. Our platform is dedicated to sharing human-centric knowledge, hand-crafted masterclasses, and curated textures that elevate the digital workspace.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-serif-display text-base font-semibold text-[#1f1b17] tracking-wider mb-4">
              Our Vision
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-[#99462a]" />
                <span>100% Human Creators</span>
              </li>
              <li className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-[#99462a]" />
                <span>Authentic Knowledge</span>
              </li>
              <li className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-[#99462a]" />
                <span>Slow Creative Economy</span>
              </li>
            </ul>
          </div>

          {/* Support / Context */}
          <div>
            <h4 className="font-serif-display text-base font-semibold text-[#1f1b17] tracking-wider mb-4">
              Stay Connected
            </h4>
            <p className="text-sm text-[#55433d]/80 mb-4">
              Subscribe to the weekly Habibis digest of curated digital crafts.
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-4 py-2 text-xs bg-[#fff8f4] border border-[#dbc1b9] rounded-l-md focus:outline-none focus:ring-1 focus:ring-[#99462a] placeholder-[#88726c]/60"
              />
              <button className="bg-[#99462a] text-[#fff8f4] px-4 py-2 rounded-r-md hover:bg-[#99462a]/90 transition-all text-xs font-semibold">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Segment */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#88726c]">
          <p>© {new Date().getFullYear()} Habibis Digital Marketplace. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="hover:text-[#99462a] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#99462a] cursor-pointer">Terms of Craft</span>
            <span className="hover:text-[#99462a] cursor-pointer">Sitemap</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
