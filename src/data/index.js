// ============================================
// PORTFOLIO DATA — All content in one place
// ============================================

export const personal = {
  name: "Alex Carter",
  title: "Senior Software Engineer",
  title: "Mobile Application Developer",
  tagline: "Mobile-first engineer building native-feel, cross-platform apps.",
  bio: "I design and ship mobile applications for iOS and Android — React Native, Expo, and native integrations with App Store-quality polish.",
  location: "San Francisco, CA",
  email: "hello@alexcarter.dev",
  github: "https://github.com/alexcarter",
  linkedin: "https://linkedin.com/in/alexcarter",
  twitter: "https://twitter.com/alexcarter",
  available: true,
  resumeUrl: "/resume.pdf",
};

export const skills = {
  mobile: ["React Native", "Expo", "TypeScript", "Swift (iOS)", "Kotlin (Android)", "Flutter"],
  nativeAPIs: ["HealthKit", "Google Fit", "Push Notifications", "In-App Purchases"],
  tools: ["Git", "GitHub", "Fastlane", "Figma", "Firebase", "CI/CD", "Jest"],
};

export const experience = [
  {
    id: 1,
    role: "Senior Software Engineer",
    company: "Stripe",
    period: "2022 – Present",
    location: "San Francisco, CA",
    description: "Led development of core payment infrastructure serving 50M+ transactions daily. Architected microservices handling $2B+ in annual payment volume.",
    achievements: [
      "Reduced API response time by 40% through caching architecture",
      "Led team of 8 engineers across 3 time zones",
      "Shipped React Native app with 4.8★ rating on App Store",
    ],
    tech: ["React", "Node.js", "TypeScript", "PostgreSQL", "Redis"],
  },
  {
    id: 2,
    role: "Full Stack Engineer",
    company: "Vercel",
    period: "2020 – 2022",
    location: "Remote",
    description: "Built developer tooling and dashboard features used by 1M+ developers worldwide. Contributed to Next.js core and edge runtime.",
    achievements: [
      "Shipped 12 major features affecting 1M+ users",
      "Improved build performance by 60% for monorepos",
      "Open-source contributions with 2k+ GitHub stars",
    ],
    tech: ["Next.js", "React", "Go", "PostgreSQL", "Vercel Edge"],
  },
  {
    id: 3,
    role: "Frontend Engineer",
    company: "Linear",
    period: "2019 – 2020",
    location: "San Francisco, CA",
    description: "Core contributor to Linear's project management platform. Built real-time collaboration features and performance-critical UI components.",
    achievements: [
      "Built real-time sync engine for 10k concurrent users",
      "Reduced bundle size by 35% through code splitting",
      "Implemented keyboard-first navigation system",
    ],
    tech: ["React", "TypeScript", "GraphQL", "WebSockets"],
  },
  {
    id: 4,
    role: "Software Engineer",
    company: "Shopify",
    period: "2017 – 2019",
    location: "Ottawa, Canada",
    description: "Developed merchant-facing tools and checkout experiences. Worked on platform APIs and Polaris design system.",
    achievements: [
      "Contributed to Polaris design system (10k+ GitHub stars)",
      "Built checkout customization tools used by 500k merchants",
      "Mentored 4 junior engineers",
    ],
    tech: ["React", "Ruby on Rails", "GraphQL", "MySQL"],
  },
];

export const projects = [
  {
    id: 1,
    title: "NativeKit",
    category: "mobile",
    tagline: "Cross-platform fitness tracker",
    description: "A premium fitness tracking app built with React Native featuring AI coaching, workout planning, and HealthKit/Google Fit integrations.",
    image: null,
    gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    tech: ["React Native", "Expo", "TypeScript", "HealthKit", "Google Fit"],
    github: "https://github.com/alexcarter/nativekit",
    demo: "https://apps.apple.com/nativekit",
    metrics: ["50k downloads", "4.8★ App Store", "87% DAU"],
    challenges: "Seamless HealthKit/Google Fit integration across OS versions.",
    solution: "Abstraction layer with platform-specific adapters and graceful fallbacks.",
    featured: true,
  },
  {
    id: 2,
    title: "FitCoach",
    category: "mobile",
    tagline: "Personalized coaching on your phone",
    description: "An AI-powered coaching app that adapts workouts and nutrition plans to user progress, offline support, and background tracking.",
    image: null,
    gradient: "linear-gradient(135deg, #36d1dc 0%, #5b86e5 100%)",
    tech: ["React Native", "TypeScript", "SQLite", "Background Tasks", "Push Notifications"],
    github: "https://github.com/alexcarter/fitcoach",
    demo: "https://play.google.com/fitcoach",
    metrics: ["30k installs", "4.7★ Play Store", "Offline-first sync"],
    challenges: "Reliable background tracking and efficient battery usage across devices.",
    solution: "Optimized background tasks and minimal sensor polling with native bridges.",
    featured: true,
  },
  {
    id: 3,
    title: "ShopNative",
    category: "mobile",
    tagline: "High-conversion mobile storefront",
    description: "An e-commerce mobile app with fast, native-feel navigation, one-tap checkout, and deep analytics for conversion optimization.",
    image: null,
    gradient: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
    tech: ["React Native", "Stripe", "Fastlane", "Analytics"],
    github: "https://github.com/alexcarter/shopnative",
    demo: "https://apps.apple.com/shopnative",
    metrics: ["70k downloads", "2x conversion rate"],
    challenges: "Optimising checkout flow for mobile to reduce abandonment.",
    solution: "Progressive checkout flow with native payment integrations and A/B-tested UX.",
    featured: false,
  },
];

