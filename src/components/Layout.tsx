import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isLokasi = location.pathname === '/lokasi';
  const isMenu = location.pathname === '/menu';

  // Helper to determine active state style
  const getLinkClass = (isActive: boolean) => 
    `text-sm font-bold uppercase tracking-widest ${isActive ? 'text-yellow-300 border-b-2 border-yellow-300 pb-0.5' : 'text-white hover:underline decoration-2 underline-offset-4'}`;

  return (
    // Body class is handled in global css, but layout container handles relative positioning
    <div className="layout-container flex h-full grow flex-col relative min-h-screen">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 text-primary opacity-20 transform -rotate-12 pointer-events-none hidden lg:block">
        <span className="material-symbols-outlined text-9xl">local_fire_department</span>
      </div>
      <div className="absolute top-40 right-20 text-green-700 opacity-20 transform rotate-45 pointer-events-none hidden lg:block">
        <span className="material-symbols-outlined text-9xl">nutrition</span>
      </div>
      <div className="absolute bottom-1/3 left-20 text-banner-orange opacity-20 transform rotate-12 pointer-events-none hidden lg:block">
        <span className="material-symbols-outlined text-8xl">local_pizza</span>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-banner-green text-white border-b-4 border-white shadow-hard">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-10 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl text-yellow-300">dining</span>
            <Link to="/">
              <h2 className="text-white text-xl font-black uppercase tracking-wider shadow-sm">Pecel Lele Barokah</h2>
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <div className="flex items-center gap-8 hidden md:flex">
            <nav className="flex gap-6">
              <Link to="/" className={getLinkClass(isHome)}>Home</Link>
              <Link to="/menu" className={getLinkClass(isMenu)}>Menu</Link>
              <Link to="/lokasi" className={getLinkClass(isLokasi)}>Lokasi</Link>
            </nav>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-banner-green border-t border-white p-4 flex flex-col gap-4">
             <Link to="/" className="text-white font-bold uppercase">Home</Link>
             <Link to="/menu" className="text-yellow-300 font-bold uppercase">Menu</Link>
             <Link to="/lokasi" className="text-white font-bold uppercase">Lokasi</Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>


    </div>
  );
};
