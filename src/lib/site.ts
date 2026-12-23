export const SITE = {
  name: "سالن زیبایی سپیدار",
  title: "سالن زیبایی سپیدار | بهترین سالن زیبایی پاسداران",
  description:
    "سالن زیبایی سپیدار با مدیریت خانم سپیده آزمون در محیطی آرام‌بخش ⭐️ بهترین سالن زیبایی خیابان پاسداران تهران ⭐️ ارائه کلیه خدمات آرایشی با کادری مجرب",
  phoneDisplay: "09002670270",
  phoneHref: "tel:09002670270",
  landlineDisplay: "۰۲۱-۲۶۷۰۲۷۰۰",
  landlineHref: "tel:02126702700",
  email: "info@sepidarbeauty.com",
  emailHref: "mailto:info@sepidarbeauty.com",
  address: "اتوبان همت ابتدای خیابان پاسداران کوچه شهید اکرمی پلاک ۲",
  hours: "ساعت کاری: 10 تا 19 (جمعه 11 تا 18)",
  mapEmbed: "https://balad.ir/embed?p=RQqqIZZ1BvoaZLA",
  mapLink: "https://balad.ir/location?latitude=35.762&longitude=51.459&zoom=16",
  enamadLink:
    "https://trustseal.enamad.ir/?id=499952&Code=jScAsNNwh1MeyuMQfYL89nsC4XDrZVIo",
} as const;

export const PAGE_SLUGS = {
  home: "",
  gallery: "نمونه-کارها",
  contact: "تماس-با-ما",
  about: "درباره-ما",
  services: "خـدمـات-سـالن-سـپیدار",
  wheel: "گردونه-شانس-سپیدار",
  events: "رویداد-های-سپیدار",
  consult: "مشاوره-رایگان",
  booking: "رزرو-نوبت",
  blog: "وبلاگ",
  wishlist: "علاقه-مندی",
  checkout: "checkout",
  cart: "cart",
  account: "my-account",
} as const;

export const SOCIALS = {
  whatsapp: "https://api.whatsapp.com/send?phone=+989002670270",
  whatsappStore: "https://wa.me/989125975984",
  instagram: "https://www.instagram.com/sepidarbeauty/",
  youtube: "https://www.youtube.com/channel/UC5c_TSQe7BbScQqkPuh3Gvw",
  pinterest: "https://www.pinterest.com/sepidarbeautty/",
} as const;

/* ------------------------------------------------------------------ menu */
export interface NavChild {
  label: string;
  href?: string;
  heading?: boolean;
}
export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "سالن زیبایی پاسداران", href: "/" },
  {
    label: "خدمات",
    href: "/خـدمـات-سـالن-سـپیدار/",
    children: [
      { label: "میکاپ", href: "/category/میکاپ/" },
      { label: "رنگ مو", href: "/category/رنگ-مو/" },
      { label: "هایلایت مو", href: "/هایلایت-مو/" },
      { label: "بالیاژ مو", href: "/بالیاژ-مو/" },
      { label: "پاکسازی پوست", href: "/category/پاکسازی-پوست/" },
      { label: "احیای مو", href: "/category/احیای-مو/" },
      { label: "خدمات ناخن", href: "/category/خدمات-ناخن/" },
      { label: "مژه و ابرو", href: "/category/لاین-مژه/" },
      { label: "آرایش دائم", href: "/category/آرایش-دائم/" },
    ],
  },
  {
    label: "آموزش",
    href: "/category/آموزش/",
    children: [
      { label: "آموزش میکاپ", heading: true },
      { label: "آموزش میکاپ عروس", href: "/آموزش-میکاپ-عروس/" },
      { label: "آموزش خدمات مو", heading: true },
      { label: "آموزش احیای مو", href: "/احیای-مو/" },
      { label: "آموزش رنگ مو", href: "/آموزش-رنگ-مو/" },
      { label: "آموزش شینیون مو", href: "/آموزش-شینیون-مو/" },
      { label: "آموزش کراتینه مو", href: "/آموزش-کراتینه-مو/" },
      { label: "آموزش کوتاهی مو", href: "/آموزش-کوتاهی-مو/" },
      { label: "آموزش خدمات ناخن", heading: true },
      { label: "آموزش کاشت ناخن", href: "/آموزش-کاشت-ناخن/" },
      { label: "آموزش خدمات مژه و ابرو", heading: true },
      { label: "آموزش کاشت مژه", href: "/آموزش-کاشت-مژه/" },
      { label: "آموزش پاکسازی پوست", heading: true },
      { label: "دوره آموزش پاکسازی پوست", href: "/دوره-آموزش-پاکسازی-پوست/" },
    ],
  },
  { label: "نمونه کارها", href: "/نمونه-کارها/" },
  { label: "محصولات آرایشی", href: "/shop/" },
  { label: "وبلاگ", href: "/وبلاگ/" },
  { label: "درباره ما", href: "/درباره-ما/" },
  { label: "تماس با ما", href: "/تماس-با-ما/" },
];

