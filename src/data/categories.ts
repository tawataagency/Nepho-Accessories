export type CategoryId =
  | 'all'
  | 'bag-charms'
  | 'bags'
  | 'cardholders'
  | 'omega-bracelets'
  | 'wholesale';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام اکسسوری‌های منتخب تکی و عمده در فروشگاه نفو اکسسوری',
  },
  {
    id: 'bag-charms',
    title: 'چارم بگ (آویز کیف)',
    shortTitle: 'چارم بگ',
    description: 'آویزهای تزئینی کیف با طرح‌های مرواریدی، پاپیونی، پاراکورد و عروسکی',
  },
  {
    id: 'bags',
    title: 'کیف زنانه و دخترانه',
    shortTitle: 'کیف',
    description: 'کیف‌های مینی، دوشی و کراس‌بادی با فرم‌های ترند و مینیمال',
  },
  {
    id: 'cardholders',
    title: 'جاکارتی و کیف پول مینی',
    shortTitle: 'جاکارتی',
    description: 'جاکارتی‌های باریک و شکیل مناسب کیف‌های کوچک و استفاده روزمره',
  },
  {
    id: 'omega-bracelets',
    title: 'دستبند اُمگا',
    shortTitle: 'دستبند اُمگا',
    description: 'دستبندهای اُمگا در آبکاری طلایی، نقره‌ای و رزگلد با طراحی مجسمه‌ای',
  },
  {
    id: 'wholesale',
    title: 'فروش عمده چارم بگ',
    shortTitle: 'پک عمده',
    description: 'پک‌های متنوع و اقتصادی چارم بگ ویژه فروشگاه‌ها، بوتیک‌ها و آنلاین‌شاپ‌ها',
  },
];
