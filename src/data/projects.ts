export type Project = {
  id: string;
  name: string;
  url: string;
  image: string;
  coverImage?: string;
  descriptor: string;
  initials: string;
};

export type Category = {
  id: string;
  label: string;
  eyebrow: string;
  accent: string;
  projects: Project[];
};

export const categories: Category[] = [
  {
    id: "automotive",
    label: "Automotive & Mobility",
    eyebrow: "Cars · Digital Platforms",
    accent: "#ffb45e",
    projects: [
      { id: "car-drive-eg", name: "Car Drive EG", url: "https://eg-drive.vercel.app/", image: "/assets/car-drive-eg.webp", coverImage: "/assets/car-drive-eg-banner.webp", descriptor: "Automotive digital experience", initials: "EG" },
    ],
  },
  {
    id: "food-hospitality",
    label: "Food & Hospitality",
    eyebrow: "Restaurants · Cafés · Sweets · Catering",
    accent: "#ff6a3d",
    projects: [
      { id: "la-rotunda", name: "La Rotunda", url: "https://la-rotunda.vercel.app/ar", image: "/assets/la-rotunda.webp", descriptor: "Restaurant platform", initials: "LR" },
      { id: "bunzzz", name: "BUNZZZ", url: "https://bunzzz-five.vercel.app/", image: "/assets/bunzzz.jpg", descriptor: "Ordering experience", initials: "BZ" },
      { id: "taiba", name: "Taiba Restaurant", url: "https://taiba-azure-five.vercel.app/", image: "/assets/taiba.webp", descriptor: "Digital menu & cart", initials: "TR" },
      { id: "set-el-sham", name: "Set El Sham", url: "https://set-el-sham.vercel.app/", image: "/assets/set-el-sham.webp", descriptor: "Restaurant ordering", initials: "SS" },
      { id: "qasr-el-salam", name: "Qasr El Salam", url: "https://fatmahadad.github.io/resr/", image: "/assets/qasr-el-salam.webp", descriptor: "Interactive menu", initials: "QS" },
      { id: "qahwa-x", name: "Qahwa X", url: "https://www.qahwa-x.com/", image: "/assets/qahwa-x.svg", descriptor: "Coffee brand experience", initials: "QX" },
      { id: "sabry-afandi", name: "Sabry Afandi", url: "https://icc-dragos-presentation.vercel.app/sabry-afandi/index.html", image: "/assets/sabry-afandi.webp", descriptor: "Restaurant landing page", initials: "SA" },
      { id: "caterserv", name: "CaterServ", url: "https://rahmamory.github.io/catrserv-restaurant-website/", image: "/assets/caterserv.webp", descriptor: "Catering website", initials: "CS" },
      { id: "ali-baba", name: "Ali Baba Pastry", url: "https://3libaba-desserts.com/", image: "/assets/ali-baba.webp", descriptor: "Bilingual sweets store", initials: "AB" },
    ],
  },
  {
    id: "retail-commerce",
    label: "Retail & Commerce",
    eyebrow: "Grocery · E-commerce",
    accent: "#c8ff58",
    projects: [
      { id: "cova-mart", name: "COVA Mart", url: "https://cova-mart.vercel.app/", image: "/assets/cova-mart.png", descriptor: "Grocery storefront", initials: "CM" },
    ],
  },
  {
    id: "education",
    label: "Learning & Education",
    eyebrow: "Academies · Courses · EdTech",
    accent: "#b27dff",
    projects: [
      { id: "fiqh", name: "Fiqh El 3alaqat", url: "https://fiqh-el-3alaqat.vercel.app/", image: "/assets/fiqh-el-alaqat.svg", descriptor: "Arabic learning platform", initials: "F3" },
      { id: "ghayah", name: "Ghayah Academy", url: "https://ghayahacademy.com/", image: "/assets/ghayah.webp", descriptor: "Training academy", initials: "GA" },
      { id: "ica", name: "ICA Academy", url: "https://www.academic-ica.com/", image: "/assets/ica-academy.webp", descriptor: "Technology academy", initials: "ICA" },
    ],
  },
  {
    id: "architecture-build",
    label: "Architecture & Creative",
    eyebrow: "Architecture · Materials · Media",
    accent: "#f2c66d",
    projects: [
      { id: "two-concepts", name: "2Concepts Architecture", url: "https://two-concepts-architecture.vercel.app/", image: "/assets/two-concepts.webp", descriptor: "Architecture portfolio", initials: "2C" },
      { id: "doors", name: "DOORS", url: "https://doors-hospitality-design.vercel.app/", image: "/assets/doors.webp", descriptor: "Hospitality design", initials: "DR" },
      { id: "new-concrete", name: "New Concrete", url: "https://new-concrete-premium-demo.vercel.app/", image: "/assets/new-concrete.svg", descriptor: "Premium concrete systems", initials: "NC" },
      { id: "a-plus-aura", name: "A Plus Aura", url: "https://aplusaura.com/", image: "/assets/a-plus-aura.webp", descriptor: "Media production company", initials: "A+" },
    ],
  },
  {
    id: "business-systems",
    label: "Real Estate & Platforms",
    eyebrow: "Property · CRM",
    accent: "#3bd8ff",
    projects: [
      { id: "remax", name: "RE/MAX In Town", url: "https://re-max-in-town.vercel.app/", image: "/assets/remax.webp", descriptor: "Property & team platform", initials: "RX" },
      { id: "real-estate-crm", name: "Real Estate CRM", url: "https://icc-real-estate-crm.vercel.app/", image: "/assets/real-estate-crm.webp", descriptor: "Sales workspace", initials: "CRM" },
    ],
  },
  {
    id: "healthcare-clinics",
    label: "Healthcare & Clinics",
    eyebrow: "Clinics · Appointments · Operations",
    accent: "#42caba",
    projects: [
      { id: "dental-center", name: "Dental Center Management", url: "https://dental-center-demo-lilac.vercel.app/", image: "/assets/dental-center.svg", descriptor: "Clinic management & appointment booking demo", initials: "DC" },
    ],
  },
  {
    id: "games-interactive",
    label: "Games & Interactive",
    eyebrow: "Multiplayer · Card Games",
    accent: "#ff4fa3",
    projects: [
      { id: "ludo", name: "Ludo 3D Multiplayer", url: "https://gp-9vrs.onrender.com/", image: "/assets/ludo-3d.svg", descriptor: "Real-time 3D game", initials: "L3" },
      { id: "shafra", name: "Shafra 15", url: "https://code15-six.vercel.app/", image: "/assets/shafra-15.svg", descriptor: "Arabic online card game", initials: "15" },
    ],
  },
];

export const totalProjects = categories.reduce((sum, category) => sum + category.projects.length, 0);
