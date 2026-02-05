import React from 'react';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <div className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-10 relative">
        <div className="layout-content-container flex flex-col max-w-[1080px] flex-1">
          <div className="@container">
            <div className="flex flex-col gap-8 py-10 lg:flex-row items-center">
              
              {/* Illustration Area */}
              <div className="w-full lg:w-1/2 flex justify-center order-2 lg:order-1">
                <div className="relative w-full aspect-square max-w-[500px] bg-white border-4 border-banner-green rounded-xl shadow-hard overflow-hidden group">
                  {/* Decorative 'paint' background behind image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-100 to-yellow-100 opacity-50"></div>
                  <div className="absolute inset-0 w-full h-full bg-center bg-contain bg-no-repeat transform group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAjJnU2X9JpDtthEZ-69DxEocp321WPHCa_r74UBeLIUmdZiwrUlZ3FNyMwBL6yn_yyNsrOQvIt_zZHtBF7K2kSVh4_1-WSYXbry5ZalOQkrXW0PLy0eRnJup8f3ZpSI3HxSBbknEuiQBz_cb9dUrv4TX6R9TXtOAQpF5EXrvysGAzeW9ygYTnsLefm35rWzVF0YRiYLyX38-ITB-U3BXFzkBaAzVtshTQ2-YuKFT_tV7uFD9tKZK3n2iydnZNq3cJsGPQdTJSrXXGv")' }}></div>
                  <div className="absolute bottom-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded border border-black shadow-hard-sm -rotate-2">
                    ASLI LAMONGAN
                  </div>
                </div>
              </div>

              {/* Text Area */}
              <div className="flex flex-col gap-6 lg:w-1/2 items-center text-center lg:items-start lg:text-left order-1 lg:order-2">
                <div className="flex flex-col gap-2">
                  <span className="text-banner-green font-black tracking-widest uppercase text-sm bg-white/50 w-fit px-2 py-1 mx-auto lg:mx-0 rounded border border-banner-green">
                    Sejak 1998
                  </span>
                  <h1 className="text-primary text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter drop-shadow-lg" style={{ WebkitTextStroke: "2px black", textShadow: "4px 4px 0px #ffffff" }}>
                    PECEL LELE BAROKAH
                  </h1>
                  <h2 className="text-black text-lg sm:text-xl font-bold mt-4 bg-white/80 p-2 rounded-lg border-2 border-black inline-block shadow-hard-sm transform -rotate-1">
                    "Sambal Dadak, Pedasnya Nampol!"
                  </h2>
                  <p className="text-slate-800 font-medium mt-2 max-w-md mx-auto lg:mx-0">
                    Rasakan sensasi kuliner malam kaki lima yang otentik. Ayam, Lele, Bebek Goreng dengan bumbu kuning rahasia.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4">
                  <Link to="/menu" className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-primary text-white text-lg font-black uppercase tracking-wider border-2 border-black shadow-hard hover:-translate-y-1 hover:shadow-xl transition-all">
                    <span className="truncate">Pesan Sekarang</span>
                    <span className="material-symbols-outlined ml-2">shopping_cart</span>
                  </Link>
                  <Link to="/menu" className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-white text-banner-green text-lg font-bold uppercase tracking-wider border-2 border-banner-green shadow-hard-sm hover:bg-green-50 transition-all">
                    <span>Lihat Menu</span>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

       {/* Menu Andalan Section */}
       <div className="bg-banner-green py-16 border-y-4 border-white" id="featured">
        <div className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center">
          <div className="layout-content-container flex flex-col max-w-[1080px] flex-1">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-2 items-center text-center">
                <h2 className="text-white text-4xl md:text-5xl font-black uppercase tracking-tight" style={{ WebkitTextStroke: "1px black", textShadow: "3px 3px 0px #f20d0d" }}>
                  Menu Andalan
                </h2>
                <p className="text-yellow-200 text-lg font-medium max-w-[720px]">
                  Digoreng dadakan, anget-anget nyoy!
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Featured Items */}
                <div className="flex flex-col gap-4 p-4 rounded-xl border-4 border-black bg-white shadow-hard hover:scale-[1.02] transition-transform">
                  <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded border-2 border-slate-200" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAhRDVGiLS233ACQBR2iTj7ro-lmnGSivNt4Gu-SXMCw24jov-ovrPSJQe9VTBtrP-KIkmafMTtfTR2t34Hym50VDTIUKpwchhkws2vjHOYcuS-2JJfVMqYGJ31Zs-2OAMNvc5osUZIJ8RGVX_1ZY9A-aYWhjd3pbuQc296t9nkJ6YGbZ3mR2oCFeiXyGLmCj76KL6sl0vpAJtl3mYjduhbDDsY6eawGKZweJ4NUK1SsmGiN9hUiWjG-xnWBKiijjaQ7k4SRHAtpcSw")' }}></div>
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-black text-xl font-black uppercase">Pecel Lele</h3>
                      <span className="bg-primary text-white text-sm font-bold px-2 py-1 rounded border border-black rotate-2">Rp 15k</span>
                    </div>
                    <p className="text-slate-600 text-sm font-medium leading-normal">
                      Lele segar digoreng garing sampai krispi, disajikan dengan lalapan segar.
                    </p>
                  </div>
                  <button className="mt-auto w-full py-2 bg-banner-orange text-white font-bold rounded border-2 border-black shadow-sm hover:bg-orange-600">Tambah</button>
                </div>

                <div className="flex flex-col gap-4 p-4 rounded-xl border-4 border-black bg-white shadow-hard hover:scale-[1.02] transition-transform">
                  <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded border-2 border-slate-200" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB39oIVYc52_GVNBFVoHvXmqAOR8DylyRwtxilM7qU4jpiRsAWjLGi7ti2aBjMUXdLrctOXAYA6_n0RexwIBfvBpJ21C0NivGpDgVDvxoeR_PKZ1FbNC47GRvmeiuN9BZXd5_WPMLsdd7FsChzLY--laeTvN1E5PjzUqub1Tt9xECMBR_VAwLN9bWI3ZWPQ0dd8tdeIhNidpu67bfPSSevw5KNuRsMohWRfCAZ_Nc1QRKX6CTMyllqge24F1ASO-kUysJf2daYW1baO")' }}></div>
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-black text-xl font-black uppercase">Ayam Penyet</h3>
                      <span className="bg-primary text-white text-sm font-bold px-2 py-1 rounded border border-black rotate-2">Rp 20k</span>
                    </div>
                    <p className="text-slate-600 text-sm font-medium leading-normal">
                      Ayam goreng bumbu kuning yang dipenyet langsung di cobek.
                    </p>
                  </div>
                  <button className="mt-auto w-full py-2 bg-banner-orange text-white font-bold rounded border-2 border-black shadow-sm hover:bg-orange-600">Tambah</button>
                </div>

                <div className="flex flex-col gap-4 p-4 rounded-xl border-4 border-black bg-white shadow-hard hover:scale-[1.02] transition-transform">
                  <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded border-2 border-slate-200" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBN1BmXymFK75vHzySoGX8x6fdM3qt53kcrAD_H7WndDXby8LAVl4j9C997nfWM2oRt-3hvinO-N-Mt02pwP4D1ZdSFJXPHZZ4DF3Y0Cz96xwioqAVeCONC5GDIlr-fdHO4lsldcsDFaao9qS55OxKlikwSQRZZkEwIOOZFeS9cO4znQ7RRbSnmZOvyMs7Iniy0UaO57wa9nDN7nevR1gp6QDqzcSeUOO_CbEM5c6EiXz8grcuizE2zv2ba8EoKqL93-KDU_fd8VC_c")' }}></div>
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-black text-xl font-black uppercase">Bebek Goreng</h3>
                      <span className="bg-primary text-white text-sm font-bold px-2 py-1 rounded border border-black rotate-2">Rp 30k</span>
                    </div>
                    <p className="text-slate-600 text-sm font-medium leading-normal">
                      Bebek goreng empuk dengan bumbu rempah yang meresap sampai ke tulang.
                    </p>
                  </div>
                  <button className="mt-auto w-full py-2 bg-banner-orange text-white font-bold rounded border-2 border-black shadow-sm hover:bg-orange-600">Tambah</button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Packages Section */}
      <div className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-16 bg-white/50">
        <div className="layout-content-container flex flex-col max-w-[1080px] flex-1">
          <div className="flex flex-col gap-2 items-center text-center mb-10">
            <h2 className="text-banner-green text-3xl md:text-4xl font-black uppercase tracking-tight">
              Paket Hemat
            </h2>
            <p className="text-banner-green text-base font-bold">
              Makan kenyang gak bikin kantong bolong!
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

             {/* Paket 1 */}
            <div className="flex flex-1 flex-col gap-4 rounded-xl border-2 border-dashed border-banner-green bg-white p-6 relative overflow-hidden">
               <div className="absolute top-0 right-0 bg-banner-green text-white text-[10px] font-bold px-2 py-1 rounded-bl">HEMAT</div>
               <div className="flex flex-col gap-1 border-b-2 border-slate-100 pb-4">
                 <h1 className="text-banner-green text-xl font-black uppercase">Paket Anak Kos</h1>
                 <p className="flex items-baseline gap-1 text-primary">
                   <span className="text-4xl font-black leading-tight tracking-[-0.033em]">18rb</span>
                 </p>
               </div>
               <div className="flex flex-col gap-3">
                 {['Nasi Putih Pulen', 'Lele Goreng (1 Ekor)', 'Es Teh Manis Jumbo'].map(item => (
                   <div key={item} className="text-sm font-medium flex gap-3 text-slate-800 items-center">
                     <span className="material-symbols-outlined text-green-600 text-lg">check_circle</span>
                     {item}
                   </div>
                 ))}
               </div>
               <button className="mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-banner-green text-white text-sm font-bold hover:bg-green-800 transition-colors">
                 Pesan Paket
               </button>
            </div>

            {/* Paket 2 (Featured) */}
            <div className="flex flex-1 flex-col gap-4 rounded-xl border-4 border-primary bg-yellow-50 p-6 transform md:-translate-y-4 shadow-xl z-10">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-red-500"></div>
              <div className="flex flex-col gap-1 border-b-2 border-red-100 pb-4">
                 <div className="flex items-center gap-2">
                   <h1 className="text-primary text-xl font-black uppercase">Paket Nampol</h1>
                   <span className="bg-primary text-white text-[10px] px-1 rounded font-bold">BEST SELLER</span>
                 </div>
                 <p className="flex items-baseline gap-1 text-primary">
                    <span className="text-5xl font-black leading-tight tracking-[-0.033em]">25rb</span>
                 </p>
              </div>
              <div className="flex flex-col gap-3">
                 {['Nasi Uduk Gurih', 'Ayam Bakar / Goreng', 'Tahu & Tempe', 'Es Jeruk Peras'].map(item => (
                   <div key={item} className="text-sm font-bold flex gap-3 text-slate-900 items-center">
                     <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                     {item}
                   </div>
                 ))}
              </div>
              <button className="mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg h-12 px-4 bg-primary text-white text-base font-black shadow-lg hover:bg-red-700 transition-colors">
                  Pesan Paket
              </button>
            </div>

            {/* Paket 3 */}
            <div className="flex flex-1 flex-col gap-4 rounded-xl border-2 border-dashed border-banner-green bg-white p-6 relative">
               <div className="absolute top-0 right-0 bg-banner-green text-white text-[10px] font-bold px-2 py-1 rounded-bl">PREMIUM</div>
               <div className="flex flex-col gap-1 border-b-2 border-slate-100 pb-4">
                  <h1 className="text-banner-green text-xl font-black uppercase">Paket Sultan</h1>
                  <p className="flex items-baseline gap-1 text-primary">
                     <span className="text-4xl font-black leading-tight tracking-[-0.033em]">38rb</span>
                  </p>
               </div>
               <div className="flex flex-col gap-3">
                 {['Nasi Uduk Special', 'Bebek Goreng Madura', 'Ati Ampela', 'Jus Alpukat'].map(item => (
                   <div key={item} className="text-sm font-medium flex gap-3 text-slate-800 items-center">
                     <span className="material-symbols-outlined text-green-600 text-lg">check_circle</span>
                     {item}
                   </div>
                 ))}
               </div>
               <button className="mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-banner-green text-white text-sm font-bold hover:bg-green-800 transition-colors">
                 Pesan Paket
               </button>
            </div>

          </div>
        </div>
      </div>

       {/* Testimonials Marquee Section */}
      <div className="bg-banner-green py-8 border-y-4 border-white overflow-hidden" id="testimoni">
         <div className="max-w-[1280px] mx-auto px-4 mb-4 text-center">
            <h2 className="text-white text-2xl font-black uppercase inline-block border-b-2 border-yellow-300 pb-1">Kata Mereka</h2>
         </div>
         <div className="flex gap-6 animate-marquee whitespace-nowrap px-4 w-max">
            {[1, 2, 3, 4, 5].map((i) => (
               <div key={i} className="bg-white p-4 rounded-lg border-2 border-black shadow-hard-sm w-80 whitespace-normal flex flex-col gap-2">
                  <div className="flex gap-1 text-banner-orange">
                     <span className="material-symbols-outlined text-sm">star</span>
                     <span className="material-symbols-outlined text-sm">star</span>
                     <span className="material-symbols-outlined text-sm">star</span>
                     <span className="material-symbols-outlined text-sm">star</span>
                     <span className="material-symbols-outlined text-sm">star</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800">"Sambalnya juara banget! Pedes tapi nagih. Lele gorengnya juga garing sampai ke tulang. Wajib coba!"</p>
                  <span className="text-xs font-black text-banner-green uppercase">- Pelanggan Setia {i}</span>
               </div>
            ))}
             {/* Duplicate for seamless loop */}
             {[1, 2, 3, 4, 5].map((i) => (
               <div key={`dup-${i}`} className="bg-white p-4 rounded-lg border-2 border-black shadow-hard-sm w-80 whitespace-normal flex flex-col gap-2">
                  <div className="flex gap-1 text-banner-orange">
                     <span className="material-symbols-outlined text-sm">star</span>
                     <span className="material-symbols-outlined text-sm">star</span>
                     <span className="material-symbols-outlined text-sm">star</span>
                     <span className="material-symbols-outlined text-sm">star</span>
                     <span className="material-symbols-outlined text-sm">star</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800">"Sambalnya juara banget! Pedes tapi nagih. Lele gorengnya juga garing sampai ke tulang. Wajib coba!"</p>
                  <span className="text-xs font-black text-banner-green uppercase">- Pelanggan Setia {i}</span>
               </div>
            ))}
         </div>
      </div>
       <style>{`
         @keyframes marquee-testi {
           0% { transform: translateX(0); }
           100% { transform: translateX(-50%); }
         }
         .animate-marquee {
           animation: marquee-testi 40s linear infinite;
         }
       `}</style>

    </div>
  );
};
