/**
 * Single source of truth — every value here comes from the official
 * Jivhala Bahuddeshiya Samaj Vikas Sanstha NGO Profile 2026–27.
 */

import education from "@/assets/project-education.jpg";
import women from "@/assets/project-women.jpg";
import health from "@/assets/project-health.jpg";
import farmers from "@/assets/project-farmers.jpg";
import seniors from "@/assets/project-seniors.jpg";
import environment from "@/assets/project-environment.jpg";
import kits from "@/assets/project-kits.jpg";
import plantation from "@/assets/hero-plantation.jpg";

export const org = {
  name: "Jivhala Bahuddeshiya Samaj Vikas Sanstha",
  shortName: "Jivhala Sanstha",
  initials: "JBSVS",
  tagline: "Working Together for Sustainable and Inclusive Community Development",
  profileYear: "2026–27",
  established: 2010,
  registration: "MH/998/10/F/26545/NGP",
  registrationDate: "05 / 10 / 2010",
  pan: "AACTJ3896R",
  reg12A: "AACTJ3896RE2024101",
  reg80G: "AACTG3896RF25101",
  csrNumber: "CSR00111849",
  csrRegisteredOn: "25 / 05 / 2026",
  iso: {
    standard: "ISO 9001:2015",
    system: "Quality Management System",
    certificateNo: "190208601",
    body: "Otabu Certification Limited (UK)",
    issued: "17 February 2025",
    recertification: "15 February 2028",
    scope:
      "Educational, sports & cultural, agriculture, social and welfare activities, water conservation",
  },
  afcEmpanelment: {
    partner: "AFC India Limited (a Deemed Government Organisation, wholly owned by NABARD, commercial banks and EXIM Bank)",
    role: "Empanelled Business Associate / Implementing Partner",
    ref: "AFC/WRO/NAG/2022-23",
    date: "22 April 2022",
  },

  address: "At. Post Bharsingi, Tah. Narkhed, Dist. Nagpur, Maharashtra",
  email: "jivhalasanstha@gmail.com",
  vision:
    "To build a progressive, self-reliant and inclusive society where every individual has equal opportunities to grow and live with dignity.",
  mission:
    "To empower communities through sustainable development initiatives in the areas of education, health, livelihood, women empowerment and environment protection.",
  objective:
    "To develop rural beneficiaries, women, farmers and landless labour socially and economically, while caring for the elderly, persons with disabilities and small children — because these beneficiaries are the social family of Jivhala Sanstha.",
  about: [
    "Jivhala Bahuddeshiya Samaj Vikas Sanstha is a non-profit social organisation established in 2010, working for the development of backward classes, rural farmers, and women beneficiaries. The Sanstha delivers self-employment generation training to women to empower them, and organises awareness activity on environmental pollution, sanitation, tree plantation, water resources management and natural resources management.",
    "We run employment generation training on livelihood development from forest-based natural resources — forest vegetables, fruit processing and marketing management. Our mission extends to the social and economic development of physically disabled persons, making them sustainable through self-employable skill development training and health benefits.",
    "We work for farmers and landless labour to make them self-sustainable — understanding their problems, finding solutions, and empowering them socially and economically with the help of government scheme convergence.",
  ],
};

export const bankDetails = {
  bank: "Bank Of India",
  branch: "Bharsingi Branch, Tah. Narkhed, Dist. Nagpur",
  account: "873310110001231",
  ifsc: "BKID0008733",
};

export const stats = [
  { label: "Years of Service", value: 16, suffix: "+", note: "Since 2010" },
  { label: "Trees Planted", value: 100, suffix: "+", note: "Katol City drive" },
  { label: "School Running Since", value: 2021, suffix: "", note: "Bharsingi, Narkhed", raw: true },
  { label: "Resource Persons", value: 9, suffix: "", note: "Doctors, lawyers, trainers" },
  { label: "Social Workers", value: 8, suffix: "", note: "MSW / BSW qualified" },
  { label: "Support Staff", value: 5, suffix: "", note: "Admin & operations" },
  { label: "Working Areas", value: 17, suffix: "", note: "Thematic verticals" },
  { label: "Positive Net Worth", value: 689341, prefix: "₹", note: "Last 3 financial years" },
];

