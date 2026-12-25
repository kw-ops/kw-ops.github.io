// Everything shown on the Founder page. Edit here to update the page.

export const founderIntro = [
  "I design, build and run mobile and web apps from start to finish.",
  "I am the solo founder and developer of two platforms in Ghana, Plug Rides and Campus Stay Ghana, both live on the App Store, Google Play and the web. I handle the engineering, payments, security, branding and partnerships myself.",
  "I hold a BSc in Computer Science from KNUST, and I want to apply AI and intelligent systems to real problems in education, commerce and urban services in Africa.",
];

export type Role = {
  title: string;
  organisation: string;
  place: string;
  period: string;
  points: string[];
};

export const experience: Role[] = [
  {
    title: "Founder, CEO & Lead Software Engineer",
    organisation: "Amanitex Enterprise",
    place: "Accra, Ghana",
    period: "Nov 2025 – Present",
    points: [
      "Built and published Plug Rides on iOS, Android and the web, with customer, vendor, courier and admin experiences.",
      "Built Campus Stay Ghana, with hostel bookings, payments, refunds, student verification and hostel management tools.",
      "Protected paid features on the server with Firestore security rules and Cloud Functions.",
      "Made images load fast on low-data connections with an automatic WebP thumbnail pipeline, lazy loading and caching.",
    ],
  },
  {
    title: "Founder & CEO",
    organisation: "Plug Doctor",
    place: "Kumasi, Ghana",
    period: "2022 – Present",
    points: [
      "Started part-time as a student: buying and reselling phones, laptops and accessories, with trade-in, swap and repair services.",
      "Manage inventory, pricing models and promotions.",
    ],
  },
  {
    title: "Software Engineer",
    organisation: "Terateck Solutions",
    place: "Kumasi, Ghana (Remote)",
    period: "Sep 2024 – Dec 2025",
    points: [
      "Built React admin portals for Link Lounge and Savvy Minds, including sign-in, OTP password reset and REST API integration.",
      "Contributed to the Savvy Minds Flutter mobile app.",
    ],
  },
  {
    title: "VMC Operation & Setting Trainee",
    organisation: "Max Mould",
    place: "Mumbai, India",
    period: "Jun 2025 – Jul 2025",
    points: [
      "Operated and set up Vertical Machining Centres, and wrote and edited G-code programs, including boring cycles.",
    ],
  },
  {
    title: "Financial Controller (Financial Secretary)",
    organisation: "Youth of Kristo Asafo (YOKA)",
    place: "KNUST, Kumasi",
    period: "Sep 2023 – Oct 2024",
    points: [
      "Set up an open financial management system that improved budget monitoring and accountability.",
      "Managed cash flow forecasting, reporting and the annual audit, and mentored junior members.",
    ],
  },
  {
    title: "Mobile Developer Intern",
    organisation: "Terateck Solutions",
    place: "Kumasi, Ghana (Remote)",
    period: "Sep 2023 – Jan 2024",
    points: ["Built Flutter mobile features and tested them with users to resolve product issues."],
  },
  {
    title: "Database Administrator",
    organisation: "Youth of Kristo Asafo (YOKA)",
    place: "Kumasi, Ghana",
    period: "Jan 2022 – Dec 2022",
    points: [
      "Improved database performance with indexed views and stored procedures, and set up role-based access control.",
    ],
  },
  {
    title: "Electrical/Electronic Engineering Trainee",
    organisation: "Apostle Safo Suaye",
    place: "Winneba, Ghana",
    period: "Apr 2017 – Sep 2017",
    points: [],
  },
];

export const education = [
  {
    title: "BSc Computer Science",
    detail: "Second Class Upper Division",
    organisation: "Kwame Nkrumah University of Science and Technology (KNUST)",
    period: "2021 – 2024",
  },
  {
    title: "Senior High School",
    detail: "",
    organisation: "Accra High School",
    period: "2017 – 2020",
  },
];

export const skills = [
  { group: "Languages", items: ["Dart", "Python", "JavaScript", "TypeScript", "SQL", "Visual Basic", "HTML/CSS"] },
  { group: "Mobile & Web", items: ["Flutter", "Riverpod", "React", "Next.js", "Tailwind CSS", "Bootstrap"] },
  {
    group: "Backend & Cloud",
    items: ["Firebase", "Cloud Functions", "Node.js", "REST APIs", "Paystack", "Google Maps", "Wallet APIs", "Vercel", "Netlify"],
  },
  { group: "Tools", items: ["Git & GitHub", "Figma", "App Store Connect", "Google Play Console", "Claude Code", "Excel"] },
  { group: "Engineering", items: ["CNC/VMC setup", "G-code", "PowerMill", "SolidWorks", "AutoCAD"] },
  { group: "Design", items: ["Brand identity", "Flyers & social graphics", "Promotional video", "Photoshop"] },
];

export const certificates = [
  { title: "VMC Operating, Setting and Programming", detail: "Certificate of Completion, Pune, India", year: "2025" },
  { title: "Financial Secretary, YOKA", detail: "Certificate of Appreciation", year: "2023/24" },
  { title: "Welfare Committee Member & IT Consultant, YOKA", detail: "Certificate of Service", year: "2022/23" },
  { title: "Project Committee Member & Project Manager, YOKA", detail: "Certificate of Honour", year: "2022/23" },
  { title: "World Friends IT Training: Photoshop", detail: "With the Republic of Korea", year: "2016" },
];

export const community = [
  {
    title: "Guest speaker: “Your Digital Footprint, Your Future”",
    detail: "YOKA–KNUST Freshers Orientation Programme, October 2026.",
  },
  {
    title: "Community tutor",
    detail: "Organised classes for students in my community during COVID-19 to prepare them for the BECE.",
  },
];
