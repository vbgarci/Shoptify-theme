import React from 'react';
import { Product, Creator, ViewState } from '../types';
import { Compass, Sparkles, Feather, ArrowRight, Star, Heart, Award, Users } from 'lucide-react';
import { motion } from 'motion/react';

interface LandingHeroProps {
  onViewChange: (view: ViewState) => void;
  featuredProducts: Product[];
  creators: Creator[];
  onSelectProduct: (product: Product) => void;
  onSelectCreator: (creatorId: string) => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onViewChange,
  featuredProducts,
  creators,
  onSelectProduct,
  onSelectCreator
}) => {
  return (
    <div className="space-y-24 pb-20">
      
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-[#fbf2eb] rounded-3xl p-8 sm:p-12 md:p-16 border border-[#eae1da] shadow-sm">
        {/* Background decorative patterns */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#99462a]/5 rounded-full blur-3xl -z-10" />
        <div className="absolute left-1/3 bottom-0 w-80 h-80 bg-[#496455]/5 rounded-full blur-2xl -z-10" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-[#fff8f4] border border-[#dbc1b9] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider text-[#99462a] uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Unrushed digital creations</span>
            </div>
            
            <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#1f1b17] leading-[1.1] tracking-tight">
              A sanctuary for digital <span className="text-[#99462a] italic">craftsmanship</span>
            </h1>
            
            <p className="font-sans text-base sm:text-lg text-[#55433d] leading-relaxed max-w-xl">
              Connecting independent physical and digital creators with conscious minds. Discover video series, curated design templates, and high-fidelity assets made with infinite attention.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => onViewChange('marketplace')}
                className="flex items-center justify-center space-x-2 bg-[#99462a] text-[#fff8f4] hover:bg-[#99462a]/95 px-8 py-4 rounded-full font-medium tracking-wide shadow-md hover:shadow-lg transition-all duration-300"
              >
                <span>Browse the Hub</span>
                <Compass className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => onViewChange('creator-studio')}
                className="flex items-center justify-center space-x-2 bg-[#fff8f4] border border-[#dbc1b9] text-[#55433d] hover:bg-[#f5ece5] px-8 py-4 rounded-full font-medium tracking-wide shadow-sm transition-all duration-300"
              >
                <span>Creator Portal</span>
                <Feather className="w-4 h-4" />
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#eae1da] max-w-lg">
              <div>
                <span className="block font-serif-display text-2xl font-bold text-[#99462a]">100%</span>
                <span className="text-[11px] uppercase tracking-wider text-[#88726c]">Human Crafted</span>
              </div>
              <div>
                <span className="block font-serif-display text-2xl font-bold text-[#496455]">15k+</span>
                <span className="text-[11px] uppercase tracking-wider text-[#88726c]">Subscribers</span>
              </div>
              <div>
                <span className="block font-serif-display text-2xl font-bold text-[#1f1b17]">4.9★</span>
                <span className="text-[11px] uppercase tracking-wider text-[#88726c]">Average Rating</span>
              </div>
            </div>
          </div>

          {/* Right Side Featured Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-[#fff8f4] rounded-2xl border border-[#eae1da] p-4 shadow-xl overflow-hidden group">
              <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden bg-[#f5ece5]">
                <img
                  src={featuredProducts[0]?.imageUrl}
                  alt={featuredProducts[0]?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-[#99462a] text-[#fff8f4] px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                  Spotlight Craft
                </div>
              </div>
              
              <div className="pt-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#88726c]">
                  <span>{featuredProducts[0]?.creatorName}</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 fill-[#99462a] text-[#99462a]" />
                    <span className="font-semibold text-[#1f1b17]">{featuredProducts[0]?.rating}</span>
                  </div>
                </div>
                
                <h3 className="font-serif-display text-lg font-semibold text-[#1f1b17] group-hover:text-[#99462a] transition-colors duration-300">
                  {featuredProducts[0]?.title}
                </h3>
                
                <p className="text-xs text-[#55433d]/80 line-clamp-2">
                  {featuredProducts[0]?.description}
                </p>
                
                <div className="flex items-center justify-between pt-2 border-t border-[#f5ece5]">
                  <span className="font-serif-display text-base font-bold text-[#99462a]">
                    ${featuredProducts[0]?.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => onSelectProduct(featuredProducts[0])}
                    className="flex items-center space-x-1 text-xs font-semibold text-[#496455] hover:text-[#99462a] transition-all"
                  >
                    <span>Inspect Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Creators Segment */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#1f1b17]">
            Meet our master <span className="text-[#496455] italic">creators</span>
          </h2>
          <p className="text-sm text-[#55433d] leading-relaxed">
            The heart of Habibis is its makers. These creative pioneers dedicate weeks, sometimes months, to formulating a single course, texture set, or soundscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {creators.slice(0, 3).map((creator) => (
            <div
              key={creator.id}
              onClick={() => onSelectCreator(creator.id)}
              className="bg-[#fff8f4] border border-[#eae1da] hover:border-[#dbc1b9] rounded-2xl p-6 space-y-6 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-[#dbc1b9] bg-[#f5ece5]">
                  <img
                    src={creator.avatarUrl}
                    alt={creator.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="font-serif-display text-base font-bold text-[#1f1b17] group-hover:text-[#99462a] transition-colors">
                    {creator.name}
                  </h3>
                  <p className="text-xs text-[#88726c]">{creator.role}</p>
                  <div className="flex items-center space-x-3 mt-1 text-[11px] text-[#496455] font-medium">
                    <span className="flex items-center space-x-1">
                      <Users className="w-3 h-3" />
                      <span>{creator.followersCount}</span>
                    </span>
                    <span>•</span>
                    <span>{creator.coursesCount} Creations</span>
                  </div>
                </div>
              </div>

              <blockquote className="border-l-2 border-[#99462a] pl-4 italic text-xs text-[#55433d] bg-[#fbf2eb] py-2.5 pr-2 rounded-r-md">
                {creator.quote}
              </blockquote>

              <p className="text-xs text-[#55433d]/90 leading-relaxed line-clamp-3">
                {creator.bio}
              </p>

              {/* Items Preview strip */}
              <div className="space-y-2">
                <span className="block text-[10px] uppercase tracking-widest text-[#88726c] font-bold">
                  Featured Works:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {creator.itemsPreviewUrls?.slice(0, 3).map((url, i) => (
                    <div key={i} className="h-14 rounded-lg bg-[#f5ece5] overflow-hidden border border-[#eae1da]">
                      <img
                        src={url}
                        alt="work preview"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )) || (
                    <div className="col-span-3 text-center text-[10px] text-[#88726c] bg-[#fbf2eb] py-2 rounded">
                      Digital items cataloged
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy Callout / Bento Strip */}
      <section className="bg-[#496455] text-[#fff8f4] rounded-3xl p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-md">
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-[#fff8f4]/5 rounded-full blur-2xl -z-10" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold leading-tight">
              We stand for the <span className="text-[#ccead6] italic">Slow Creative Economy</span>
            </h2>
            <p className="text-sm text-[#ccead6] leading-relaxed">
              In a digital world oversaturated with AI slop and automated content mills, Habibis values pure, focused human intelligence. Every tutorial, asset, template, or brush listed here comes from a real heartbeat.
            </p>
            
            <div className="space-y-4 pt-2">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-[#ccead6]/10 flex items-center justify-center mt-0.5 text-[#ccead6]">
                  <Award className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#fff8f4]">Surgical Attention to Detail</h4>
                  <p className="text-xs text-[#ccead6]/80">Courses are structured incrementally with step-by-step close-ups.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-[#ccead6]/10 flex items-center justify-center mt-0.5 text-[#ccead6]">
                  <Star className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#fff8f4]">Premium Quality Assured</h4>
                  <p className="text-xs text-[#ccead6]/80">Assets are strictly peer-reviewed for performance, resolution, and design standards.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#5c7a6b] p-6 rounded-2xl border border-[#ccead6]/10 space-y-2">
              <Feather className="w-8 h-8 text-[#ccead6]" />
              <h3 className="font-serif-display text-lg font-semibold">Video series</h3>
              <p className="text-xs text-[#ccead6]/85">Cinematic guides made with deep artistic expertise.</p>
            </div>
            
            <div className="bg-[#5c7a6b] p-6 rounded-2xl border border-[#ccead6]/10 space-y-2">
              <Compass className="w-8 h-8 text-[#ccead6]" />
              <h3 className="font-serif-display text-lg font-semibold">Assets</h3>
              <p className="text-xs text-[#ccead6]/85">High fidelity brushes, presets, and organic sounds.</p>
            </div>

            <div className="bg-[#5c7a6b] p-6 rounded-2xl border border-[#ccead6]/10 space-y-2 col-span-2 text-center">
              <h3 className="font-serif-display text-xl font-bold text-[#ccead6]">Ready to start learning?</h3>
              <button
                onClick={() => onViewChange('marketplace')}
                className="mt-2 inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#1f1b17] bg-[#ccead6] hover:bg-[#fff8f4] transition-all px-6 py-2.5 rounded-full"
              >
                <span>Browse original items</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
