import type { CategoryId } from './categories';

import pearlBowImg from '../assets/images/product_charm_pearl_bow_1796805896824.jpg';
import paracordPlushImg from '../assets/images/product_charm_paracord_plush_1796805897063.jpg';
import miniShoulderBagImg from '../assets/images/product_mini_shoulder_bag_1796805897878.jpg';
import slimCardholderImg from '../assets/images/product_slim_cardholder_1796805897299.jpg';
import omegaGoldImg from '../assets/images/product_omega_bracelet_1796805896407.jpg';
import wholesalePackSvg from '../assets/images/product_wholesale_charms_pack.svg';
import cherryCharmSvg from '../assets/images/product_cherry_enamel_charm.svg';
import quiltedBagSvg from '../assets/images/product_quilted_crossbody_bag.svg';
import omegaSilverSvg from '../assets/images/product_silver_omega_cuff.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'nepho-charm-pearl-bow',
    title: 'چارم بگ مرواریدی و پاپیون ساتن نفو مدل Pearl Bow',
    englishModel: 'Nepho Pearl Bow Bag Charm',
    brandName: 'Nepho Accessories',
    categoryId: 'bag-charms',
    categoryLabel: 'چارم بگ (آویز کیف)',
    image: pearlBowImg,
    gallery: [pearlBowImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند پینترستی',
    bestSellerRank: 1,
    shortDescription:
      'آویز تزئینی کیف با مرواریدهای درخشان، ربان ساتن لطیف و قفل قلبی طلایی برای استایل‌های دخترانه و ظریف.',
    fullDescription:
      'چارم بگ Pearl Bow یکی از محبوب‌ترین مدل‌های فانتزی نفو اکسسوری است که به سادگی روی دسته کیف‌های دوشی، مینی‌بگ یا جاکلیدی نصب می‌شود. ترکیب مروارید، زنجیر ظریف و ربان ساتن، جلوه‌ای پینترستی و خاص به کیف روزمره شما می‌دهد. (مشخصات و قیمت‌های این نسخه برای پیش‌نمایش فروشگاه نمونه هستند.)',
    variants: [
      {
        id: 'pearl-bow-blush',
        label: 'ربان صورتی پاستلی · قفل قلبی طلایی',
        colorName: 'صورتی پاستلی',
        colorHex: '#d8a7ad',
        optionGroupLabel: 'نوع قفل اتصال',
        optionValue: 'قفل قلبی طلایی + زنجیر ظریف',
        price: 385000,
        originalPrice: 440000,
        stock: 14,
        image: pearlBowImg,
      },
      {
        id: 'pearl-bow-ivory',
        label: 'ربان شیری وانیلی · قفل قلبی طلایی',
        colorName: 'شیری وانیلی',
        colorHex: '#ede3d7',
        optionGroupLabel: 'نوع قفل اتصال',
        optionValue: 'قفل قلبی طلایی + زنجیر ظریف',
        price: 385000,
        stock: 9,
        image: pearlBowImg,
      },
      {
        id: 'pearl-bow-noir',
        label: 'ربان مشکی کلاسیک · قفل قلبی طلایی',
        colorName: 'مشکی کلاسیک',
        colorHex: '#232124',
        optionGroupLabel: 'نوع قفل اتصال',
        optionValue: 'قفل حلقه‌ای کلاسیک',
        price: 365000,
        stock: 0,
        image: pearlBowImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'چارم بگ (آویز تزئینی کیف و اکسسوری)' },
      { label: 'متریال اصلی', value: 'مروارید مصنوعی با جلای طبیعی + ربان ساتن گره‌خورده' },
      { label: 'جنس قفل و آویز', value: 'آلیاژ با آبکاری طلایی ظریف' },
      { label: 'طول تقریبی', value: '۱۶ سانتی‌متر (ابعاد نمونه)' },
      { label: 'مناسب برای', value: 'انواع کیف مینی، کیف دوشی، کوله‌پشتی و دسته کلید' },
    ],
    faqs: [
      {
        question: 'آیا این چارم بگ به دسته ضخیم کیف‌ها هم متصل می‌شود؟',
        answer:
          'بله، در کنار قفل قلبی یک زنجیر امتداددهنده قرار دارد که اتصال به بند یا حلقه کیف‌های مختلف را آسان می‌کند.',
      },
      {
        question: 'امکان سفارش عمده این مدل برای فروشگاه‌ها وجود دارد؟',
        answer:
          'مدل‌های منتخب چارم بگ در دسته فروش عمده به‌صورت پک‌های ۱۲ و ۲۴ عددی نیز در همین پیش‌نمایش نمایش داده شده‌اند.',
      },
    ],
  },
  {
    id: 'nepho-charm-paracord-bear',
    title: 'چارم بگ فانتزی خرس پولیشی و بند پاراکورد مدل Teddy Cord',
    englishModel: 'Nepho Teddy Paracord Charm',
    brandName: 'Nepho Accessories',
    categoryId: 'bag-charms',
    categoryLabel: 'چارم بگ (آویز کیف)',
    image: paracordPlushImg,
    gallery: [paracordPlushImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرفروش',
    bestSellerRank: 2,
    shortDescription:
      'ترکیب خرس مینی پولیشی نرم و بند بافته‌شده پاراکورد با کارابین فلزی مقاوم برای کیف‌های کژوال و دانشجویی.',
    fullDescription:
      'مدل Teddy Cord با الهام از استایل‌های ترند خیابانی و پینترستی طراحی شده است. بند پاراکورد دوخت‌خورده در کنار آویز عروسکی کوچک، روحیه شاد و متفاوتی به کیف‌های تک‌رنگ می‌بخشد.',
    variants: [
      {
        id: 'teddy-oat-multi',
        label: 'کرم بیسکوییتی · بند پاراکورد چندرنگ',
        colorName: 'کرم بیسکوییتی',
        colorHex: '#d4bfa6',
        optionGroupLabel: 'سبک بند',
        optionValue: 'بند پاراکورد بافت رنگی',
        price: 420000,
        originalPrice: 480000,
        stock: 18,
        image: paracordPlushImg,
      },
      {
        id: 'teddy-rose-cord',
        label: 'صورتی چرک · بند پاراکورد هماهنگ',
        colorName: 'صورتی چرک',
        colorHex: '#b97a82',
        optionGroupLabel: 'سبک بند',
        optionValue: 'بند پاراکورد تک‌رنگ',
        price: 420000,
        stock: 7,
        image: paracordPlushImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'چارم بگ اسپرت و فانتزی' },
      { label: 'بخش عروسکی', value: 'مینی خرس پولیشی لطیف قابل شست‌وشوی سطحی' },
      { label: 'نوع بند', value: 'طناب پاراکورد بافته با حلقه و کارابین فلزی' },
      { label: 'وزن تقریبی', value: '۴۵ گرم (سبک بدون فشار روی بند کیف)' },
    ],
    faqs: [
      {
        question: 'آیا آویز عروسکی از حلقه کارابین جدا می‌شود؟',
        answer: 'بله، خرس پولیشی و بند پاراکورد روی حلقه فلزی سوار شده‌اند و قابل جابه‌جایی هستند.',
      },
    ],
  },
  {
    id: 'nepho-bag-mini-clair',
    title: 'کیف مینی دوشی زنانه نفو مدل Clair قفل‌طلایی',
    englishModel: 'Nepho Clair Mini Bag',
    brandName: 'Nepho Accessories',
    categoryId: 'bags',
    categoryLabel: 'کیف زنانه و دخترانه',
    image: miniShoulderBagImg,
    gallery: [miniShoulderBagImg, pearlBowImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کیف مینی ساختاریافته با بافت سنگ‌ریزه، قفل فلزی طلایی و بند دوشی قابل تنظیم؛ آماده نصب انواع چارم بگ.',
    fullDescription:
      'کیف Clair با فرم هندسی تمیز و رنگ‌های خنثی، پایه ایده‌آلی برای استایل روزمره و مهمانی است. حلقه کناری بند این کیف به‌طور ویژه برای آویختن چارم بگ‌های مرواریدی یا عروسکی فضای مناسب دارد.',
    variants: [
      {
        id: 'clair-cream',
        label: 'کرم وانیلی · یراق طلایی',
        colorName: 'کرم وانیلی',
        colorHex: '#e6dccd',
        optionGroupLabel: 'نحوه حمل',
        optionValue: 'دسته دستی + بند دوشی قابل تنظیم',
        price: 1290000,
        originalPrice: 1490000,
        stock: 6,
        image: miniShoulderBagImg,
      },
      {
        id: 'clair-taupe',
        label: 'نسکافه‌ای روشن · یراق طلایی',
        colorName: 'نسکافه‌ای روشن',
        colorHex: '#b89f8d',
        optionGroupLabel: 'نحوه حمل',
        optionValue: 'دسته دستی + بند دوشی قابل تنظیم',
        price: 1290000,
        stock: 4,
        image: miniShoulderBagImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'چرم مصنوعی با بافت سنگ‌ریزه نرم' },
      { label: 'ابعاد تقریبی', value: '۱۹ × ۱۵ × ۷ سانتی‌متر (مناسب موبایل و جاکارتی)' },
      { label: 'قفل و یراق', value: 'قفل فشاری فلزی رنگ ثابت' },
      { label: 'آستر داخلی', value: 'پارچه نخی لطیف به همراه جیب زیپ‌دار کوچک' },
    ],
    faqs: [
      {
        question: 'آیا گوشی موبایل داخل این کیف جا می‌شود؟',
        answer: 'بله، با ابعاد نمونه ۱۹ سانتی‌متری، فضای کافی برای گوشی، جاکارتی مینی، کلید و رژلب دارد.',
      },
    ],
  },
  {
    id: 'nepho-cardholder-rose',
    title: 'جاکارتی چرمی باریک نفو مدل Aura دکمه‌دار',
    englishModel: 'Nepho Aura Slim Cardholder',
    brandName: 'Nepho Accessories',
    categoryId: 'cardholders',
    categoryLabel: 'جاکارتی و کیف پول مینی',
    image: slimCardholderImg,
    gallery: [slimCardholderImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'جاکارتی مینیمال و فوق‌باریک با بند سگک دکمه‌ای، مناسب کیف‌های مینی و جیب مانتو یا پالتو.',
    fullDescription:
      'اگر از کیف‌های کوچک و ترند استفاده می‌کنید، جاکارتی Aura بهترین جایگزین برای کیف پول‌های حجیم است. دوخت تمیز دور کار و دکمه فلزی ظریف امنیت کارت‌های بانکی و شناسایی شما را حفظ می‌کند.',
    variants: [
      {
        id: 'aura-dusty-rose',
        label: 'رز چرک · ۶ جای کارت',
        colorName: 'رز چرک',
        colorHex: '#c79796',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۶ اسلات کارت + بخش میانی اسکناس',
        price: 340000,
        originalPrice: 395000,
        stock: 22,
        image: slimCardholderImg,
      },
      {
        id: 'aura-espresso',
        label: 'قهوه‌ای موکا · ۶ جای کارت',
        colorName: 'قهوه‌ای موکا',
        colorHex: '#6c534a',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۶ اسلات کارت + بخش میانی اسکناس',
        price: 340000,
        stock: 11,
        image: slimCardholderImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'جاکارتی و کیف پول مینی' },
      { label: 'تعداد محفظه', value: '۶ جای کارت مجزا + ۱ جیب مرکزی تاشو' },
      { label: 'قفل بسته شدن', value: 'زبانه چرمی با دکمه فلزی طلایی' },
      { label: 'ابعاد', value: '۱۰.۵ × ۸ × ۱ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا اسکناس تاشده هم داخل جیب میانی قرار می‌گیرد؟',
        answer: 'بله، محفظه میانی به‌طور اختصاصی برای قرارگیری اسکناس تاشده یا کارت‌های پرکاربرد طراحی شده است.',
      },
    ],
  },
  {
    id: 'nepho-omega-gold',
    title: 'دستبند اُمگا مجسمه‌ای نفو مدل Halo Cuff طلایی',
    englishModel: 'Nepho Halo Omega Bracelet',
    brandName: 'Nepho Accessories',
    categoryId: 'omega-bracelets',
    categoryLabel: 'دستبند اُمگا',
    image: omegaGoldImg,
    gallery: [omegaGoldImg, omegaSilverSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'مدل خاص',
    bestSellerRank: 5,
    shortDescription:
      'دستبند اُمگا براق با قوس یکپارچه و طراحی مینیمال؛ قابل ست کردن با ساعت یا پوشیدن به صورت تکی.',
    fullDescription:
      'دستبند اُمگا مدل Halo با سطح آینه‌ای و لبه‌های صیقلی، جلوه‌ای مدرن و لوکس به مچ دست می‌بخشد. طراحی نیمه‌باز این دستبند استفاده سریع و راحت را بدون نیاز به قفل پیچیده ممکن می‌سازد.',
    variants: [
      {
        id: 'omega-gold-18k',
        label: 'طلایی صیقلی · فری‌سایز',
        colorName: 'طلایی صیقلی',
        colorHex: '#d4af5a',
        optionGroupLabel: 'سایز و آبکاری',
        optionValue: 'فری‌سایز قابل تنظیم (عرض ۸ میلی‌متر)',
        price: 540000,
        originalPrice: 630000,
        stock: 15,
        image: omegaGoldImg,
      },
      {
        id: 'omega-rosegold',
        label: 'رزگلد لطیف · فری‌سایز',
        colorName: 'رزگلد',
        colorHex: '#c98a7c',
        optionGroupLabel: 'سایز و آبکاری',
        optionValue: 'فری‌سایز قابل تنظیم (عرض ۸ میلی‌متر)',
        price: 560000,
        stock: 8,
        image: omegaGoldImg,
      },
    ],
    specs: [
      { label: 'نوع اکسسوری', value: 'دستبند اُمگا نیمه‌باز (Cuff)' },
      { label: 'جنس پایه', value: 'استیل ضدزنگ با سطح آینه‌ای' },
      { label: 'ابعاد مچ', value: 'فری‌سایز (مناسب دور مچ ۱۴ تا ۱۸ سانتی‌متر)' },
      { label: 'نگهداری', value: 'پرهیز از تماس مستقیم با عطر و شوینده‌ها برای حفظ درخشش' },
    ],
    faqs: [
      {
        question: 'آیا دهانه دستبند اُمگا قابل تنظیم است؟',
        answer: 'بله، طراحی نیمه‌باز آن امکان تنظیم جزئی متناسب با ظرافت مچ را فراهم می‌کند.',
      },
    ],
  },
  {
    id: 'nepho-wholesale-pack-12',
    title: 'پک عمده ۱۲ عددی چارم بگ ترند پینترستی (ویژه همکاران)',
    englishModel: 'Nepho Wholesale Charm Box (12 pcs)',
    brandName: 'Nepho Wholesale',
    categoryId: 'wholesale',
    categoryLabel: 'فروش عمده چارم بگ',
    image: wholesalePackSvg,
    gallery: [wholesalePackSvg, pearlBowImg, paracordPlushImg, cherryCharmSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'فروش عمده',
    bestSellerRank: 6,
    shortDescription:
      'مجموعه گلچین‌شده ۱۲ عدد چارم بگ پرفروش (مرواریدی، پاپیونی، گیلاس، قلب و پاراکورد) ویژه فروشگاه‌ها و آنلاین‌شاپ‌ها.',
    fullDescription:
      'این پک ویژه صاحبان فروشگاه‌های کیف و اکسسوری، مزون‌ها و آنلاین‌شاپ‌هایی است که به دنبال تنوع بالای چارم بگ‌های ترند با حاشیه سود مناسب هستند. تمام ۱۲ مدل این پک از سبک‌های پرفروش و پینترستی انتخاب شده‌اند و هر عدد بسته‌بندی مجزا دارد. (شرایط عمده برای پیش‌نمایش نمونه است.)',
    variants: [
      {
        id: 'ws-12-pinterest',
        label: 'پک ۱۲ عددی گلچین پینترستی',
        colorName: 'تنوع کامل رنگ‌ها',
        colorHex: '#9d515b',
        optionGroupLabel: 'چیدمان پک',
        optionValue: '۱۲ عدد متنوع (مرواریدی + فانتزی + ربان)',
        price: 2950000,
        originalPrice: 3500000,
        stock: 10,
        image: wholesalePackSvg,
      },
      {
        id: 'ws-12-pearl-focus',
        label: 'پک ۱۲ عددی کالکشن مروارید و قلب',
        colorName: 'شیری، صورتی و طلایی',
        colorHex: '#e7d5c8',
        optionGroupLabel: 'چیدمان پک',
        optionValue: '۱۲ عدد سبک ظریف و مجلسی',
        price: 3100000,
        stock: 6,
        image: wholesalePackSvg,
      },
    ],
    specs: [
      { label: 'تعداد در پک', value: '۱۲ عدد چارم بگ در طرح‌های پرفروش' },
      { label: 'مخاطب هدف', value: 'فروشگاه‌های کیف، اکسسوری و آنلاین‌شاپ‌ها' },
      { label: 'بسته‌بندی', value: 'کارت آویز و کاور تکی آماده عرضه در ویترین یا ارسال' },
      { label: 'تنوع مدل‌ها', value: 'شامل مدل‌های مرواریدی، پاپیونی، گیلاس، قلب و پاراکورد' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان ترکیب مدل‌های داخل پک عمده را انتخاب کرد؟',
        answer:
          'در این پیش‌نمایش دو چیدمان آماده گلچین پینترستی و کالکشن مروارید برای بررسی قیمت و موجودی نمونه قرار دارد.',
      },
      {
        question: 'هر چارم بگ در پک عمده بسته‌بندی تکی دارد؟',
        answer: 'بله، تمام اقلام داخل پک به‌صورت مجزا بسته‌بندی می‌شوند تا مستقیماً قابل فروش باشند.',
      },
    ],
  },
  {
    id: 'nepho-charm-cherry',
    title: 'چارم بگ فانتزی گیلاس میناکاری نفو با قفل طلایی',
    englishModel: 'Nepho Cherry Enamel Charm',
    brandName: 'Nepho Accessories',
    categoryId: 'bag-charms',
    categoryLabel: 'چارم بگ (آویز کیف)',
    image: cherryCharmSvg,
    gallery: [cherryCharmSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'آویز ترند گیلاس براق با برگ میناکاری‌شده و حلقه قفل طلایی برای کیف‌های کرم، مشکی و جین.',
    fullDescription:
      'چارم بگ گیلاس یکی از نمادهای محبوب استایل دخترانه است که تضاد رنگ قرمز براق آن روی کیف‌های ساده و مینیمال جلوه چشمگیری ایجاد می‌کند.',
    variants: [
      {
        id: 'cherry-crimson',
        label: 'قرمز یاقوتی · یراق طلایی',
        colorName: 'قرمز یاقوتی',
        colorHex: '#b92336',
        optionGroupLabel: 'جلوه سطح',
        optionValue: 'رزین براق + برگ میناکاری',
        price: 395000,
        originalPrice: 450000,
        stock: 13,
        image: cherryCharmSvg,
      },
      {
        id: 'cherry-glitter',
        label: 'آلبالویی اکلیلی · یراق طلایی',
        colorName: 'آلبالویی اکلیلی',
        colorHex: '#8d1d34',
        optionGroupLabel: 'جلوه سطح',
        optionValue: 'رزین اکلیلی + برگ میناکاری',
        price: 415000,
        stock: 5,
        image: cherryCharmSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'چارم بگ فانتزی طرح میوه' },
      { label: 'جنس میوه و برگ', value: 'رزین براق ضدخش و فلز آبکاری‌شده' },
      { label: 'ارتفاع کلی', value: '۱۲ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا به عنوان جاکلیدی هم قابل استفاده است؟',
        answer: 'بله، علاوه بر سگک کیف دارای حلقه کلید نیز هست.',
      },
    ],
  },
  {
    id: 'nepho-bag-quilted-noir',
    title: 'کیف کراس‌بادی کوییلت زنجیردار نفو مدل Noir',
    englishModel: 'Nepho Noir Quilted Bag',
    brandName: 'Nepho Accessories',
    categoryId: 'bags',
    categoryLabel: 'کیف زنانه و دخترانه',
    image: quiltedBagSvg,
    gallery: [quiltedBagSvg, cherryCharmSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'کیف دوشی لوزی‌دوزی‌شده مشکی با زنجیر طلایی ظریف، مناسب قرارهای کژوال تا مجالس عصر.',
    fullDescription:
      'کیف Noir با دوخت لوزی منظم و بند زنجیری طلایی یکی از مدل‌های همیشگی کمد لباس زنانه است که همراه با یک چارم بگ رنگی یا مرواریدی به‌راحتی شخصی‌سازی می‌شود.',
    variants: [
      {
        id: 'noir-black-gold',
        label: 'مشکی کلاسیک · زنجیر طلایی',
        colorName: 'مشکی کلاسیک',
        colorHex: '#1e1c20',
        optionGroupLabel: 'سایز کیف',
        optionValue: 'استاندارد ۲۰ × ۱۴ سانتی‌متر',
        price: 1450000,
        stock: 9,
        image: quiltedBagSvg,
      },
    ],
    specs: [
      { label: 'طرح رویه', value: 'دوخت کوییلت لوزی منظم' },
      { label: 'بند', value: 'بند زنجیری فلزی دوتایی و تک‌شاخه' },
      { label: 'بسته شدن', value: 'قفل چرخشی فلزی طلایی' },
    ],
    faqs: [],
  },
  {
    id: 'nepho-omega-silver',
    title: 'دستبند اُمگا استیل نقره‌ای نفو مدل Mirror Cuff',
    englishModel: 'Nepho Silver Mirror Omega',
    brandName: 'Nepho Accessories',
    categoryId: 'omega-bracelets',
    categoryLabel: 'دستبند اُمگا',
    image: omegaSilverSvg,
    gallery: [omegaSilverSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'دستبند اُمگا پهن نقره‌ای با سطح صیقلی مینیمال، انتخابی مدرن برای استایل‌های مونوکروم و نقره‌دوست.',
    fullDescription:
      'مدل Mirror Cuff با تناسب کامل میان سادگی فرم اُمگا و درخشش سرد نقره‌ای طراحی شده و به زیبایی در کنار انگشترها و ساعت‌های استیل می‌نشیند.',
    variants: [
      {
        id: 'omega-silver-std',
        label: 'نقره‌ای آینه‌ای · فری‌سایز',
        colorName: 'نقره‌ای آینه‌ای',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'عرض حلقه',
        optionValue: '۱۰ میلی‌متر · فری‌سایز',
        price: 495000,
        originalPrice: 560000,
        stock: 17,
        image: omegaSilverSvg,
      },
    ],
    specs: [
      { label: 'نوع دستبند', value: 'دستبند اُمگا نیمه‌باز' },
      { label: 'رنگ', value: 'نقره‌ای آینه‌ای' },
      { label: 'جنس', value: 'استیل ضدحساسیت' },
    ],
    faqs: [],
  },
  {
    id: 'nepho-wholesale-pack-24',
    title: 'پک عمده ۲۴ عددی چارم بگ کلکسیونی (ویژه ویترین بوتیک)',
    englishModel: 'Nepho Wholesale Boutique Pack (24 pcs)',
    brandName: 'Nepho Wholesale',
    categoryId: 'wholesale',
    categoryLabel: 'فروش عمده چارم بگ',
    image: wholesalePackSvg,
    gallery: [wholesalePackSvg, pearlBowImg, cherryCharmSvg],
    hasVariants: true,
    specialBadge: 'تخفیف عمده',
    shortDescription:
      'پک اقتصادی ۲۴ عددی شامل ۸ طرح پرطرفدار چارم بگ برای تجهیز سریع ویترین مغازه‌ها و پیج‌های فروش اکسسوری.',
    fullDescription:
      'بسته ۲۴ عددی نفو برای فروشگاه‌ها و آنلاین‌شاپ‌هایی تدارک دیده شده که می‌خواهند با یک سفارش مجموعه‌ای کامل از سبک‌های مرواریدی، فانتزی، عروسکی و میناکاری را در ویترین خود داشته باشند.',
    variants: [
      {
        id: 'ws-24-boutique',
        label: 'پک ۲۴ عددی ۸ طرح متنوع',
        colorName: 'چندطرحی کلکسیونی',
        colorHex: '#6b6566',
        optionGroupLabel: 'تعداد بسته',
        optionValue: '۲۴ عدد (۳ عدد از ۸ مدل ترند)',
        price: 5450000,
        originalPrice: 6600000,
        stock: 4,
        image: wholesalePackSvg,
      },
    ],
    specs: [
      { label: 'تعداد کل', value: '۲۴ عدد چارم بگ در ۸ طرح پرفروش' },
      { label: 'مناسب برای', value: 'مزون‌ها، فروشگاه‌های کیف و آنلاین‌شاپ‌های اکسسوری' },
      { label: 'بسته‌بندی', value: 'کارت برند اختصاصی با محافظ تکی' },
    ],
    faqs: [
      {
        question: 'آیا خرید عمده نیازمند کد صنفی است؟',
        answer: 'خیر، هم فروشگاه‌های حضوری و هم آنلاین‌شاپ‌های خانگی می‌توانند پک‌های عمده را تهیه کنند.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
