import { Instagram, Camera } from 'lucide-react';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string; // e.g., "15rb"
  category: string;
  popular?: boolean;
  image?: string;
}

export const MenuData: MenuItem[] = [
  // Lauk Goreng
  {
    id: '1',
    name: 'Pecel Lele',
    description: 'Lele segar digoreng garing sampai krispi, disajikan dengan lalapan segar dan sambal terasi yang bikin keringetan.',
    price: '15rb',
    category: 'Lauk Goreng',
    popular: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhRDVGiLS233ACQBR2iTj7ro-lmnGSivNt4Gu-SXMCw24jov-ovrPSJQe9VTBtrP-KIkmafMTtfTR2t34Hym50VDTIUKpwchhkws2vjHOYcuS-2JJfVMqYGJ31Zs-2OAMNvc5osUZIJ8RGVX_1ZY9A-aYWhjd3pbuQc296t9nkJ6YGbZ3mR2oCFeiXyGLmCj76KL6sl0vpAJtl3mYjduhbDDsY6eawGKZweJ4NUK1SsmGiN9hUiWjG-xnWBKiijjaQ7k4SRHAtpcSw"
  },
  {
    id: '2',
    name: 'Ayam Penyet',
    description: 'Ayam goreng bumbu kuning yang dipenyet langsung di cobek dengan sambal bawang super pedas. Gurih nampol!',
    price: '20rb',
    category: 'Lauk Goreng',
    popular: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB39oIVYc52_GVNBFVoHvXmqAOR8DylyRwtxilM7qU4jpiRsAWjLGi7ti2aBjMUXdLrctOXAYA6_n0RexwIBfvBpJ21C0NivGpDgVDvxoeR_PKZ1FbNC47GRvmeiuN9BZXd5_WPMLsdd7FsChzLY--laeTvN1E5PjzUqub1Tt9xECMBR_VAwLN9bWI3ZWPQ0dd8tdeIhNidpu67bfPSSevw5KNuRsMohWRfCAZ_Nc1QRKX6CTMyllqge24F1ASO-kUysJf2daYW1baO"
  },
  {
    id: '3',
    name: 'Bebek Goreng',
    description: 'Bebek goreng empuk dengan bumbu rempah yang meresap sampai ke tulang, anti amis!',
    price: '35rb',
    category: 'Lauk Goreng',
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBN1BmXymFK75vHzySoGX8x6fdM3qt53kcrAD_H7WndDXby8LAVl4j9C997nfWM2oRt-3hvinO-N-Mt02pwP4D1ZdSFJXPHZZ4DF3Y0Cz96xwioqAVeCONC5GDIlr-fdHO4lsldcsDFaao9qS55OxKlikwSQRZZkEwIOOZFeS9cO4znQ7RRbSnmZOvyMs7Iniy0UaO57wa9nDN7nevR1gp6QDqzcSeUOO_CbEM5c6EiXz8grcuizE2zv2ba8EoKqL93-KDU_fd8VC_c"
  },
  {
    id: '4',
    name: 'Telur Dadar Crispy',
    description: 'Telur dadar digoreng kering keriting, renyah di luar lembut di dalam. Cocok buat tanggal tua.',
    price: '8rb',
    category: 'Lauk Goreng',
    image: "https://images.unsplash.com/photo-1598679253544-2c97992403ea?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: '5',
    name: 'Ikan Nila Goreng',
    description: 'Ikan nila segar goreng kering, disajikan dengan sambal kecap atau sambal terasi.',
    price: '25rb',
    category: 'Lauk Goreng',
    image: "https://loremflickr.com/800/600/fried,fish?lock=1"
  },
  {
    id: '6',
    name: 'Tahu / Tempe (2pcs)',
    description: 'Tahu dan tempe goreng bumbu ketumbar, pelengkap wajib makan pecel lele.',
    price: '3rb',
    category: 'Lauk Goreng',
    image: "https://loremflickr.com/800/600/tofu,tempeh?lock=2"
  },
  
  // Sambal & Extra
  {
    id: '7',
    name: 'Sambal Terasi',
    description: 'Sambal khas lamongan dengan terasi pilihan. Pedas manis gurih.',
    price: '3rb',
    category: 'Sambal & Extra',
    image: "https://loremflickr.com/800/600/chili,sauce?lock=3"
  },
  {
    id: '8',
    name: 'Sambal Bawang',
    description: 'Cabai rawit merah dan bawang putih diulek kasar siram minyak panas.',
    price: '3rb',
    category: 'Sambal & Extra',
    image: "https://loremflickr.com/800/600/chili,paste?lock=4"
  },
  {
    id: '9',
    name: 'Kol Goreng',
    description: 'Kol digoreng garing, rasanya manis dan renyah. Best seller!',
    price: '5rb',
    category: 'Sambal & Extra',
    popular: true,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: '10',
    name: 'Nasi Uduk',
    description: 'Nasi gurih dimasak dengan santan dan rempah, taburan bawang goreng.',
    price: '7rb',
    category: 'Sambal & Extra',
    image: "https://loremflickr.com/800/600/rice,asian?lock=5"
  },

  // Minuman
  {
    id: '11',
    name: 'Es Teh Manis',
    description: 'Segar dan manis pas.',
    price: '5rb',
    category: 'Minuman Segar',
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: '12',
    name: 'Es Jeruk',
    description: 'Perasan jeruk asli.',
    price: '7rb',
    category: 'Minuman Segar',
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: '13',
    name: 'Es Soda Gembira',
    description: 'Soda dengan susu kental manis dan sirup.',
    price: '12rb',
    category: 'Minuman Segar',
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: '14',
    name: 'Jus Alpukat',
    description: 'Jus alpukat mentega kental.',
    price: '15rb',
    category: 'Minuman Segar',
    image: "https://images.unsplash.com/photo-1601039641847-7857b994d704?q=80&w=600&auto=format&fit=crop"
  },
];

export const ContactDetails = {
  address: "Jl. Raya Kebon Jeruk No. 25, Jakarta Barat",
  phone: "0812-3456-7890",
  hours: [
    { day: "Senin - Sabtu", time: "17:00 - 23:00" },
    { day: "Minggu", time: "Libur" }
  ],
  socials: [
    { name: "Instagram", icon: Instagram, link: "#" },
    { name: "Photos", icon: Camera, link: "#" }
  ]
};