/* ---------------------------------------------------------------- home */
export const HOME_FEATURES = [
  { key: "consult", title: "مشاوره تخصصی", desc: "مشاوره رایگان و تخصصی" },
  { key: "equipment", title: "تجهیزات پیشرفته", desc: "استفاده از بهترین برند ها" },
  { key: "experts", title: "آرایشگران حرفه‌ای", desc: "متخصصین باتجربه و ماهر" },
  { key: "ambience", title: "محیط لوکس و آرام", desc: "بهداشتی، شیک و دلنشین" },
] as const;

export interface HomeService {
  title: string;
  desc: string;
  href: string;
  image: string;
  alt: string;
}

export const HOME_SERVICES: HomeService[] = [
  {
    title: "میکاپ عروس",
    desc: "میکاپ حرفه‌ای و به‌روز",
    href: "/آرایش-عروس/",
    image: "/images/key/svc-bridal.webp",
    alt: "میکاپ عروس سالن زیبایی سپیدار",
  },
  {
    title: "رنگ مو",
    desc: "رنگ و ترکیب رنگ تخصصی",
    href: "/category/رنگ-مو/",
    image: "/images/key/svc-haircolor.webp",
    alt: "خدمات تخصصی رنگ مو سپیدار",
  },
  {
    title: "هایلایت مو",
    desc: "هایلایت و لولایت تخصصی",
    href: "/هایلایت-مو/",
    image: "/images/key/svc-highlight.webp",
    alt: "هایلایت مو سالن زیبایی سپیدار",
  },
  {
    title: "بالیاژ مو",
    desc: "بالیاژ با تکنیک‌های مدرن",
    href: "/بالیاژ-مو/",
    image: "/images/key/svc-balayage.webp",
    alt: "بالیاژ مو سالن زیبایی سپیدار",
  },
  {
    title: "پاکسازی پوست",
    desc: "فیشیال و مراقبت تخصصی پوست",
    href: "/category/پاکسازی-پوست/",
    image: "/images/key/svc-skincare.webp",
    alt: "پاکسازی و فیشیال پوست سپیدار",
  },
  {
    title: "کراتین و احیا",
    desc: "صافی، ترمیم و احیای مو",
    href: "/category/احیای-مو/",
    image: "/images/key/svc-keratin.webp",
    alt: "کراتین و احیای مو سپیدار",
  },
  {
    title: "خدمات ناخن",
    desc: "مانیکور، پدیکور و کاشت",
    href: "/category/خدمات-ناخن/",
    image: "/images/key/svc-nails.webp",
    alt: "خدمات تخصصی ناخن سپیدار",
  },
  {
    title: "مژه و ابرو",
    desc: "کاشت، لیفت و لمینت",
    href: "/category/لاین-مژه/",
    image: "/images/key/svc-brows.webp",
    alt: "خدمات مژه و ابرو سپیدار",
  },
  {
    title: "آرایش دائم",
    desc: "میکروبلیدینگ و آرایش نیمه‌دائم",
    href: "/category/آرایش-دائم/",
    image: "/images/key/svc-permanent.webp",
    alt: "آرایش دائم سالن زیبایی سپیدار",
  },
];

export interface HomeGalleryTab {
  id: string;
  label: string;
  images: string[];
  button: string;
  href: string;
}