export const workingAreas = [
  "Training",
  "Education",
  "Healthcare",
  "Child Welfare",
  "Self-employment generation",
  "Skill development",
  "Cluster Development",
  "Environment",
  "Livelihood Programs",
  "Agricultural Entrepreneurship & Development",
  "Women Empowerment",
  "Sustainable Development",
  "Youth Empowerment",
  "Environmental Awareness",
  "Health & Sanitation",
  "Biodiversity Conservation",
];

export type Project = {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  detail: string[];
  achievements: string[];
  impact: { label: string; value: string }[];
  image: string;
  mask: "leaf" | "flower" | "book" | "heart" | "leafCircle" | "organic" | "blob";
};

export const projects: Project[] = [
  {
    id: "education",
    title: "School Support Programs",
    kicker: "Education",
    summary:
      "An educational institute for boys, girls and small children at Bharsingi, Narkhed — regular schooling paired with personality development.",
    detail: [
      "From 2019–20, Jivhala Bahuddeshiya Samaj Vikas Sanstha opened an educational institute for boys, girls and small children at Bharsingi, Narkhed. Beyond regular education we deliver personality development training, social awareness, health, yoga, and mental and physical development so children can build a better future.",
      "Delivered in partnership with Shakuntalatai Public School, Indarwada (Rithi).",
    ],
    achievements: [
      "Public school opened for small children, girls and boys — running successfully since 2021",
      "5-year school support engagement with Shakuntalatai Public School, Indarwada (Rithi)",
      "Personality development, yoga and social awareness embedded into the curriculum",
    ],
    impact: [
      { label: "Duration", value: "5 years" },
      { label: "Project Value", value: "₹5 lakh" },
      { label: "Role", value: "Education for children" },
    ],
    image: education,
    mask: "book",
  },
  {
    id: "environment",
    title: "Environmental Awareness & Tree Plantation",
    kicker: "Environment",
    summary:
      "Tree plantation and awareness programmes on water pollution, air pollution and biodiversity conservation across Nagpur district.",
    detail: [
      "Jivhala Bahuddeshiya Samaj Vikas Sanstha organises tree plantation and environmental awareness programmes covering tree plantation, water pollution, air pollution and biodiversity conservation.",
      "Our organisation carried out a tree plantation programme at a colony in Katol City of Nagpur district, where 100 trees were planted to build awareness for the protection of trees and pure air in the environment for health-wise benefit.",
    ],
    achievements: [
      "100 trees planted in Katol City, Nagpur district",
      "Awareness drives on air pollution, water pollution and biodiversity conservation",
      "Implemented with Grampanchayat Bharsingi",
    ],
    impact: [
      { label: "Trees Planted", value: "100+" },
      { label: "Client", value: "Grampanchayat Bharsingi" },
      { label: "Project Value", value: "₹1 lakh" },
    ],
    image: environment,
    mask: "leaf",
  },
  {
    id: "kits",
    title: "Essential Kit Distribution Program",
    kicker: "Child Welfare",
    summary:
      "Kit distribution camps delivering reading books, tiffin and clothing to children and elderly people in need.",
    detail: [
      "Understanding the social problems of poor and backward communities and the needs of needy people, we organise kit distribution camps for children and old age people.",
      "Reading books and clothes are distributed to children and elderly beneficiaries, delivered across the Katol block.",
    ],
    achievements: [
      "Kit distribution camps organised across Katol block",
      "Reading books and clothing distributed to slum children and elders",
      "Continuous distribution of educational and other essential items to slum children",
    ],
    impact: [
      { label: "Client", value: "Katol Block" },
      { label: "Duration", value: "1 year" },
      { label: "Project Value", value: "₹1 lakh" },
    ],
    image: kits,
    mask: "heart",
  },
  {
    id: "women",
    title: "Women Empowerment & Livelihood",
    kicker: "Women Empowerment",
    summary:
      "Self-employment generation training that turns skills into sustainable income for rural women through SHG groups.",
    detail: [
      "The Sanstha gives self-employment generation training to rural women to empower them economically and socially.",
      "Our forthcoming women livelihood project will deliver skill development training for self-employment generation — food processing, tailoring, cutting and sewing, and agricultural entrepreneurship — then help establish units through SHG groups or individuals, with handholding support for financial assistance from financial institutions and help with marketing management, product branding and promotions.",
    ],
    achievements: [
      "Self-employment generation training delivered to rural women",
      "Skill routes identified: food processing, tailoring, cutting & sewing, agri-entrepreneurship",
      "SHG-led unit establishment model with financial handholding",
    ],
    impact: [
      { label: "Beneficiaries", value: "Rural women" },
      { label: "Model", value: "SHG + Individual units" },
      { label: "Support", value: "Finance & marketing" },
    ],
    image: women,
    mask: "flower",
  },
  {
    id: "farmers",
    title: "Farmers & Landless Labour Development",
    kicker: "Livelihood",
    summary:
      "Solving fragmented landholdings, rain dependency, price exploitation and debt stress through government scheme convergence.",
    detail: [
      "Day by day our farmers face economic and social problems: small and fragmented land holdings, nearly 50% rain-fed farming, low crop prices and middlemen exploitation, lack of irrigation, poor storage and transport, lack of modern technology, climate change impact, and farmer suicides driven by debt and financial insecurity.",
      "Considering all these problems we find solutions and implement government schemes and projects to overcome them, developing farmers economically and socially.",
    ],
    achievements: [
      "Empanelled with AFC India Pvt. Ltd. as an Agri Project work partner",
      "Working with the District Agriculture Department, Nagpur",
      "Government scheme convergence for irrigation, storage and market access",
    ],
    impact: [
      { label: "Focus", value: "Small & marginal farmers" },
      { label: "Partner", value: "AFC India" },
      { label: "Approach", value: "Scheme convergence" },
    ],
    image: farmers,
    mask: "leafCircle",
  },
  {
    id: "healthcare",
    title: "Healthcare & Senior Citizen Care",
    kicker: "Healthcare",
    summary:
      "Health camps, nutrition, emotional support and assisted living for the elderly of rural Narkhed and beyond.",
    detail: [
      "In line with our vision and mission to serve old age people, the Sanstha runs healthcare support programmes: free health check-up camps, eye and dental camps, medicine distribution, mobile health vans for rural areas, and support for bedridden elders.",
      "Alongside health, we run emotional and social support — day care centres for seniors, weekly social gatherings, hobby clubs in music, yoga and art, inter-generational activities and festival celebrations — plus food and nutrition programmes and home care with assistive devices including walking sticks, wheelchairs and hearing aids.",
    ],
    achievements: [
      "Free health check-up, eye and dental camps with medicine distribution",
      "Day care centres, hobby clubs and inter-generational activities for seniors",
      "Meal distribution, grocery kits, community kitchens and nutrition awareness",
    ],
    impact: [
      { label: "Beneficiaries", value: "Elderly & rural families" },
      { label: "Services", value: "Health, nutrition, home care" },
      { label: "Assistive Devices", value: "Sticks, wheelchairs, hearing aids" },
    ],
    image: health,
    mask: "organic",
  },
  {
    id: "seniors",
    title: "Skill Development & Disability Inclusion",
    kicker: "Skill Development",
    summary:
      "Self-employable skill training for youth, women, rural artisans and physically disabled persons.",
    detail: [
      "Our mission is the social and economic development of physically disabled persons — making them sustainable by providing self-employable skill development training along with health benefits.",
      "We run employment generation training on livelihood development from forest-based natural resources such as forest vegetables and fruit processing, including marketing management.",
    ],
    achievements: [
      "Self-employable skill training for physically disabled persons",
      "Forest-based livelihood training: forest vegetables, fruit processing, marketing",
      "Youth entrepreneurship and rural artisan capability building",
    ],
    impact: [
      { label: "Beneficiaries", value: "Youth, women, artisans" },
      { label: "Themes", value: "Skill, livelihood, inclusion" },
      { label: "Outcome", value: "Sustainable self-employment" },
    ],
    image: seniors,
    mask: "blob",
  },
];

