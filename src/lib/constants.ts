export const siteConfig = {
  name: "Amanitex Enterprise",
  legalName: "Amanitex Enterprise",
  founder: "Kwaku Amanin",
  founderTitle: "Founder & Chief Executive Officer",
  email: "amanitexenterprise@gmail.com",
  phone: "+233 (0)596 904 884",
  phoneHref: "tel:+233596904884",
  country: "Ghana",
  addressLocality: "Accra",
  addressRegion: "Greater Accra Region",
  // Filled in automatically by the GitHub Pages workflow (see README).
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://kw-ops.github.io",
  tagline: "Building Digital Solutions for Africa's Future",
  description:
    "Amanitex Enterprise develops innovative software platforms, intelligent systems, digital infrastructure, and technology-driven solutions that empower businesses, students, and communities across Africa.",
  founded: "2025",
};

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kwaku-amanin-b03329257" },
  { label: "GitHub", href: "https://github.com/kw-ops" },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/founder", label: "Founder" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export const footerLegalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
];

export const stats = [
  { label: "Flagship Platforms Live", value: 2, suffix: "" },
  { label: "App Store & Google Play Listings", value: 4, suffix: "" },
  { label: "Products & Projects", value: 8, suffix: "" },
  { label: "Years Building Software", value: 3, suffix: "+" },
];

export const coreValues = [
  {
    title: "Innovation",
    description:
      "We pursue creative, forward-thinking solutions to real-world problems.",
  },
  {
    title: "Integrity",
    description:
      "We operate with honesty, transparency, and accountability in everything we build.",
  },
  {
    title: "Excellence",
    description:
      "We hold our engineering and design work to the highest professional standard.",
  },
  {
    title: "Customer Focus",
    description:
      "We design around the needs of the people and businesses we serve.",
  },
  {
    title: "Continuous Learning",
    description:
      "We invest in emerging technologies and constantly refine our craft.",
  },
  {
    title: "Social Impact",
    description:
      "We build technology that improves lives and accelerates growth across Africa.",
  },
];

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "software-development",
    title: "Software Development",
    description: "Custom web, mobile, and enterprise applications.",
    icon: "Code2",
    points: [
      "Custom enterprise software",
      "Full-stack application development",
      "Scalable, maintainable architecture",
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description: "Flutter-based Android and iOS applications.",
    icon: "Smartphone",
    points: [
      "Cross-platform Flutter apps",
      "Native Android & iOS delivery",
      "App Store & Play Store deployment",
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    description: "Modern responsive websites and digital platforms.",
    icon: "Globe",
    points: [
      "Responsive, SEO-optimized websites",
      "React & Next.js platforms",
      "E-commerce & business portals",
    ],
  },
  {
    slug: "ai-intelligent-systems",
    title: "AI & Intelligent Systems",
    description: "Machine learning, automation, analytics, and smart solutions.",
    icon: "BrainCircuit",
    points: [
      "Machine learning & automation",
      "Predictive analytics & dashboards",
      "Intelligent process solutions",
    ],
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    description: "Firebase, APIs, cloud-native architectures, and integrations.",
    icon: "Cloud",
    points: [
      "Firebase & cloud-native architecture",
      "API design & integration",
      "Payment & third-party integrations",
    ],
  },
  {
    slug: "engineering-solutions",
    title: "Engineering Solutions",
    description: "AutoCAD, SolidWorks, CNC programming, and digital manufacturing support.",
    icon: "Cog",
    points: [
      "AutoCAD & SolidWorks design",
      "CNC / VMC programming",
      "Digital manufacturing support",
    ],
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    description: "Technology strategy, systems analysis, and digital transformation.",
    icon: "Briefcase",
    points: [
      "Technology strategy & roadmaps",
      "Systems analysis & optimization",
      "Digital transformation guidance",
    ],
  },
];

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  role: string;
  status: string;
  description: string;
  features?: string[];
  tech?: string[];
  links?: ProjectLink[];
  icon: string;
};

