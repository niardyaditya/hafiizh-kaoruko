export interface ProjectItem {
  title: string;
  slug: string;
  category: string;
  desc: string;
  canvaUrl: string;
  embedUrl: string;
  lang: string;
  img: string;
  gh: string;
  demo: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
}

export interface DesignItem {
  title: string;
  badges: string[];
  desc: string;
  image: string;
  figmaUrl: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  image: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    title: 'Desain Daftar Menu UMKM',
    slug: 'desain-daftar-menu-umkm',
    category: 'Canva Design',
    desc: 'Merancang desain daftar menu untuk pelaku UMKM dengan tata letak yang rapi, informatif, dan menarik secara visual sehingga memudahkan pelanggan melihat pilihan produk dan harga.',
    canvaUrl: 'https://canva.link/5ms02acbvn1d53t',
    embedUrl: 'https://www.canva.com/design/DAHcRUtf2gQ/DNEyRxmB71JsJ3bO_fpUFg/view?embed',
    lang: 'Canva',
    img: 'https://www.canva.com/design/DAHcRUtf2gQ/DNEyRxmB71JsJ3bO_fpUFg/screen',
    gh: 'https://canva.link/5ms02acbvn1d53t',
    demo: 'https://canva.link/5ms02acbvn1d53t',
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-29',
  },
  {
    title: 'Desain Event Market Day Sekolah',
    slug: 'desain-event-market-day-sekolah',
    category: 'Canva Design',
    desc: 'Membuat desain media promosi untuk kegiatan Event Market Day sekolah dengan perpaduan warna yang mencolok, tipografi modern, serta visual yang rapi untuk menarik perhatian pengunjung.',
    canvaUrl: 'https://canva.link/ao2m5tp50sy9wkc',
    embedUrl: 'https://www.canva.com/design/DAGzYeBDTEk/2v57BhX43Xy1P2WdRQ-_3g/view?embed',
    lang: 'Canva',
    img: 'https://www.canva.com/design/DAGzYeBDTEk/2v57BhX43Xy1P2WdRQ-_3g/screen',
    gh: 'https://canva.link/ao2m5tp50sy9wkc',
    demo: 'https://canva.link/ao2m5tp50sy9wkc',
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-29',
  },
];

export const DESIGNS_DATA: DesignItem[] = [];

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    title: 'Sertifikat PKL PT. TITIPAN KILAT SUPRAPTO',
    issuer: 'Praktek Kerja Lapangan — SMK Al-Hadiid Cileungsi (5 Oktober 2025 - 5 Januari 2026)',
    image: '/assets/aistudio/image_009db94f.png',
  },
];

export const TECH_BADGES = [
  {
    src: 'https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white',
    alt: 'HTML',
  },
  {
    src: 'https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white',
    alt: 'PHP',
  },
  {
    src: 'https://img.shields.io/badge/Kotlin-0095D5?style=for-the-badge&logo=kotlin&logoColor=white',
    alt: 'Kotlin',
  },
  {
    src: 'https://img.shields.io/badge/Arduino-00979D?style=for-the-badge&logo=arduino&logoColor=white',
    alt: 'Arduino',
  },
  {
    src: 'https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white',
    alt: 'Python',
  },
  {
    src: 'https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black',
    alt: 'JavaScript',
  },
  {
    src: 'https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white',
    alt: 'MySQL',
  },
  {
    src: 'https://img.shields.io/badge/ESP32-E7352C?style=for-the-badge&logo=espressif&logoColor=white',
    alt: 'ESP32',
  },
];
