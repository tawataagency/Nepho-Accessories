import type { CategoryId } from './categories';

import heroNephoImg from '../assets/images/hero_nepho_accessories_1796805895448.jpg';
import pearlBowImg from '../assets/images/product_charm_pearl_bow_1796805896824.jpg';
import paracordPlushImg from '../assets/images/product_charm_paracord_plush_1796805897063.jpg';
import miniShoulderBagImg from '../assets/images/product_mini_shoulder_bag_1796805897878.jpg';
import slimCardholderImg from '../assets/images/product_slim_cardholder_1796805897299.jpg';
import omegaGoldImg from '../assets/images/product_omega_bracelet_1796805896407.jpg';
import wholesalePackSvg from '../assets/images/product_wholesale_charms_pack.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-nepho-collection',
    eyebrow: 'کالکشن جدید نفو اکسسوری',
    title: 'اکسسوری‌های خاص و پینترستی',
    subtitle: 'چارم بگ‌های مرواریدی و فانتزی، کیف‌های مینی، جاکارتی و دستبند اُمگا — جزئیاتی که استایل تو را خاص می‌کند',
    ctaLabel: 'مشاهده کالکشن',
    targetProductId: 'nepho-charm-pearl-bow',
    image: heroNephoImg,
    gradientBg: 'from-[#171618] via-[#2b1d20] to-[#3f252a]',
  },
  {
    id: 'slide-bag-charms',
    eyebrow: 'ترند محبوب امسال',
    title: 'چارم بگ‌های خاص برای هر کیف',
    subtitle: 'از مدل‌های مرواریدی و پاپیونی تا عروسکی و پاراکورد؛ کیف روزمره‌ات را در چند ثانیه متفاوت کن',
    ctaLabel: 'مشاهده چارم بگ‌ها',
    targetCategory: 'bag-charms',
    image: paracordPlushImg,
    gradientBg: 'from-[#1c191b] via-[#2b2326] to-[#472a30]',
  },
  {
    id: 'slide-wholesale',
    eyebrow: 'فروش ویژه همکاران و آنلاین‌شاپ‌ها',
    title: 'پک‌های عمده چارم بگ نفو',
    subtitle: 'پک‌های ۱۲ و ۲۴ عددی گلچین‌شده از پرفروش‌ترین مدل‌های پینترستی با بسته‌بندی آماده عرضه',
    ctaLabel: 'بررسی پک‌های عمده',
    targetCategory: 'wholesale',
    image: wholesalePackSvg,
    gradientBg: 'from-[#171618] via-[#292427] to-[#4a282e]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-charms',
    tag: 'آویز تزئینی کیف',
    title: 'چارم بگ‌های ترند',
    subtitle: 'مرواریدی، پاپیونی و فانتزی',
    categoryId: 'bag-charms',
    image: pearlBowImg,
    surfaceGradient: 'from-[#231f22] via-[#362529] to-[#5e3239]',
  },
  {
    id: 'quad-bags',
    tag: 'استایل روزانه و مهمانی',
    title: 'کیف‌های مینی و دوشی',
    subtitle: 'طراحی ظریف و رنگ‌های خنثی',
    categoryId: 'bags',
    image: miniShoulderBagImg,
    surfaceGradient: 'from-[#221f1d] via-[#342d29] to-[#54463d]',
  },
  {
    id: 'quad-cardholders',
    tag: 'مینیمال و کاربردی',
    title: 'جاکارتی‌های باریک',
    subtitle: 'ایده‌آل برای کیف‌های کوچک',
    categoryId: 'cardholders',
    image: slimCardholderImg,
    surfaceGradient: 'from-[#251f21] via-[#3c2b30] to-[#694049]',
  },
  {
    id: 'quad-omega',
    tag: 'اکسسوری فلزی',
    title: 'دستبندهای اُمگا',
    subtitle: 'طلایی و نقره‌ای صیقلی',
    categoryId: 'omega-bracelets',
    image: omegaGoldImg,
    surfaceGradient: 'from-[#1f1d1b] via-[#332e27] to-[#594b36]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-pearl', name: 'Pearl & Bow', subtitle: 'چارم بگ‌های مرواریدی و پاپیونی' },
  { id: 'c-pinterest', name: 'Pinterest Edit', subtitle: 'اکسسوری‌های خاص و ترند' },
  { id: 'c-omega', name: 'Omega Cuff', subtitle: 'دستبند اُمگا طلایی و نقره‌ای' },
  { id: 'c-wholesale', name: 'Wholesale Studio', subtitle: 'پک‌های عمده ویژه آنلاین‌شاپ‌ها' },
  { id: 'c-minibag', name: 'Mini Bag Club', subtitle: 'کیف‌های مینی و کراس‌بادی' },
  { id: 'c-cardholder', name: 'Slim Wallet', subtitle: 'جاکارتی‌های چرمی باریک' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-plush', name: 'Teddy & Cord', subtitle: 'آویزهای عروسکی و پاراکورد' },
  { id: 'c-enamel', name: 'Fruit & Enamel', subtitle: 'چارم‌های میناکاری و گیلاس' },
  { id: 'c-coquette', name: 'Coquette Ribbon', subtitle: 'تم پاپیون و جزئیات دخترانه' },
  { id: 'c-boutique', name: 'Boutique Ready', subtitle: 'بسته‌بندی آماده ویترین فروشگاه' },
  { id: 'c-mono', name: 'Noir & Ivory', subtitle: 'پالت کلاسیک نفو اکسسوری' },
  { id: 'c-gift', name: 'Gift Curated', subtitle: 'گزینه‌های هدیه خاص و شکیل' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-wholesale-charms',
    title: 'فروش عمده چارم بگ ویژه فروشگاه‌ها',
    subtitle: 'پک‌های ۱۲ و ۲۴ عددی متنوع برای ویترین مغازه و آنلاین‌شاپ‌ها',
    categoryId: 'wholesale',
    image: wholesalePackSvg,
  },
  {
    id: 'spot-omega-cardholder',
    title: 'جاکارتی مینی و دستبندهای اُمگا',
    subtitle: 'ست‌های مینیمال برای تکمیل استایل روزمره و هدیه دادن',
    categoryId: 'omega-bracelets',
    image: omegaGoldImg,
  },
];