export const HOME_GALLERY_TABS: HomeGalleryTab[] = [
  {
    id: "hair",
    label: "مو",
    images: [
      "/images/key/g-hair-1.webp",
      "/images/key/g-hair-2.webp",
      "/images/key/g-hair-3.webp",
    ],
    button: "مشاهده نمونه کارهای مو",
    href: "/نمونه-کارهای-انواع-خدمات-مو/",
  },
  {
    id: "nail",
    label: "ناخن",
    images: [
      "/images/key/g-nail-1.webp",
      "/images/key/g-nail-2.webp",
      "/images/key/g-nail-3.webp",
    ],
    button: "مشاهده نمونه کارهای ناخن",
    href: "/نمونه-کارهای-کاشت-و-طراحی-ناخن/",
  },
  {
    id: "makeup",
    label: "میکاپ",
    images: [
      "/images/key/g-makeup-1.webp",
      "/images/key/g-makeup-2.webp",
      "/images/key/g-makeup-3.webp",
    ],
    button: "مشاهده نمونه کارهای میکاپ",
    href: "/نمونه-کارهای-میکاپ/",
  },
  {
    id: "skin",
    label: "فیشیال",
    images: [
      "/images/key/g-skin-1.webp",
      "/images/key/g-skin-2.webp",
      "/images/key/g-skin-3.webp",
    ],
    button: "مشاهده نمونه کارهای فیشیال",
    href: "/نمونه-کارهای-فیشیال-و-پاکسازی-پوست/",
  },
];

export interface HomeCourse {
  title: string;
  desc: string;
  href: string;
  image: string;
  alt: string;
}

export const HOME_COURSES: HomeCourse[] = [
  {
    title: "دوره تخصصی آموزش میکاپ",
    desc: "آموزش زیرسازی، کانتور، میکاپ چشم، انتخاب رنگ و اجرای کامل میکاپ عروس",
    href: "/آموزش-میکاپ-عروس/",
    image: "/images/key/academy-makeup.webp",
    alt: "دوره تخصصی آموزش میکاپ",
  },
  {
    title: "دوره رنگ و لایت مو",
    desc: "شناخت رنگ، ترکیب مواد، دکلره، تکنیک‌های لایت و اصلاح رنگ",
    href: "/آموزش-رنگ-مو/",
    image: "/images/key/academy-hair.webp",
    alt: "دوره رنگ و لایت مو",
  },
  {
    title: "دوره کاشت ناخن",
    desc: "مانیکور، ژل، کاشت، ترمیم و طراحی‌های کاربردی و ترند",
    href: "/آموزش-کاشت-ناخن/",
    image: "/images/key/academy-nail.webp",
    alt: "طراحی و کاشت ناخن",
  },
];

/* -------------------------------------------------------------- footer */
export const FOOTER_QUICK_LINKS = [
  { label: "بهترین سالن رنگ مو در تهران", href: "/بهترین-سالن-رنگ-مو-در-تهران/" },
  { label: "اکستنشن مو", href: "/اکستنشن-مو/" },
  { label: "اکستنشن مژه", href: "/اکستنشن-مژه/" },
  { label: "فیشیال صورت", href: "/فیشیال-صورت/" },
  { label: "بهترین کراتینه مو در تهران", href: "/بهترین-کراتینه-مو-در-تهران/" },
] as const;

/* --------------------------------------------------- blog sidebar courses */
export const BLOG_SIDEBAR_COURSES = [
  { label: "آموزش میکاپ عروس", href: "/آموزش-میکاپ-عروس/" },
  { label: "آموزش رنگ مو", href: "/آموزش-رنگ-مو/" },
  { label: "آموزش شینیون مو", href: "/آموزش-شینیون-مو/" },
  { label: "آموزش کراتینه مو", href: "/آموزش-کراتینه-مو/" },
  { label: "آموزش کوتاهی مو", href: "/آموزش-کوتاهی-مو/" },
  { label: "آموزش کاشت ناخن", href: "/آموزش-کاشت-ناخن/" },
  { label: "آموزش کاشت مژه", href: "/آموزش-کاشت-مژه/" },
  { label: "دوره آموزش پاکسازی پوست", href: "/دوره-آموزش-پاکسازی-پوست/" },
] as const;

