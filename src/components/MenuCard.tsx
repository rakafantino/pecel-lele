import React from 'react';
import type { MenuItem } from '../data/mockData';

interface MenuCardProps {
  item: MenuItem;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  return (
    <div className="bg-white p-4 rounded-xl border-4 border-black shadow-hard flex flex-col h-full hover:-translate-y-1 transition-transform duration-300 group">
      
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-lg border-2 border-slate-200 mb-4 bg-slate-100 aspect-[4/3]">
        {item.popular && (
          <div className="absolute top-2 right-2 bg-primary text-white text-[10px] font-black px-2 py-1 rounded border border-black z-10 shadow-sm rotate-3">
            POPULAR
          </div>
        )}
        
        {item.image ? (
          <div 
            className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500" 
            style={{ backgroundImage: `url('${item.image}')` }}
            aria-label={item.name}
          ></div>
        ) : (
          <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400">
            <span className="material-symbols-outlined text-5xl">restaurant</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow gap-2">
        <div className="flex justify-between items-start gap-2">
          <h3 className="text-xl font-black uppercase text-black leading-tight line-clamp-2">
            {item.name}
          </h3>
          <span className="bg-banner-green text-white text-sm font-bold px-2 py-1 rounded border border-black shadow-sm transform -rotate-2 whitespace-nowrap">
            {item.price === '0' ? 'Free' : item.price}
          </span>
        </div>
        
        <p className="text-slate-600 text-sm font-medium line-clamp-3 leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
};
