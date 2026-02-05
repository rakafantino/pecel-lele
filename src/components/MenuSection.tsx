import React from 'react';
import { MenuData } from '../data/mockData';
import { MenuCard } from './MenuCard';

export const MenuSection: React.FC = () => {
  // Hardcoded structure based on design requirement order
  const heavyMeals = MenuData.filter(item => item.category === 'Lauk Goreng');
  const extras = MenuData.filter(item => item.category === 'Sambal & Extra');
  const drinks = MenuData.filter(item => item.category === 'Minuman Segar');

  return (
    <div className="w-full max-w-[1200px] mx-auto space-y-16 px-4 mb-20">
      
      {/* Heavy Meals Section */}
      <section>
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-primary text-white p-2 border-2 border-black shadow-hard-sm rounded-lg rotate-2">
            <span className="material-symbols-outlined text-3xl">skillet</span>
          </div>
          <h2 className="text-4xl font-black uppercase text-black text-stroke-white">Lauk Goreng</h2>
          <div className="h-1 bg-black flex-grow ml-4 rounded-full opacity-20"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {heavyMeals.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Extras Section */}
      <section>
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-primary text-white p-2 border-2 border-black shadow-hard-sm rounded-lg -rotate-2">
            <span className="material-symbols-outlined text-3xl">local_fire_department</span>
          </div>
          <h2 className="text-4xl font-black uppercase text-black text-stroke-white">Sambal & Extra</h2>
          <div className="h-1 bg-black flex-grow ml-4 rounded-full opacity-20"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {extras.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Drinks Section */}
      <section className="pb-20">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-primary text-white p-2 border-2 border-black shadow-hard-sm rounded-lg rotate-2">
            <span className="material-symbols-outlined text-3xl">local_bar</span>
          </div>
          <h2 className="text-4xl font-black uppercase text-black text-stroke-white">Minuman Segar</h2>
          <div className="h-1 bg-black flex-grow ml-4 rounded-full opacity-20"></div>
        </div>
         
        {/* Adjusted grid to match others for consistency, maybe slighty smaller cards by using 4 cols */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
           {drinks.map(item => (
              <MenuCard key={item.id} item={item} />
           ))}
        </div>
      </section>

    </div>
  );
};
