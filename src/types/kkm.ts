export type FilterCategory = 'semua' | 'proker' | 'potensi' | 'anggota';

export interface SiteConfig {
  brandShort: string;
  teamName: string;
  villageName: string;
  districtLabel: string;
  regencyLabel: string;
  period: string;
  programCountLabel: string;
  locationLabel: string;
  heroDescription: string;
  heroBadge: string;
  heroImage?: string | null;
  heroImageAlt: string;
  heroImageLabel?: string;
  heroImageHint?: string;
  backgroundImage?: string | null;
  ctaPrimaryLabel: string;
  footerText: string;
  contactEmail?: string;
  bottomLocationPill: string;
  dplName?: string;
  totalMembers: number;
}

export interface ProgramKerja {
  id: string;
  title: string;
  division: string;
  impact: string;
  subtitle: string;
  image?: string | null;
  imageLabel?: string;
  imageHint?: string;
  status: 'Selesai' | 'Berjalan' | 'Terjadwal';
  schedule: string;
  location: string;
  pic: string;
  description: string;
  highlights: string[];
}

export interface PotensiGalleryItem {
  image?: string | null;
  caption: string;
  imageLabel?: string;
  imageHint?: string;
}

export interface PotensiUmkm {
  id: string;
  kind: 'wisata' | 'umkm' | 'kerajinan';
  badgeLabel: string;
  title: string;
  displayTitle: string;
  subtitle: string;
  priceOrHours: string;
  location: string;
  image?: string | null;
  imageLabel?: string;
  imageHint?: string;
  description: string;
  /** Kosongkan string jika belum ada video YouTube agar otomatis fallback ke galeri foto */
  youtubeUrl?: string;
  whatsappMessage: string;
  gallery: PotensiGalleryItem[];
  contactLabel: string;
}

export interface AnggotaTim {
  id: string;
  name: string;
  npm?: string;
  role: string;
  major: string;
  faculty?: string;
  division: string;
  isCore: boolean;
  /** Jika kosong/null, MediaSlot menampilkan inisial atau ikon UserRound bergaya dark-emerald */
  image?: string | null;
  imageHint?: string;
  initials: string;
  bio: string;
  programs: string[];
  instagram?: string;
}

export interface MapLandmark {
  id: string;
  name: string;
  lat: number;
  lng: number;
  description: string;
}

export interface PoskoInfo {
  label: string;
  address: string;
  description: string;
  hours: string;
  coordinatorName: string;
  coordinatorPhoneDisplay?: string;
  whatsappNumber?: string; // Format internasional tanpa tanda +, misal 6281234567890
  coordinatesText: string;
  lat: number;
  lng: number;
  zoom: number;
  mapBadge: string;
  mapMarkerLabel: string;
  mapFooterLeft: string;
  mapFooterRight: string;
  googleMapsUrl: string;
  landmarks: MapLandmark[];
}

export interface NavItem {
  id: string;
  label: string;
}

export interface KkmDataset {
  site: SiteConfig;
  navItems: NavItem[];
  divisionOrder: string[];
  programKerja: ProgramKerja[];
  potensiUmkm: PotensiUmkm[];
  anggota: AnggotaTim[];
  posko: PoskoInfo;
}