export const beneficiaries = [
  {
    title: "Rural Women",
    body: "Trained for self-employment and organised into SHGs so income stays inside the village.",
  },
  {
    title: "Slum Children",
    body: "Educational material, reading books and clothing distributed continuously to slum children.",
  },
  {
    title: "Farmers",
    body: "Support against fragmented land, rain dependency, price exploitation, debt and climate stress.",
  },
  {
    title: "Senior Citizens",
    body: "Health camps, nutrition, day care, home visits and assistive devices with dignity.",
  },
  {
    title: "Persons with Disabilities",
    body: "Self-employable skill development training combined with health benefits.",
  },
  {
    title: "Landless Labour",
    body: "Alternate livelihood routes and government scheme convergence for stable earnings.",
  },
];

export const majorAssignments = [
  {
    title: "School Support Programs",
    client: "Shakuntalatai Public School, Indarwada (Rithi)",
    duration: "5 years",
    value: "₹5 lakh",
    role: "Education for children",
  },
  {
    title: "Environmental Awareness & Tree Plantation Drive",
    client: "Grampanchayat Bharsingi",
    duration: "1 year",
    value: "₹1 lakh",
    role: "Tree plantation",
  },
  {
    title: "Essential Kit Distribution Program",
    client: "Katol Block",
    duration: "1 year",
    value: "₹1 lakh",
    role: "Tiffin and cloth distribution",
  },
];

