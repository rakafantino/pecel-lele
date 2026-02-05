import React from 'react';

export const LokasiPage: React.FC = () => {
  return (
    <div className="bg-primary-yellow min-h-screen border-x-[16px] border-banner-green relative overflow-hidden flex flex-col font-display-modern">
       {/* Background Pattern */}
       <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAMng_4rSAzchMgCZ2J31OBW7OEtD-Fnsifm7VE89duEByV1axh3Ejw0sfKgrvJnbrR6qc6tfwO4_HQeTVt7tqPbUzwYQaLHelJMLpMqzkU7vs4aXq3VrLKs5KHP_jDJZUhtJhSKvvCewF_Xd-T7FYW0DCoyvJ8dXkVxO7tKooX_t_NBIoFx5o7X-8LG19abpr8k31KVUn-CxlJRLdcclgmo1-_0bIg0BzABUBz7sGXdwopeAW4uOCDxB6EyByGwxxTsQh7eNEu1677')" }}></div>

      <div className="layout-container flex flex-col items-center py-10 lg:py-16 px-4 md:px-10 lg:px-40 relative z-10 flex-grow">
        <div className="layout-content-container flex flex-col max-w-[1200px] w-full gap-12 lg:flex-row">
          
          {/* Left Column: Contact Info */}
          <div className="flex flex-col gap-6 flex-1 relative">
             {/* Decorative Arrow SVG */}
             <div className="absolute -top-16 -left-12 lg:-left-20 pointer-events-none z-0 rotate-12 opacity-90 hidden md:block">
                <svg fill="none" height="120" viewBox="0 0 200 120" width="180" xmlns="http://www.w3.org/2000/svg">
                  <path d="M160 60C160 30 130 10 90 10C50 10 20 40 10 60C20 80 50 110 90 110C130 110 160 90 160 60Z" fill="#333" stroke="#181811" strokeWidth="4"></path>
                  <path d="M160 60L190 40M160 60L190 80" stroke="#181811" strokeLinecap="round" strokeWidth="4"></path>
                  <circle cx="50" cy="45" fill="white" r="5"></circle>
                  <path d="M40 60Q70 70 100 60" stroke="white" strokeLinecap="round" strokeWidth="2"></path>
                  <path d="M30 60C10 60 -10 40 -20 30" fill="none" stroke="#181811" strokeWidth="3"></path>
                  <path d="M30 60C10 70 -10 90 -20 100" fill="none" stroke="#181811" strokeWidth="3"></path>
                </svg>
             </div>

            <div className="relative z-10 flex flex-col gap-2 mt-4 lg:mt-0">
               <span className="text-sm font-black uppercase tracking-widest text-[#181811] bg-white w-fit px-2 py-1 border-2 border-black rotate-[-2deg] shadow-hard-sm">Kontak Kami</span>
               <h1 className="text-banner-red font-serif-banner text-5xl md:text-7xl leading-none tracking-tight drop-shadow-xl" style={{ textShadow: "4px 4px 0px #181811", WebkitTextStroke: "2px #000" }}>
                  PECEL LELE <br/>
                  <span className="text-primary-yellow" style={{ textShadow: "4px 4px 0px #181811", WebkitTextStroke: "2px #000" }}>BAROKAH</span>
               </h1>
               <p className="text-[#181811] text-lg font-bold leading-normal max-w-[480px] mt-4">
                  Mau pesan buat acara atau sekedar makan siang? Hubungi kami langsung. Rasa bintang lima, harga kaki lima!
               </p>
            </div>

            <div className="flex flex-col gap-4 mt-4">
              <div className="group flex items-center gap-4 rounded-xl border-4 border-[#181811] bg-white p-5 shadow-[8px_8px_0px_#000] transition-all hover:-translate-y-1">
                <div className="flex items-center justify-center rounded-full bg-banner-green p-3 border-2 border-black text-white">
                  <span className="material-symbols-outlined text-3xl">chat</span>
                </div>
                <div className="flex flex-col">
                   <span className="text-xs font-black uppercase tracking-widest text-banner-green">Order Via WA</span>
                   <a className="text-2xl md:text-3xl font-black text-[#181811] font-display hover:text-banner-red transition-colors" href="#">0812-3456-7890</a>
                </div>
              </div>

              <div className="group flex items-center gap-4 rounded-xl border-4 border-[#181811] bg-white p-5 shadow-[8px_8px_0px_#000] transition-all hover:-translate-y-1">
                <div className="flex items-center justify-center rounded-full bg-banner-red p-3 border-2 border-black text-white">
                  <span className="material-symbols-outlined text-3xl">call</span>
                </div>
                <div className="flex flex-col">
                   <span className="text-xs font-black uppercase tracking-widest text-banner-red">Telepon Langsung</span>
                   <a className="text-2xl md:text-3xl font-black text-[#181811] font-display hover:text-banner-red transition-colors" href="#">(021) 555-0199</a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Map */}
          <div className="flex flex-col flex-1 gap-6 relative">
             <div className="absolute -right-8 -top-8 z-20 hidden lg:block rotate-45">
                 <svg fill="none" height="100" viewBox="0 0 100 100" width="100" xmlns="http://www.w3.org/2000/svg">
                  <path d="M80 10 C 80 10, 20 20, 20 80" fill="none" stroke="#d91e1e" strokeLinecap="round" strokeWidth="14"></path>
                  <path d="M80 10 L 90 0 M 80 10 L 70 0" stroke="#00913f" strokeLinecap="round" strokeWidth="8"></path>
                 </svg>
             </div>

             <div className="w-full aspect-square md:aspect-video lg:aspect-square lg:max-h-[500px] bg-white overflow-hidden relative z-10 group rotate-1" style={{ border: "12px solid #00913f", borderRadius: "4px", boxShadow: "8px 8px 0px #181811" }}>
               <iframe allowFullScreen height="100%" loading="lazy" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.336687834516!2d106.812228314769!3d-6.218146995498878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e4e9a3e2bb%3A0x6b4f7b6b3b3b3b3b!2sJakarta%2C%20Indonesia!5e0!3m2!1sen!2sus!4v1625634215891!5m2!1sen!2sus" style={{ border: 0 }} title="Map showing location of Pecel Lele Barokah in Jakarta" width="100%"></iframe>
             </div>

             <div className="bg-white transform -rotate-1 p-6 rounded-lg shadow-[8px_8px_0px_#181811] border-4 border-[#181811] mt-4 relative overflow-hidden">
                <div className="relative z-10 text-center">
                   <div className="inline-block bg-banner-red text-white text-xs font-bold px-2 py-1 mb-2 uppercase tracking-widest border border-black">Lokasi Outlet</div>
                   <h3 className="text-banner-red font-serif-banner uppercase text-2xl md:text-3xl leading-tight" style={{ textShadow: "2px 2px 0px #f4f425, -1px -1px 0 #000" }}>
                      Jl. Raya Pecel Lele No. 123
                   </h3>
                   <p className="text-[#181811] font-black text-xl mt-1 uppercase tracking-tighter">Jakarta Selatan, Indonesia</p>
                </div>
             </div>
          </div>

        </div>
      </div>

       {/* Marquee Footer */}
       <div className="w-full h-14 flex items-center overflow-hidden whitespace-nowrap bg-banner-green border-t-4 border-[#181811]">
         <div className="animate-marquee flex gap-8 py-2 text-white w-full">
            {/* Duplicate content for marquee effect */}
            {[...Array(20)].map((_, i) => (
                <span key={i} className="text-xl font-serif-banner uppercase tracking-widest flex-shrink-0">★ Pecel Lele Barokah ★ Sambal Setan Pedas Gila ★ Ayam Goreng Gurih ★ Buka Sampai Malam</span>
            ))}
         </div>
       </div>

       <style>{`
         @keyframes marquee {
           0% { transform: translateX(0); }
           100% { transform: translateX(-50%); }
         }
         .animate-marquee {
           display: flex;
           animation: marquee 60s linear infinite;
         }
       `}</style>
    </div>
  );
};