/* --------------------------------------------------------- services hub */
export const SERVICE_HUB_CARDS = [
  { title: "میکاپ", icon: "/images/key/si-1.webp", href: "/میکاپ-و-شینیون/" },
  { title: "پاکسازی پوست", icon: "/images/key/si-2.webp", href: "/پوست/" },
  { title: "خدمات ابرو", icon: "/images/key/si-3.webp", href: "/ابرو-و-فیبروز/" },
  { title: "احیای مو", icon: "/images/key/si-4.webp", href: "/کراتین-و-احیای-مو/" },
  { title: "خدمات ناخن", icon: "/images/key/si-5.webp", href: "/ناخن-و-پدیکور/" },
  { title: "رنگ مو", icon: "/images/key/si-6.webp", href: "/رنگ-مو/" },
  { title: "لاین مژه", icon: "/images/key/si-7.webp", href: "/مژه/" },
  { title: "اکستنشن مژه", icon: "/images/key/si-8.webp", href: "/مژه/" },
  { title: "آرایش دائم", icon: "/images/key/si-9.webp", href: "/category/آرایش-دائم/" },
] as const;

export const ABOUT_PARAGRAPH =
  "سالن زيبايى سپیدار در محیطی آرام‌بخش، میزبان شما مشتریان عزیز برای ارائه‌ی كليه‌ی خدمات مورد نیاز بانوان نظیر رنگ و مش، اکستنشن، کوتاهی، مانیکور و پدیکور، طراحی ناخن، میکاپ، شینیون، براشینگ، کاشت مژه، با بهترین کیفیت و جدیدترین متد مهیا می‌باشد. از مهمترین اصول سالن سپیدار حفظ ادب و احترام و نیز انتخاب درست کارکنان در این مکان است که ما به آن توجه فراوان کرده تا محیطی راحت و مطلوب را برای شما فراهم کنیم.";

export const ABOUT_SERVICES = [
  {
    title: "خدمات مو",
    desc: "رنگ مو، لایت، تراپی و احیای مو، کراتین صافی و تقویتی، کوتاهی، براشینگ، شنیون و بافت مو",
    icon: "/images/key/icon-haircolor.png",
  },
  {
    title: "گریم و میکاپ",
    desc: "انواع گریم و میکاپ حرفه‌ای، مطابق چهره و نظر مشتری",
    icon: "/images/key/icon-makeup.png",
  },
  {
    title: "خدمات ناخن",
    desc: "مانیکور و پدیکور، کاشت ناخن، لمینت ناخن، دیزاین ناخن، کاشت ژورنالی",
    icon: "/images/key/icon-nail.png",
  },
  {
    title: "خدمات عروس",
    desc: "گریم عروس، شنیون عروس، پکیج کامل عروس",
    icon: "/images/key/icon-bridal.png",
  },
  {
    title: "خدمات ابرو",
    desc: "لیفت و لمینت ابرو، اصلاح ابرو، میکروبلیدینگ و میکروپیگمنتیشن",
    icon: "/images/key/icon-brow.png",
  },
  {
    title: "خدمات پوست",
    desc: "پاکسازی، لیفت، آبرسان، لایتینگ، درمان جوش، درمان تیرگی دور چشم",
    icon: "/images/key/icon-skin.png",
  },
];

export const ABOUT_BENEFITS = [
  "استفاده از بهترین و مدرن‌ترین تجهیزات زیبایی.",
  "ارائه با کیفیت‌ترین خدمات زیبایی",
  "ارائه خدمات متنوع",
  "فضایی آرام و زیبا برای حفظ آرامش مشتریان",
  "رعایت نظافت و بهداشت محیط",
];

export const ABOUT_CAROUSEL = [
  "/images/key/about-c1.jpg",
  "/images/key/about-c2.jpg",
  "/images/key/about-c3.jpg",
  "/images/key/about-c4.jpg",
  "/images/key/about-c5.jpg",
  "/images/key/about-c6.jpg",
];