export const team = [
  { name: "Bhusaheb Kesharao Potode", role: "Founder / President" },
  { name: "Sau. Jayashri Purushottam Patil", role: "Secretary" },
  { name: "Sudarshan Bhausaheb Potode", role: "Secretary" },
  { name: "Rupali Sudarshan Potode", role: "Chairperson" },
  { name: "Ravindra Digambar Mahalle", role: "Board Member" },
  { name: "Purushottam Shravanji Patil", role: "Board Member" },
  { name: "Nilesh Wamanrao Gotmare", role: "Board Member" },
  { name: "Pravin Sudhakarrao Khandar", role: "Board Member" },
];

export const resourcePersons = [
  { name: "Dr. Swata Tiwari", education: "BHMS", experience: "4 Yrs" },
  { name: "Dr. Hemlata D. Wagh", education: "MSW, Ph.D", experience: "5 Yrs" },
  { name: "Tejsing Jagdale", education: "Ph.D. in Yoga", experience: "5 Yrs" },
  { name: "Adv. Kanchan Dixit", education: "M.A., LLM", experience: "5 Yrs" },
  { name: "Jagruti P. Patil", education: "B.E. Computer Science", experience: "3 Yrs" },
  { name: "Mrs. Ranjana K. Kadu", education: "M.A., Ph.D", experience: "4 Yrs" },
  { name: "Mrs. Bharti Tiwari", education: "MSW, Diploma in Yoga", experience: "7 Yrs" },
  { name: "Sandhya Kale", education: "Diploma in Beauty", experience: "4 Yrs" },
  { name: "Mr. Girish Potode", education: "M.Sc. Agri", experience: "4 Yrs" },
];

export const socialWorkers = [
  { name: "Yogesh Bodkhe", education: "MSW", experience: "3 Yrs" },
  { name: "Divakar Khajone", education: "MSW", experience: "3 Yrs" },
  { name: "Bhagyshri Shiraskar", education: "MSW", experience: "3 Yrs" },
  { name: "Pratiksha Kanbalekar", education: "BSW", experience: "1 Yr" },
  { name: "Monali Kokate", education: "BSW", experience: "1 Yr" },
  { name: "Harshakala Bodkhe", education: "MSW", experience: "1 Yr" },
  { name: "Radhika Gajbhiye", education: "M.Com", experience: "1 Yr" },
  { name: "Nikhil Kalambe", education: "B.A.", experience: "1 Yr" },
];

