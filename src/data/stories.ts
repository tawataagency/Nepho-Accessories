import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'bag'
  | 'package'
  | 'circle'
  | 'card'
  | 'heart'
  | 'gem'
  | 'star';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-pearl-charm',
    title: 'چارم مرواریدی',
    icon: 'sparkles',
    badge: 'ترند',
    slides: [
      {
        id: 'st-1-1',
        headline: 'چارم بگ مرواریدی و پاپیون ساتن',
        caption: 'استایل پینترستی با قفل قلبی طلایی؛ نصب سریع روی دسته هر نوع کیف.',
        accentLabel: 'چارم بگ نفو',
        targetProductId: 'nepho-charm-pearl-bow',
        gradientClass: 'from-[#171618] via-[#342126] to-[#5e3239]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ ربان صورتی، شیری و مشکی',
        caption: 'انتخاب آسان رنگ ربان و نوع قفل متناسب با کیف شما در صفحه محصول.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'nepho-charm-pearl-bow',
        gradientClass: 'from-[#1c191b] via-[#3f252a] to-[#171618]',
      },
    ],
  },
  {
    id: 'story-wholesale',
    title: 'فروش عمده',
    icon: 'package',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'پک‌های عمده ۱۲ و ۲۴ عددی چارم بگ',
        caption: 'گلچین مدل‌های پرفروش و ترند با بسته‌بندی تکی؛ مناسب فروشگاه‌ها و آنلاین‌شاپ‌ها.',
        accentLabel: 'همکاری و عمده',
        targetProductId: 'nepho-wholesale-pack-12',
        gradientClass: 'from-[#171618] via-[#2c2124] to-[#4e2a31]',
      },
    ],
  },
  {
    id: 'story-mini-bag',
    title: 'کیف مینی',
    icon: 'bag',
    slides: [
      {
        id: 'st-3-1',
        headline: 'کیف مینی Clair در رنگ‌های خنثی',
        caption: 'فرم ساختاریافته با بافت سنگ‌ریزه و یراق طلایی؛ آماده ست شدن با انواع چارم بگ.',
        accentLabel: 'کیف زنانه و دخترانه',
        targetProductId: 'nepho-bag-mini-clair',
        gradientClass: 'from-[#1c1918] via-[#362c27] to-[#171618]',
      },
    ],
  },
  {
    id: 'story-omega',
    title: 'دستبند اُمگا',
    icon: 'circle',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'دستبند اُمگا Halo طلایی و نقره‌ای',
        caption: 'طراحی نیمه‌باز و سطح آینه‌ای صیقلی؛ جلوه‌ای مدرن برای استایل‌های مینیمال.',
        accentLabel: 'اکسسوری مچ',
        targetProductId: 'nepho-omega-gold',
        gradientClass: 'from-[#1a1816] via-[#342b20] to-[#171618]',
      },
    ],
  },
  {
    id: 'story-cardholder',
    title: 'جاکارتی چرمی',
    icon: 'card',
    slides: [
      {
        id: 'st-5-1',
        headline: 'جاکارتی باریک Aura مناسب کیف مینی',
        caption: '۶ جای کارت مجزا و جیب میانی اسکناس در ابعادی جمع‌وجور و شکیل.',
        accentLabel: 'نظم داخل کیف',
        targetProductId: 'nepho-cardholder-rose',
        gradientClass: 'from-[#1c1718] via-[#3f282c] to-[#171618]',
      },
    ],
  },
  {
    id: 'story-teddy-charm',
    title: 'چارم عروسکی',
    icon: 'heart',
    badge: 'جدید',
    slides: [
      {
        id: 'st-6-1',
        headline: 'چارم بگ خرس پولیشی با بند پاراکورد',
        caption: 'ترکیب لطافت عروسک مینی و بافت رنگی پاراکورد برای کیف‌های دانشجویی و کژوال.',
        accentLabel: 'فانتزی و خاص',
        targetProductId: 'nepho-charm-paracord-bear',
        gradientClass: 'from-[#181716] via-[#322b26] to-[#171618]',
      },
    ],
  },
  {
    id: 'story-cherry',
    title: 'چارم گیلاس',
    icon: 'gem',
    slides: [
      {
        id: 'st-7-1',
        headline: 'آویز گیلاس براق با برگ میناکاری',
        caption: 'جزئیاتی رنگی و پرانرژی برای جان بخشیدن به کیف‌های تک‌رنگ مشکی و کرم.',
        accentLabel: 'پرفروش دخترانه',
        targetProductId: 'nepho-charm-cherry',
        gradientClass: 'from-[#1a1516] via-[#411d25] to-[#171618]',
      },
    ],
  },
  {
    id: 'story-quilted',
    title: 'کیف کوییلت',
    icon: 'star',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کیف کراس‌بادی Noir زنجیر طلایی',
        caption: 'دوخت لوزی ظریف با بند زنجیری کلاسیک برای استایل‌های روزمره و عصر.',
        accentLabel: 'استایل کلاسیک',
        targetProductId: 'nepho-bag-quilted-noir',
        gradientClass: 'from-[#141416] via-[#272428] to-[#171618]',
      },
    ],
  },
];
