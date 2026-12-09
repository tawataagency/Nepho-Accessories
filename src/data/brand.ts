export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const NEPHO_LOGO_URL = `${import.meta.env.BASE_URL}assets/aistudio/491460431_664435029505223_241267155618674711_n_07d8d990.jpg`;

export const BRAND: BrandConfig = {
  id: 'nepho',
  persianName: 'نفو اکسسوری',
  latinName: 'Nepho Accessories',
  domainTitle: 'اکسسوری زنانه، چارم بگ و فروش عمده',
  slogan: 'جزئیاتی که استایل تو را خاص می‌کند',
  description:
    'فروشگاه اینترنتی نفو اکسسوری، مرجع اکسسوری‌های خاص، فانتزی و پینترستی زنانه و دخترانه شامل چارم بگ (آویز تزئینی کیف)، کیف‌های مینی و دوشی، جاکارتی و دستبند اُمگا؛ با امکان خرید تکی و سفارش پک‌های عمده چارم بگ ویژه فروشگاه‌ها و آنلاین‌شاپ‌ها.',
  previewNotice: 'پیش‌نمایش طراحی فروشگاه نفو اکسسوری؛ محصولات، قیمت‌ها و موجودی‌ها نمونه هستند.',
  logoUrl: NEPHO_LOGO_URL,
  palette: {
    primary: '#9d515b',
    primaryHover: '#823f48',
    primarySoft: 'rgba(157, 81, 91, 0.1)',
    secondary: '#5e6e5c',
    background: '#faf8f6',
    surface: '#ffffff',
    surfaceAlt: '#f3efec',
    text: '#171618',
    muted: '#6b6566',
    border: '#e7e2df',
    dark: '#171618',
    darkElevated: '#232124',
  },
  searchKeywords: [
    'چارم بگ مرواریدی',
    'پک عمده چارم بگ',
    'کیف مینی دوشی',
    'جاکارتی چرمی',
    'دستبند اُمگا',
    'آویز کیف فانتزی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