export const staff = [
  { name: "Mohan Reawatkar", post: "Accountant & Office Admin", education: "B.Com, MSCIT", experience: "3 Yrs" },
  { name: "Manoj Sambhare", post: "Computer Operator", education: "B.Com", experience: "2 Yrs" },
  { name: "Madhuri Lokhande", post: "Computer Operator", education: "M.A.", experience: "1 Yr" },
  { name: "Dipali Dhavde", post: "Computer Operator", education: "MSW", experience: "1 Yr" },
  { name: "Vilas Masram", post: "Office Boy", education: "12th", experience: "2 Yrs" },
];

export const partners = [
  {
    name: "AFC India Limited",
    type: "Empanelled Implementing Partner · Since 22 Apr 2022",
    note: "A Deemed Government Organisation wholly owned by NABARD, commercial banks and EXIM Bank. Jivhala Sanstha is an empanelled Business Associate / Implementing Partner (Ref. AFC/WRO/NAG/2022-23) for agri, social development and awareness assignments.",
  },

  {
    name: "District Agriculture Department, Nagpur",
    type: "Government Department",
    note: "Collaboration on agricultural development and scheme convergence.",
  },
  {
    name: "Grampanchayat Bharsingi",
    type: "Local Government Body",
    note: "Partner on environmental awareness and tree plantation drives.",
  },
  {
    name: "Shakuntalatai Public School, Indarwada",
    type: "Education Partner",
    note: "Five-year school support programme for rural children.",
  },
];

export const financials = {
  netWorth: [
    { year: "2022–23", assets: 470008, liability: 306491, total: 163517 },
    { year: "2023–24", assets: 602686, liability: 306491, total: 296195 },
    { year: "2024–25", assets: 581120, liability: 351491, total: 229629 },
  ],
  netWorthTotal: { assets: 1653814, liability: 964473, total: 689341 },
  income: [
    { year: "2022–23", income: 302299, expenses: 284531, profit: 17768 },
    { year: "2023–24", income: 574463, expenses: 441785, profit: 132678 },
    { year: "2024–25", income: 416071, expenses: 941895, profit: 525824 },
  ],
  turnoverThreeYears: "₹18,18,657",
  averageAnnualTurnover: "₹6,06,219",
  netWorthThreeYears: "₹6,89,341",
};

export const timeline = [
  {
    year: "2010",
    title: "Foundation & Registration",
    body: "Jivhala Bahuddeshiya Samaj Vikas Sanstha registered on 05/10/2010 under MH/998/10/F/26545/NGP at Bharsingi, Narkhed.",
  },
  {
    year: "2019–20",
    title: "Educational Institute Opens",
    body: "Educational institute for boys, girls and small children opened at Bharsingi, Narkhed with personality development training.",
  },
  {
    year: "2021",
    title: "Public School Running",
    body: "Public school for small children, girls and boys runs successfully — a continuing achievement of the Sanstha.",
  },
  {
    year: "2022–25",
    title: "Financial Strength Built",
    body: "Three-year turnover of ₹18,18,657 with a total positive net worth of ₹6,89,341 across FY 2022–23 to 2024–25.",
  },
  {
    year: "2024",
    title: "12A & 80G Secured",
    body: "12A (AACTJ3896RE2024101) and 80G (AACTG3896RF25101) certifications secured, enabling tax-exempt giving.",
  },
  {
    year: "Ongoing",
    title: "AFC India Partnership",
    body: "Empanelled with AFC India for agri project work, social development, social innovation and awareness programmes.",
  },
  {
    year: "Next",
    title: "Skill Centre & Clusters",
    body: "Women livelihood project, skill development training centre, agri-entrepreneurship clusters and village healthcare camps.",
  },
];

