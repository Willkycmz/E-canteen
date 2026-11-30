export type MenuCategory = "food" | "beverage" | "snack";

export type OrderType = "dine_in" | "takeaway";

export type PaymentMethod = "qris" | "cash";

export type OrderStatus =
  | "pending"
  | "processing"
  | "ready"
  | "completed"
  | "cancelled";

export interface Tenant {
  id: string;
  boothNumber: string;
  name: string;
  specialty: string;
  isOpen: boolean;
}

export interface MenuItem {
  id: string;
  tenantId: string;
  boothNumber: string;
  tenantName: string;
  name: string;
  description: string;
  category: MenuCategory;
  price: number;
  image: string;
  isAvailable: boolean;
  prepMinutes: number;
}

export interface CampusPhotoItem {
  id: string;
  title: string;
  caption: string;
  location: string;
  image: string;
  alt: string;
}

export interface CampusZone {
  id: string;
  label: string;
  title: string;
  walkNote: string;
  landmarks: string[];
}

export const CAMPUS_INFO = {
  brandMain: "E-Canteen",
  brandSub: "UNPAM Viktor",
  hoursLabel: "Buka Setiap Hari",
  hoursRange: "06.00 - 20.00 WIB",
  address:
    "Jl. Raya Puspitek No. 46, Buaran, Kec. Pamulang, Kota Tangerang Selatan, Banten 15310",
  campusName: "Universitas Pamulang Kampus 2 (Viktor)",
};

export const TENANTS: Tenant[] = [
  {
    id: "tenant-larissa",
    boothNumber: "A-01",
    name: "Kantin La Rissa",
    specialty: "Nasi uduk, soto ayam, dan masakan rumahan",
    isOpen: true,
  },
  {
    id: "tenant-11",
    boothNumber: "A-03",
    name: "Kantin 11 Viktor",
    specialty: "Ayam geprek, mie ayam, dan nasi goreng",
    isOpen: true,
  },
  {
    id: "tenant-bakso",
    boothNumber: "B-02",
    name: "Warung Bakso & Mendoan",
    specialty: "Bakso urat kuah hangat dan gorengan renyah",
    isOpen: true,
  },
  {
    id: "tenant-kopi",
    boothNumber: "B-05",
    name: "Kedai Kopi & Teh Viktor",
    specialty: "Kopi susu gula aren dan minuman dingin kampus",
    isOpen: true,
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "menu-nasi-uduk",
    tenantId: "tenant-larissa",
    boothNumber: "A-01",
    tenantName: "Kantin La Rissa",
    name: "Nasi Uduk Ayam Serundeng",
    description:
      "Nasi gurih daun salam dengan taburan bawang goreng, ayam serundeng, bihun, dan sambal kacang.",
    category: "food",
    price: 15000,
    image: "/images/menu-nasi-uduk.jpg",
    isAvailable: true,
    prepMinutes: 6,
  },
  {
    id: "menu-ayam-geprek",
    tenantId: "tenant-11",
    boothNumber: "A-03",
    tenantName: "Kantin 11 Viktor",
    name: "Ayam Geprek Sambal Bawang",
    description:
      "Ayam goreng krispi digeprek dengan sambal bawang segar dan lalapan selada.",
    category: "food",
    price: 16000,
    image: "/images/menu-ayam-geprek.jpg",
    isAvailable: true,
    prepMinutes: 8,
  },
  {
    id: "menu-mie-ayam",
    tenantId: "tenant-11",
    boothNumber: "A-03",
    tenantName: "Kantin 11 Viktor",
    name: "Mie Ayam Pangsit Goreng",
    description:
      "Mie kenyal racikan kecap manis gurih dengan potongan ayam bumbu, sawi hijau, dan pangsit renyah.",
    category: "food",
    price: 13000,
    image: "/images/menu-mie-ayam.jpg",
    isAvailable: true,
    prepMinutes: 7,
  },
  {
    id: "menu-soto-ayam",
    tenantId: "tenant-larissa",
    boothNumber: "A-01",
    tenantName: "Kantin La Rissa",
    name: "Soto Ayam Lamongan Koya",
    description:
      "Kuah kaldu kunyit hangat dengan suwiran ayam, telur rebus, soun, dan taburan koya gurih.",
    category: "food",
    price: 14000,
    image: "/images/menu-soto-ayam.jpg",
    isAvailable: true,
    prepMinutes: 5,
  },
  {
    id: "menu-bakso",
    tenantId: "tenant-bakso",
    boothNumber: "B-02",
    tenantName: "Warung Bakso & Mendoan",
    name: "Bakso Kuah Komplit",
    description:
      "Lima butir bakso daging sapi dengan bihun, mie kuning, bawang goreng, dan kerupuk pangsit.",
    category: "food",
    price: 14000,
    image: "/images/menu-bakso.jpg",
    isAvailable: true,
    prepMinutes: 5,
  },
  {
    id: "menu-nasi-goreng",
    tenantId: "tenant-11",
    boothNumber: "A-03",
    tenantName: "Kantin 11 Viktor",
    name: "Nasi Goreng Telur Mata Sapi",
    description:
      "Nasi goreng bumbu terasi ringan lengkap dengan telur mata sapi, irisan timun, dan kerupuk.",
    category: "food",
    price: 15000,
    image: "/images/menu-nasi-goreng.jpg",
    isAvailable: false,
    prepMinutes: 9,
  },
  {
    id: "menu-tempe-mendoan",
    tenantId: "tenant-bakso",
    boothNumber: "B-02",
    tenantName: "Warung Bakso & Mendoan",
    name: "Tempe Mendoan Sambal Kecap",
    description:
      "Tiga lembar tempe mendoan hangat daun bawang dengan cocolan sambal kecap rawit jeruk limau.",
    category: "snack",
    price: 8000,
    image: "/images/menu-tempe-mendoan.jpg",
    isAvailable: true,
    prepMinutes: 4,
  },
  {
    id: "menu-kopi-susu",
    tenantId: "tenant-kopi",
    boothNumber: "B-05",
    tenantName: "Kedai Kopi & Teh Viktor",
    name: "Es Kopi Susu Gula Aren",
    description:
      "Perpaduan espresso sangrai medium, susu segar dingin, dan sirup gula aren murni.",
    category: "beverage",
    price: 12000,
    image: "/images/menu-kopi-susu.jpg",
    isAvailable: true,
    prepMinutes: 3,
  },
];

