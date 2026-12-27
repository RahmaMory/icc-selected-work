export type Language = "en" | "ar";
export const copy = {
  en: {
    selected: "Selected", work: "Work.", brand: "Selected Work",
    overline: "Digital products for real businesses",
    intro: "A curated collection of websites, stores, platforms and interactive experiences built by ICC.",
    browse: "Explore our work", projects: "Selected Projects", sectors: "Industries",
    collections: "Explore by industry", collectionIntro: "Discover the brands and digital experiences in each collection.",
    explore: "Explore collection", close: "Close", share: "Share collection", copied: "Link copied",
    copyFallback: "Copy this collection link", visit: "Explore project", openProject: "opens project in a new tab",
    contact: "Let's build something.", contactText: "Talk to ICC about your next digital project.",
    discussProject: "Discuss your project", similarProject: "Discuss a similar project", similarTitle: "Have a similar business?", similarText: "Let’s discuss the right digital solution for your business.", call: "Call", whatsapp: "WhatsApp", whatsappMessage: "Hello ICC team, I’ve explored your portfolio and would like to discuss a digital project for my business. Could we arrange a consultation?", company: "Explore ICC", pause: "Pause", play: "Play",
    pauseMotion: "Pause all animations", playMotion: "Resume animations", systemReduced: "Reduced motion · Device setting",
    backToTop: "ICC Selected Work — back to top", switchLanguage: "عرض باللغة العربية",
    choose: "Select a project to explore its website or demo.",
    startProject: "Start a project", projectQuestion: "What would you like to build?",
    projectHint: "Choose an option, or contact us directly.", projectSend: "Continue on WhatsApp",
    notSureMessage: "I’d appreciate your advice on the right digital solution for my business.",

  },
  ar: {
    selected: "مختارات", work: "من أعمالنا", brand: "مختارات من أعمالنا",
    overline: "حلول رقمية لأعمال حقيقية",
    intro: "مجموعة مختارة من المواقع والمتاجر والمنصات والتجارب التفاعلية التي طورتها ICC.",
    browse: "استكشف أعمالنا", projects: "مشروعًا مختارًا", sectors: "قطاعات",
    collections: "استكشف حسب القطاع", collectionIntro: "تعرّف على العلامات التجارية والتجارب الرقمية في كل مجموعة.",
    explore: "استكشف المجموعة", close: "إغلاق", share: "مشاركة المجموعة", copied: "تم نسخ الرابط",
    copyFallback: "انسخ رابط المجموعة", visit: "استكشف المشروع", openProject: "يفتح المشروع في تبويب جديد",
    contact: "لنبدأ مشروعًا جديدًا.", contactText: "تواصل مع ICC لمناقشة مشروعك الرقمي القادم.",
    discussProject: "ناقش مشروعك معنا", similarProject: "ناقش مشروعًا مشابهًا", similarTitle: "هل لديك نشاط مشابه؟", similarText: "لنتناقش حول الحل الرقمي المناسب لنشاطك.", call: "اتصال", whatsapp: "واتساب", whatsappMessage: "مرحبًا فريق ICC، اطلعت على أعمالكم وأرغب في مناقشة مشروع رقمي لنشاطي التجاري. هل يمكننا ترتيب موعد لمناقشة التفاصيل؟", company: "تعرّف على ICC", pause: "إيقاف", play: "تشغيل",
    pauseMotion: "إيقاف جميع الحركات", playMotion: "استئناف الحركات", systemReduced: "تقليل الحركة · إعداد الجهاز",
    backToTop: "ICC — العودة إلى الأعلى", switchLanguage: "View in English",
    choose: "اختر مشروعًا لاستكشاف الموقع أو النسخة التجريبية.",
    startProject: "ابدأ مشروعك", projectQuestion: "ماذا ترغب في تطويره؟",
    projectHint: "اختر نوع المشروع أو تواصل معنا مباشرة.",
    projectSend: "تواصل عبر واتساب",
    notSureMessage: "أرغب في الحصول على اقتراحكم للحل الرقمي المناسب لنشاطي.",

  },
} as const;
const categoriesAR: Record<string, { label: string; eyebrow: string }> = {
  automotive: { label: "السيارات والتنقل", eyebrow: "سيارات · منصات رقمية" },
  "food-hospitality": { label: "المطاعم والضيافة", eyebrow: "مطاعم · مقاهٍ · حلويات · خدمات ضيافة" },
  "retail-commerce": { label: "التجزئة والتجارة", eyebrow: "بقالة · تجارة إلكترونية" },
  education: { label: "التعليم والتدريب", eyebrow: "أكاديميات · دورات · تقنيات التعليم" },
  "architecture-build": { label: "العمارة والإبداع", eyebrow: "تصميم معماري · مواد · إعلام" },
  "business-systems": { label: "العقارات والمنصات", eyebrow: "عقارات · إدارة علاقات العملاء" },
  "healthcare-clinics": { label: "الرعاية الصحية والعيادات", eyebrow: "عيادات · مواعيد · إدارة التشغيل" },
  "games-interactive": { label: "الألعاب والتفاعل", eyebrow: "ألعاب جماعية · ألعاب ورق" },
};
const projectsAR: Record<string, { name: string; descriptor: string }> = {
  "car-drive-eg": { name: "Car Drive EG", descriptor: "تجربة رقمية في قطاع السيارات" },
  "la-rotunda": { name: "La Rotunda", descriptor: "منصة مطعم متكاملة" },
  bunzzz: { name: "BUNZZZ", descriptor: "تجربة طلب الطعام" },
  taiba: { name: "مطعم طيبة", descriptor: "قائمة طعام رقمية وسلة طلبات" },
  "set-el-sham": { name: "ست الشام", descriptor: "منصة طلبات المطعم" },
  "qasr-el-salam": { name: "قصر السلام", descriptor: "قائمة طعام تفاعلية" },
  "qahwa-x": { name: "قهوة X", descriptor: "تجربة رقمية لعلامة قهوة" },
  "sabry-afandi": { name: "صبري أفندي", descriptor: "موقع تعريفي للمطعم" },
  caterserv: { name: "CaterServ", descriptor: "موقع خدمات الضيافة" },
  "ali-baba": { name: "حلويات علي بابا", descriptor: "متجر حلويات ثنائي اللغة" },
  "cova-mart": { name: "COVA Mart", descriptor: "متجر إلكتروني للبقالة" },
  fiqh: { name: "فقه العلاقات", descriptor: "منصة تعليمية عربية" },
  ghayah: { name: "أكاديمية غاية", descriptor: "أكاديمية تدريب" },
  ica: { name: "ICA Academy", descriptor: "أكاديمية تكنولوجيا" },
  "two-concepts": { name: "2Concepts Architecture", descriptor: "معرض أعمال معماري" },
  doors: { name: "DOORS", descriptor: "تصميم الضيافة" },
  "new-concrete": { name: "New Concrete", descriptor: "أنظمة وحلول خرسانية" },
  "a-plus-aura": { name: "A Plus Aura", descriptor: "شركة إنتاج إعلامي" },
  remax: { name: "RE/MAX In Town", descriptor: "منصة عقارات وإدارة فرق" },
  "real-estate-crm": { name: "Real Estate CRM", descriptor: "منصة إدارة مبيعات العقارات" },
  "dental-center": { name: "نظام إدارة مركز الأسنان", descriptor: "عرض تجريبي لإدارة العيادات وحجز المواعيد" },
  ludo: { name: "Ludo 3D Multiplayer", descriptor: "لعبة ثلاثية الأبعاد متعددة اللاعبين" },
  shafra: { name: "شفرة 15", descriptor: "لعبة ورق عربية أونلاين" },
};
export function categoryText<T extends {id: string; label: string; eyebrow: string}>(item: T, lang: Language) {
  return lang === "ar" ? { ...item, ...categoriesAR[item.id] } : item;
}
export function projectText<T extends {id: string; name: string; descriptor: string}>(item: T, lang: Language) {
  return lang === "ar" ? { ...item, ...projectsAR[item.id] } : item;
}

export function selectedProjectsLabel(count: number, language: Language) {
  if (language === "en") return `${count} Selected Project${count === 1 ? "" : "s"}`;
  if (count === 1) return "1 مشروع مختار";
  if (count === 2) return "مشروعان مختاران";
  return `${count} ${count <= 10 ? "مشاريع مختارة" : "مشروعًا مختارًا"}`;
}
