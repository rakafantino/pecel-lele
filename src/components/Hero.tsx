import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="px-4 md:px-10 lg:px-20 py-10 flex flex-col items-center">
      <div className="text-center mb-12 relative z-10">
        <span className="bg-white/80 border-2 border-black px-4 py-1 rounded-full text-banner-green font-black uppercase text-xs tracking-widest mb-4 inline-block shadow-hard-sm">
          Warung Kaki Lima Rasa Bintang Lima
        </span>
        <h1 className="text-6xl md:text-8xl font-serif font-black text-primary tracking-tight text-stroke-title transform -rotate-1 hover:rotate-0 transition-transform duration-300">
          DAFTAR MENU
        </h1>
        <div className="h-2 w-32 bg-black mx-auto mt-4 rounded-full"></div>
      </div>
    </div>
  );
};