export const CAMPUS_GALLERY: CampusPhotoItem[] = [
  {
    id: "gedung-viktor",
    title: "Gedung Utama Kampus 2 UNPAM Viktor",
    caption:
      "Ikon gedung perkuliahan bertingkat di Jl. Raya Puspitek dengan fasad kaca biru, eskalator, dan pelataran hijau.",
    location: "Area Plaza Depan & Gedung A-C",
    image: "/images/unpam-viktor-gedung.jpg",
    alt: "Tampak udara Gedung Universitas Pamulang Kampus 2 Viktor dengan logo UNPAM dan fasad kaca biru",
  },
  {
    id: "taman-viktor",
    title: "Taman & Pelataran Kampus Viktor",
    caption:
      "Akses pejalan kaki yang rindang menghubungkan lobi utama gedung perkuliahan menuju area komersial dan kantin.",
    location: "Taman Tengah Kampus Viktor",
    image: "/images/unpam-viktor-taman.jpg",
    alt: "Pelataran taman berpaving dan pepohonan di depan fasad kaca Gedung UNPAM Viktor",
  },
  {
    id: "kantin-stan",
    title: "Deretan Kios & Stan Kantin Viktor",
    caption:
      "Pilihan stan makanan dan minuman mulai dari warung nasi, mie ayam, bakso, hingga kopi harian untuk jam istirahat.",
    location: "Lantai Dasar Area Kantin Viktor",
    image: "/images/unpam-kantin-stan.jpg",
    alt: "Deretan kios makanan dan minuman di area Kantin Kampus UNPAM Viktor",
  },
];

export const CAMPUS_ZONES: CampusZone[] = [
  {
    id: "zone-kantin",
    label: "Area Kantin",
    title: "Gedung Kantin & Lantai Dasar",
    walkNote: "Titik ambil pesanan digital (Stan A-01 s.d. B-05)",
    landmarks: [
      "Deretan kios makanan & minuman harian",
      "Meja makan bersama di selasar teduh",
      "Penjemputan langsung tanpa antre di depan kasir",
    ],
  },
  {
    id: "zone-gedung-a",
    label: "Gedung A",
    title: "Lobi & Ruang Kuliah Gedung A",
    walkNote: "Sekitar 2 menit berjalan kaki ke area kantin",
    landmarks: [
      "Akses lift dan eskalator antar lantai",
      "Terhubung langsung lewat koridor lantai dasar",
      "Cocok untuk pre-order 10 menit sebelum kelas usai",
    ],
  },
  {
    id: "zone-gedung-b",
    label: "Gedung B & C",
    title: "Area Laboratorium & Perpustakaan",
    walkNote: "Sekitar 3 menit via taman tengah Kampus Viktor",
    landmarks: [
      "Dekat Taman Mairakaca dan pelataran utama",
      "Perpustakaan utama dan auditorium seminar",
      "Notifikasi status pesanan membantu atur waktu turun",
    ],
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