export const projects: Project[] = [
  {
    slug: "plug-rides",
    name: "Plug Rides",
    role: "Founder, CEO & Lead Software Engineer",
    status: "Live",
    description:
      "A delivery, food, shopping and on-demand marketplace serving KNUST and the surrounding campus community. One platform with four experiences: a customer marketplace with live GPS order tracking, a vendor dashboard, a courier app with an earnings ledger, and an admin control centre.",
    features: ["Live order tracking", "Vendor dashboard", "Courier earnings", "Send Package", "Rewards & Spin to Win"],
    tech: ["Flutter", "Riverpod", "Firebase", "Google Maps", "Paystack"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/gh/app/plug-rides/id6784635535" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.amanitex.plugrides" },
      { label: "Web app", href: "https://main-plug-rides.vercel.app" },
    ],
    icon: "MapPinned",
  },
  {
    slug: "campus-stay-ghana",
    name: "Campus Stay Ghana",
    role: "Founder, CEO & Lead Software Engineer",
    status: "Live",
    description:
      "A student accommodation platform that connects students with off-campus hostels, and gives hostel managers tools for properties, rooms and beds, bookings, payments and tenants.",
    features: ["Hostel booking", "Student verification", "Bed allocation", "Refund workflows", "Manager tools"],
    tech: ["Flutter", "Firebase", "Cloud Functions", "Paystack"],
    links: [
      { label: "Website", href: "https://campusstaygh.com" },
      { label: "App Store", href: "https://apps.apple.com/gh/app/campus-stay-ghana/id6789903523" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.campustay.campustay" },
    ],
    icon: "Building2",
  },
  {
    slug: "wayacard",
    name: "Wayacard",
    role: "Creator & Developer",
    status: "Live",
    description:
      "Digital contact cards for Apple Wallet and Google Wallet. Users fill in their details, pay by card or mobile money, and get their wallet pass on the spot, with no login needed.",
    features: ["Apple Wallet", "Google Wallet", "QR & NFC sharing", "No login"],
    tech: ["Firebase", "Paystack", "Wallet APIs"],
    links: [{ label: "Website", href: "https://wayacard.com" }],
    icon: "WalletCards",
  },
  {
    slug: "portfolio-services-dashboard",
    name: "Portfolio Services Dashboard",
    role: "Creator & Developer",
    status: "Live",
    description:
      "A companion web app to Campus Stay Ghana where service providers such as repairers, hairdressers and drivers show their work to students.",
    links: [
      { label: "Web app", href: "https://kw-ops.github.io/Portfolio-Services-Dashboard/" },
      { label: "Source", href: "https://github.com/kw-ops/Portfolio-Services-Dashboard" },
    ],
    icon: "LayoutDashboard",
  },
  {
    slug: "yoka-knust-app",
    name: "YOKA KNUST App",
    role: "Developer",
    status: "In Development",
    description:
      "An organisation management app for member, executive and committee records, with dues, financial reports and attendance, built so that future executives can keep using it.",
    features: ["Member records", "Dues & finance", "Attendance", "Committees"],
    icon: "Users",
  },
  {
    slug: "biometric-attendance-system",
    name: "Biometric Attendance System",
    role: "Lead Developer",
    status: "Completed",
    description:
      "Final-year project at KNUST: a mobile app that verifies attendance using biometrics, one-time passwords and GPS location.",
    features: ["Fingerprint verification", "OTP authentication", "GPS validation"],
    tech: ["Flutter"],
    links: [{ label: "Source", href: "https://github.com/kw-ops/attendance-app" }],
    icon: "Fingerprint",
  },
  {
    slug: "voting-result-collation-system",
    name: "Voting Result Collation System",
    role: "Lead Developer",
    status: "Completed",
    description:
      "A digital platform for fast and efficient collation and processing of election results.",
    icon: "Vote",
  },
  {
    slug: "plug-doctor",
    name: "Plug Doctor",
    role: "Founder & CEO",
    status: "Active",
    description:
      "An electronics business that buys and resells iPhones, laptops and accessories, with trade-in, swap and repair services.",
    features: ["iPhones", "Laptops", "Accessories", "Trade-in & swap", "Repairs"],
    icon: "Smartphone",
  },
];

export const businessHours = [
  { day: "Monday – Friday", hours: "8:00 AM – 6:00 PM (GMT)" },
  { day: "Saturday", hours: "9:00 AM – 2:00 PM (GMT)" },
  { day: "Sunday", hours: "Closed" },
];