export const services = [
  {
    icon: "📱",
    title: "Mobile App Development",
    description: "End-to-end mobile development: React Native / Expo apps with native integrations and production-ready releases.",
    highlights: ["React Native / Expo", "TypeScript", "Native Modules", "App Store & Play Store"],
  },
  {
    icon: "⚡",
    title: "Mobile Performance",
    description: "CPU & memory optimizations, smooth animations, and battery-friendly background processing for real-world devices.",
    highlights: ["Profiling & Optimization", "Native performance tuning", "Lazy-loading & Code-splitting", "Efficient background tasks"],
  },
  {
    icon: "🔌",
    title: "Platform Integrations",
    description: "Integrations with native APIs: HealthKit, Google Fit, Push Notifications, In-App Purchases, and third-party SDKs.",
    highlights: ["HealthKit / Google Fit", "Push & Notifications", "IAP / Subscriptions", "Deep Linking"],
  },
  {
    icon: "🚀",
    title: "Release & CI",
    description: "App Store and Play Store releases, CI/CD with Fastlane, beta distribution, and monitoring to keep apps healthy in production.",
    highlights: ["Fastlane", "CI/CD", "Crash Reporting", "Beta Distribution"],
  },
  {
    icon: "🎨",
    title: "Mobile UI Engineering",
    description: "Design-to-code for mobile: responsive layouts, component libraries, and accessibility for touch-first experiences.",
    highlights: ["Design Systems", "Touch-first UX", "Accessibility", "Animation & Motion"],
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "CTO, NovaTech",
    avatar: "SC",
    gradient: "linear-gradient(135deg, #667eea, #764ba2)",
    quote: "Alex delivered exceptional work that exceeded every expectation. The architecture decisions were exactly what we needed to scale to millions of users. Highly recommend for any serious engineering work.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Williams",
    role: "Founder, BuildFast",
    avatar: "MW",
    gradient: "linear-gradient(135deg, #f093fb, #f5576c)",
    quote: "Working with Alex transformed our product. The attention to performance and user experience was remarkable. Our conversion rate increased 34% after the redesign. Brilliant engineer.",
    rating: 5,
  },
  {
    id: 3,
    name: "Priya Patel",
    role: "VP Engineering, Scaleup",
    avatar: "PP",
    gradient: "linear-gradient(135deg, #4facfe, #00f2fe)",
    quote: "Alex's full stack expertise is rare. They handled everything from database optimization to pixel-perfect animations without missing a beat. The codebase is clean and the team loved it.",
    rating: 5,
  },
  {
    id: 4,
    name: "David Kim",
    role: "Lead Designer, Figma",
    avatar: "DK",
    gradient: "linear-gradient(135deg, #43e97b, #38f9d7)",
    quote: "As a designer, I've worked with many engineers who struggle to translate designs accurately. Alex bridges that gap perfectly — every pixel, every animation, exactly as designed. A true unicorn.",
    rating: 5,
  },
];

export const timeline = [
  { year: "2017", event: "Started as a Software Engineer at Shopify" },
  { year: "2018", event: "Contributed to Polaris open-source design system" },
  { year: "2019", event: "Joined Linear, built real-time collaboration" },
  { year: "2020", event: "Moved to Vercel, shipped features for 1M+ devs" },
  { year: "2021", event: "Open-source projects hit 10k+ combined GitHub stars" },
  { year: "2022", event: "Promoted to Senior Engineer at Stripe" },
  { year: "2023", event: "Led team delivering $2B+ payment infrastructure" },
  { year: "2024", event: "Available for new challenges" },
];
