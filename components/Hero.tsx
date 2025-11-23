import React from 'react';
import { Search, MapPin, ChevronDown } from 'lucide-react';
import { HERO_IMAGES } from '../constants';

const Hero: React.FC = () => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2070&auto=format&fit=crop"; // Fallback to Swayambhunath
  };

  return (
    <div className="relative bg-nepal-primary overflow-hidden min-h-[600px] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGES[0]}
          alt="Nepal Landscape"
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-nepal-primary/90 via-nepal-primary/70 to-nepal-primary/40"></div>
        {/* Decorative pattern overlay */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full pt-16 pb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-8 animate-fade-in-up">
          <span className="animate-pulse">🇳🇵</span> The #1 Digital Community for Nepalis Worldwide
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight drop-shadow-lg">
          Connect with Nepal's Vibrant <br />
          <span className="text-nepal-secondary">Communities & Culture</span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-100 mb-10 font-light leading-relaxed">
          Discover local events, join interest groups, and find Nepali businesses near you. Your digital gateway to everything Nepal.
        </p>

        {/* Search Bar Container */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-2 flex flex-col md:flex-row gap-2 transform transition-all hover:scale-[1.01]">
          <div className="flex-1 flex items-center px-4 h-12 md:h-14 border-b md:border-b-0 md:border-r border-gray-100">
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input 
              type="text" 
              placeholder="Search events, people, or businesses..." 
              className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
            />
          </div>
          
          <div className="flex-1 flex items-center px-4 h-12 md:h-14 border-b md:border-b-0 md:border-r border-gray-100">
            <MapPin className="w-5 h-5 text-gray-400 mr-3" />
            <div className="relative w-full">
              <select className="w-full bg-transparent outline-none text-gray-700 cursor-pointer appearance-none">
                <option>All Locations</option>
                <option>Kathmandu</option>
                <option>Pokhara</option>
                <option>Lalitpur</option>
                <option>Bhaktapur</option>
                <option>Chitwan</option>
                <option>Butwal</option>
                <option>Dharan</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>

          <button className="bg-nepal-secondary hover:bg-orange-600 text-white font-bold h-12 md:h-14 px-8 rounded-xl transition-colors shadow-md flex items-center justify-center">
            Search
          </button>
        </div>

        {/* Quick Tags */}
        <div className="mt-8 flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-sm text-white/90">
          <span className="opacity-70">Popular:</span>
          <button className="hover:text-white hover:underline decoration-nepal-secondary decoration-2 underline-offset-4 transition-all">Dashain 2024</button>
          <button className="hover:text-white hover:underline decoration-nepal-secondary decoration-2 underline-offset-4 transition-all">Trekking Partners</button>
          <button className="hover:text-white hover:underline decoration-nepal-secondary decoration-2 underline-offset-4 transition-all">Study Abroad</button>
          <button className="hover:text-white hover:underline decoration-nepal-secondary decoration-2 underline-offset-4 transition-all">Newari Food</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;