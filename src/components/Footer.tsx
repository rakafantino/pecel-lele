import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-banner-green text-white py-10 border-t-4 border-white z-20 relative" id="lokasi">
      <div className="max-w-[1080px] mx-auto px-4 md:px-10 flex flex-col md:flex-row gap-8 justify-between">
        
        <div className="flex flex-col gap-4 max-w-sm">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-3xl text-yellow-300">dining</span>
            <h2 className="text-xl font-black uppercase">Pecel Lele Barokah</h2>
          </div>
          <p className="text-white/80 text-sm">
            Kami menyajikan pecel lele dan ayam goreng dengan resep warisan keluarga sejak 1998. Halal, Enak, Murah!
          </p>
          <div className="flex gap-4 mt-2">
            <a className="text-white hover:text-yellow-300" href="#"><span className="material-symbols-outlined">social_leaderboard</span></a>
            <a className="text-white hover:text-yellow-300" href="#"><span className="material-symbols-outlined">photo_camera</span></a>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold uppercase text-yellow-300 border-b border-white/20 pb-2">Jam Buka</h3>
          <ul className="text-sm space-y-2">
            <li className="flex justify-between w-48"><span>Senin - Sabtu:</span> <span>17:00 - 23:00</span></li>
            <li className="flex justify-between w-48"><span>Minggu:</span> <span>Libur</span></li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold uppercase text-yellow-300 border-b border-white/20 pb-2">Kontak & Lokasi</h3>
          <div className="flex gap-2 items-start text-sm">
            <span className="material-symbols-outlined text-base mt-0.5">location_on</span>
            <p>Jl. Raya Kebon Jeruk No. 25,<br/>Jakarta Barat</p>
          </div>
          <div className="flex gap-2 items-center text-sm">
            <span className="material-symbols-outlined text-base">call</span>
            <p>0812-3456-7890</p>
          </div>
        </div>

      </div>
      
      <div className="text-center text-xs text-white/50 mt-10 pt-4 border-t border-white/10">
        © 2024 Pecel Lele Barokah. All rights reserved.
      </div>
    </footer>
  );
};