export const futureGoals = [
  {
    title: "Launch Women Livelihood Project",
    body: "Skill development training for women self-employment generation — food processing, tailoring, cutting and sewing, agricultural entrepreneurship — with unit establishment through SHG groups or individuals, handholding support for financial assistance and help with marketing management, product branding and promotions.",
    icon: "Sprout",
  },
  {
    title: "Open Skill Training Centre",
    body: "A skill development training centre for the development of youth entrepreneurship and generation of self-employable skills for youth, women and rural artisans.",
    icon: "GraduationCap",
  },
  {
    title: "Agricultural Entrepreneurship & Cluster Development",
    body: "Develop a cluster for rural artisans under government convergence schemes from MSME or MOFPI — survey rural areas, identify needs and raw material availability, develop product value additions and establish a common facility centre with marketing management. DPR will be prepared and proposed to the relevant government department.",
    icon: "Factory",
  },
  {
    title: "Expand Healthcare Camps to Villages",
    body: "Health awareness camps and primary health check-up camps to protect the health of rural women, men, children and old age people in rural and remote areas without better health facilities, plus a medical mobile unit with CSR or government department support.",
    icon: "HeartPulse",
  },
];

export const donationTiers = [
  { amount: 100, label: "Reading kit for one child" },
  { amount: 500, label: "Saplings for a plantation drive" },
  { amount: 1000, label: "Health check-up for an elder" },
  { amount: 5000, label: "Skill training for one woman" },
];

export const galleryImages = [
  { src: plantation, alt: "Villagers planting a sapling together at golden hour", category: "Environment", span: "tall" },
  { src: education, alt: "Rural schoolchildren reading books in a village classroom", category: "Education", span: "normal" },
  { src: women, alt: "Rural women at a tailoring skill training centre", category: "Women", span: "normal" },
  { src: health, alt: "Doctor examining an elderly woman at a free health camp", category: "Healthcare", span: "tall" },
  { src: farmers, alt: "Farmer holding cotton crop in a field at sunrise", category: "Farmers", span: "normal" },
  { src: environment, alt: "Volunteers and children planting saplings along a village road", category: "Environment", span: "normal" },
  { src: kits, alt: "Volunteers distributing school kits to slum children", category: "Child Welfare", span: "tall" },
  { src: seniors, alt: "Volunteer serving a meal to elderly beneficiaries", category: "Healthcare", span: "normal" },
];

export const galleryCategories = ["All", "Environment", "Education", "Women", "Healthcare", "Farmers", "Child Welfare"];

export const heroSlides = [
  {
    image: plantation,
    kicker: "Environment",
    caption: "100 trees planted in Katol City for cleaner air",
  },
  {
    image: education,
    kicker: "Education",
    caption: "A public school running successfully since 2021",
  },
  {
    image: women,
    kicker: "Women Empowerment",
    caption: "Self-employment training for rural women",
  },
  {
    image: health,
    kicker: "Healthcare",
    caption: "Free health camps for rural elders",
  },
  {
    image: farmers,
    kicker: "Farmers",
    caption: "Scheme convergence for small and marginal farmers",
  },
  {
    image: seniors,
    kicker: "Senior Citizens",
    caption: "Care, nutrition and companionship with dignity",
  },
];

export const voices = [
  {
    quote:
      "These beneficiaries — rural women, farmers, landless labour, the elderly and small children — are the social family of Jivhala Sanstha.",
    name: "Bhusaheb Kesharao Potode",
    role: "Founder / President",
  },
  {
    quote:
      "Beyond regular education we give children personality development, yoga and social awareness so they can build a better future.",
    name: "Sau. Jayashri Purushottam Patil",
    role: "Secretary",
  },
  {
    quote:
      "A three-year positive net worth of ₹6,89,341 means every rupee entrusted to us is accounted for and audited.",
    name: "Sudarshan Bhausaheb Potode",
    role: "Secretary",
  },
  {
    quote:
      "We plant trees for awareness — for the protection of trees and pure air, and the health benefit that follows.",
    name: "Ravindra Digambar Mahalle",
    role: "Board Member",
  },
  {
    quote:
      "Understanding farmer problems, then implementing the right government scheme, is how we build lasting change.",
    name: "Mr. Girish Potode",
    role: "Resource Person, M.Sc. Agri",
  },
];

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/gallery", label: "Gallery" },
  { to: "/media", label: "Media" },
  { to: "/volunteer", label: "Volunteer" },
  { to: "/contact", label: "Contact" },
] as const;
