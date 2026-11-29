export type Locale = "en" | "ar";

const en = {
  meta: {
    title: "Mohammad Al Ghareeb — Full Stack Developer",
    description:
      "Full Stack Developer with 4+ years of experience building scalable web applications with Next.js, Nest.js and the MERN stack.",
  },
  nav: {
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    contact: "Contact",
  },
  hero: {
    badge: "Available for new opportunities",
    eyebrow: "Software Engineer · Full Stack Developer",
    name: "Mohammad Al Ghareeb",
    headline: "I build fast, secure and scalable web products.",
    intro:
      "Full stack developer with 4+ years of experience delivering end-to-end web applications with the MERN stack, Next.js and Nest.js for clients in Germany and Syria.",
    primaryCta: "View my work",
    secondaryCta: "Get in touch",
    role: "Full Stack Developer",
    location: "Aleppo, Syria",
    monogram: "MG",
    cardNote: "Clean architecture · Secure APIs · Performance",
    stats: [
      { value: "4+", label: "Years of experience" },
      { value: "+12", label: "Projects delivered" },
      { value: "+5", label: "Teams & companies" },
      { value: "🥉", label: "Bronze — Aleppo Programming Competition" },
    ],
  },
  about: {
    kicker: "Who I am",
    title: "About me",
    paragraphs: [
      "I'm a software engineer and full stack developer with 4+ years of hands-on experience building scalable, high-performance web applications. My core toolkit is the MERN stack, Next.js and Nest.js, and I care deeply about clean architecture and code that stays easy to maintain.",
      "I've worked with international clients in Germany and Syria, leading development end to end — from designing RESTful APIs and secure authentication systems to building the dashboards and interfaces people actually use.",
      "I'm a bronze medalist at the Aleppo Programming Competition and I'm finishing my degree in Informatics Engineering at Aleppo University.",
    ],
    facts: [
      { label: "Location", value: "Aleppo, Syria" },
      { label: "Languages", value: "Arabic (native) · English (B2)" },
      { label: "Focus", value: "Full stack · APIs · Dashboards" },
      { label: "Availability", value: "Full-time · Open to remote" },
    ],
  },
  skills: {
    kicker: "What I work with",
    title: "Skills & tools",
    groups: [
      {
        title: "Languages",
        items: ["TypeScript", "JavaScript", "C++", "Java", "C"],
      },
      {
        title: "Frameworks & services",
        items: ["React", "Next.js", "React Native", "Node.js", "Express.js", "Nest.js"],
      },
      {
        title: "Databases",
        items: ["MongoDB", "PostgreSQL"],
      },
      {
        title: "Tools & platforms",
        items: ["Git", "Docker", "REST APIs"],
      },
      {
        title: "Concepts",
        items: ["OOP", "Data Structures", "JSON", "Clean Architecture", "Multi-role access"],
      },
      {
        title: "Documentation",
        items: ["Requirements documents", "API documentation", "ERD"],
      },
    ],
  },
  experience: {
    kicker: "Where I've worked",
    title: "Experience",
    items: [
      {
        company: "ArachnoTech",
        role: "Frontend Developer",
        type: "Full-time",
        points: [
          "Built responsive, high-performance user interfaces.",
          "Contributed to a large-scale project and maintained a complex codebase.",
          "Collaborated with cross-functional teams to ship features and improvements.",
        ],
      },
      {
        company: "Arab Interface Tech",
        role: "Full Stack Developer",
        type: "Full-time",
        points: [
          "Led end-to-end full stack development with a focus on performance, scalability and maintainability.",
          "Implemented secure authentication and role-based access control for user-specific functionality.",
          "Integrated third-party APIs and services to extend platform capabilities.",
        ],
      },
      {
        company: "Prootech Agency",
        role: "Full Stack Developer",
        type: "Full-time",
        points: [
          "Wrote concise, well-documented code following best practices.",
          "Worked within an agile lifecycle, delivering features on time.",
          "Refactored legacy code and applied clean architecture to improve performance.",
        ],
      },
      {
        company: "Root Agency",
        role: "Full Stack Developer",
        type: "Part-time · Remote",
        points: [
          "Collaborated in an agile environment with cross-functional teams.",
          "Improved code quality and efficiency by fixing critical bugs.",
          "Designed interfaces that improved user experience and retention.",
          "Worked on modular, scalable and easily maintainable code.",
        ],
      },
      {
        company: "Find Your Teacher",
        role: "Full Stack Developer",
        type: "Part-time",
        points: [
          "Built and optimized RESTful APIs with Node.js and Express.js for advanced search and filtering by subject, location and preferences.",
          "Developed the teacher dashboard to create profiles, upload qualifications and offer services.",
          "Built backend support for social features: posts, PDF uploads and student interaction.",
        ],
      },
    ],
  },
  projects: {
    kicker: "Selected work",
    title: "Projects",
    subtitle: "Products I designed, built or shipped end to end — for startups, agencies and European clients.",
    graduation: "Graduation project",
    items: [
      {
        name: "FYT",
        kind: "Backend & dashboard",
        description:
          "A platform that connects students with teachers and institutes, with advanced search, filtering and a full management dashboard.",
        stack: ["Node.js", "Express.js", "Next.js", "MongoDB"],
      },
      {
        name: "Tatwir",
        kind: "Dashboard",
        description:
          "Mobile platform offering architecture courses for students through QR codes — I built the administration dashboard.",
        stack: ["React", "REST APIs"],
      },
      {
        name: "Atmetha",
        kind: "Backend",
        description:
          "Quiz app where students join free and paid quizzes and can create their own, with a complete backend for content and payments flows.",
        stack: ["Node.js", "MongoDB", "REST APIs"],
      },
      {
        name: "Booka",
        kind: "Backend",
        description:
          "Mobile app for booking tables and spots in cafes, with availability logic and reservation management.",
        stack: ["Node.js", "Express.js", "MongoDB"],
      },
      {
        name: "Nazar",
        kind: "Backend & website",
        description:
          "Online eyewear store selling prescription glasses, sunglasses and fashion frames, with a full catalog and storefront.",
        stack: ["Next.js", "Node.js", "MongoDB"],
      },
      {
        name: "Accident Management",
        kind: "Backend & website",
        description:
          "System for a German company to document traffic accidents: incident reports, insurance details and image uploads.",
        stack: ["Nest.js", "PostgreSQL", "REST APIs"],
      },
      {
        name: "Invoices Management",
        kind: "Backend & website",
        description:
          "Invoice platform that simplifies generating, tracking and managing invoices for businesses.",
        stack: ["Node.js", "PostgreSQL", "Next.js"],
      },
      {
        name: "Massage Booking",
        kind: "Backend",
        description:
          "Booking backend for a German massage company: appointments, available time slots and secure PayPal payments.",
        stack: ["Node.js", "PayPal", "MongoDB"],
      },
      {
        name: "Clothing Tracking System",
        kind: "Full stack",
        description:
          "Solution for managing the lifecycle and logistics of clothing items, with inventory tracking, shipment updates, user roles and dashboards for users and admins.",
        stack: ["React", "Node.js", "PostgreSQL"],
      },
      {
        name: "Cliniva",
        kind: "Full stack",
        description:
          "Enterprise platform connecting clinics and companies: booking, case tracking and data management with multi-role security.",
        stack: ["Next.js", "Nest.js", "PostgreSQL"],
      },
      {
        name: "Health Hub",
        kind: "Full stack",
        description:
          "Scalable healthcare platform connecting patients, clinics and companies, with appointment scheduling, medical history, dashboards and third-party integrations.",
        stack: ["Next.js", "Node.js", "MongoDB", "Auth"],
      },
      {
        name: "Sakani",
        kind: "University housing platform",
        description:
          "University housing platform on a microservices architecture. I built the auth service (Node.js + JWT RS256), the payment service with idempotent transactions and a digital wallet, and the Next.js admin dashboard for admissions, bulk room allocation and housing lifecycle tracking.",
        stack: ["Microservices", "Nest.js", "Next.js", "JWT", "API Gateway"],
        graduation: true,
      },
    ],
  },
  education: {
    kicker: "Background",
    title: "Education & achievements",
    degree: {
      title: "BSc in Informatics Engineering",
      org: "Aleppo University — Faculty of Informatics Engineering",
      meta: "Graduated 2026",
    },
    award: {
      title: "Bronze Medal — Aleppo Programming Competition",
      org: "Aleppo, Syria",
      meta: "2026 – 2027 season",
    },
    languages: {
      title: "Languages",
      items: [
        { label: "Arabic", value: "Native" },
        { label: "English", value: "B2" },
      ],
    },
  },
  contact: {
    kicker: "Let's build something",
    title: "Get in touch",
    subtitle:
      "Have a product to build or a team that needs a full stack developer? I'm one message away.",
    emailLabel: "Email me",
    phoneLabel: "Call me",
    socialsLabel: "Find me online",
    socials: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/mohammad-al-ghareeb-3b5351232/",
      },
      { label: "GitHub", href: "https://github.com/Mohammad-Al-Ghareeb" },
      {
        label: "Codeforces",
        href: "https://codeforces.com/profile/MohammadAlGhareeb",
      },
      { label: "ICPC", href: "https://icpc.global/ICPCID/ABEPQS272LAM" },
    ],
  },
  footer: {
    tagline: "Designed and built with care.",
    built: "Built with Next.js, Tailwind CSS and Framer Motion.",
    rights: "All rights reserved.",
  },
};

const ar: typeof en = {
  meta: {
    title: "محمد الغريب — مطوّر فول ستاك",
    description:
      "مطوّر فول ستاك بخبرة تتجاوز 4 سنوات في بناء تطبيقات ويب قابلة للتوسّع باستخدام Next.js وNest.js وMERN.",
  },
  nav: {
    about: "نبذة",
    skills: "المهارات",
    experience: "الخبرات",
    projects: "المشاريع",
    education: "التعليم",
    contact: "التواصل",
  },
  hero: {
    badge: "متاح لفرص عمل جديدة",
    eyebrow: "مهندس برمجيات · مطوّر فول ستاك",
    name: "محمد الغريب",
    headline: "أبني تطبيقات ويب سريعة وآمنة وقابلة للتوسّع.",
    intro:
      "مطوّر فول ستاك بخبرة تتجاوز 4 سنوات في تسليم تطبيقات ويب متكاملة باستخدام MERN وNext.js وNest.js لعملاء في ألمانيا وسوريا.",
    primaryCta: "استعرض أعمالي",
    secondaryCta: "تواصل معي",
    role: "مطوّر فول ستاك",
    location: "حلب، سوريا",
    monogram: "م.غ",
    cardNote: "بنية نظيفة · واجهات آمنة · أداء عالٍ",
    stats: [
      { value: "+4", label: "سنوات خبرة" },
      { value: "+12", label: "مشروعاً منجزاً" },
      { value: "+5", label: "فرق وشركات" },
      { value: "🥉", label: "برونزية مسابقة حلب للبرمجة" },
    ],
  },
  about: {
    kicker: "من أنا",
    title: "نبذة عني",
    paragraphs: [
      "أنا مهندس برمجيات ومطوّر فول ستاك أمتلك أكثر من 4 سنوات خبرة عملية في بناء تطبيقات ويب قابلة للتوسّع وعالية الأداء. أدواتي الأساسية هي MERN وNext.js وNest.js، ويهمني أن يكون الكود نظيف البنية وسهل الصيانة على المدى الطويل.",
      "عملت مع عملاء دوليين في ألمانيا وسوريا، وقُدت التطوير من البداية إلى النهاية: من تصميم واجهات RESTful API وأنظمة مصادقة آمنة، إلى بناء لوحات التحكم والواجهات التي يستخدمها الناس فعلاً.",
      "حصلت على الميدالية البرونزية في مسابقة حلب للبرمجة، وأنا الآن أُكمل دراستي في هندسة المعلوماتية في جامعة حلب.",
    ],
    facts: [
      { label: "الموقع", value: "حلب، سوريا" },
      { label: "اللغات", value: "العربية (أم) · الإنجليزية B2" },
      { label: "التخصص", value: "فول ستاك · APIs · لوحات تحكم" },
      { label: "التفرّغ", value: "دوام كامل · عمل عن بُعد" },
    ],
  },
  skills: {
    kicker: "ما أعمل به",
    title: "المهارات والأدوات",
    groups: [
      {
        title: "لغات البرمجة",
        items: ["TypeScript", "JavaScript", "C++", "Java", "C"],
      },
      {
        title: "الأُطُر والخدمات",
        items: ["React", "Next.js", "React Native", "Node.js", "Express.js", "Nest.js"],
      },
      {
        title: "قواعد البيانات",
        items: ["MongoDB", "PostgreSQL"],
      },
      {
        title: "الأدوات والمنصّات",
        items: ["Git", "Docker", "REST APIs"],
      },
      {
        title: "المفاهيم",
        items: ["OOP", "هياكل البيانات", "JSON", "بنية نظيفة", "صلاحيات متعددة الأدوار"],
      },
      {
        title: "التوثيق",
        items: ["مستندات المتطلبات", "توثيق الـ API", "مخططات ERD"],
      },
    ],
  },
  experience: {
    kicker: "أين عملت",
    title: "الخبرات العملية",
    items: [
      {
        company: "ArachnoTech",
        role: "مطوّر واجهات أمامية",
        type: "دوام كامل",
        points: [
          "بناء واجهات مستخدم متجاوبة وعالية الأداء.",
          "المساهمة في مشروع ضخم وصيانة قاعدة كود معقّدة.",
          "التعاون مع فرق متعددة التخصصات لتسليم الميزات والتحسينات.",
        ],
      },
      {
        company: "Arab Interface Tech",
        role: "مطوّر فول ستاك",
        type: "دوام كامل",
        points: [
          "قيادة تطوير تطبيقات فول ستاك من البداية إلى النهاية مع التركيز على الأداء والتوسّع وسهولة الصيانة.",
          "تنفيذ أنظمة مصادقة آمنة وصلاحيات مبنية على الأدوار لحماية البيانات وتخصيص الوظائف.",
          "دمج واجهات وخدمات خارجية لتوسيع قدرات المنصة وتحسين تجربة المستخدم.",
        ],
      },
      {
        company: "Prootech Agency",
        role: "مطوّر فول ستاك",
        type: "دوام كامل",
        points: [
          "كتابة كود واضح وموثّق يتبع أفضل الممارسات.",
          "العمل ضمن دورة تطوير أجايل وتسليم الميزات في وقتها.",
          "إعادة هيكلة الكود القديم وتطبيق البنية النظيفة لتحسين الأداء.",
        ],
      },
      {
        company: "Root Agency",
        role: "مطوّر فول ستاك",
        type: "دوام جزئي · عن بُعد",
        points: [
          "التعاون في بيئة أجايل مع فرق متعددة التخصصات.",
          "تحسين جودة الكود وكفاءته عبر إصلاح الأخطاء الحرجة.",
          "تصميم واجهات رفعت تجربة المستخدم ومعدّل بقائه.",
          "العمل على كود معياري وقابل للتوسّع وسهل الصيانة.",
        ],
      },
      {
        company: "Find Your Teacher",
        role: "مطوّر فول ستاك",
        type: "دوام جزئي",
        points: [
          "بناء وتحسين واجهات RESTful API باستخدام Node.js وExpress.js لدعم البحث والتصفية المتقدمة حسب المادة والموقع والتفضيلات.",
          "تطوير لوحة المعلّم لإنشاء الملف الشخصي ورفع المؤهلات وتقديم الخدمات.",
          "تطوير دعم باك إند للميزات الاجتماعية: المنشورات، رفع ملفات PDF، والتفاعل مع الطلاب.",
        ],
      },
    ],
  },
  projects: {
    kicker: "أعمال مختارة",
    title: "المشاريع",
    subtitle: "منتجات صمّمتها أو طوّرتها أو سلّمتها من البداية إلى النهاية — لشركات ناشئة ووكالات وعملاء في أوروبا.",
    graduation: "مشروع التخرج",
    items: [
      {
        name: "FYT",
        kind: "باك إند ولوحة تحكم",
        description:
          "منصة تربط الطلاب بالمعلّمين والمعاهد، مع بحث وتصفية متقدمة ولوحة تحكم كاملة لإدارة المحتوى والمستخدمين.",
        stack: ["Node.js", "Express.js", "Next.js", "MongoDB"],
      },
      {
        name: "Tatwir",
        kind: "لوحة تحكم",
        description:
          "منصة موبايل تقدّم دورات معمارية للطلاب عبر رموز QR — طوّرت لوحة التحكم الخاصة بها.",
        stack: ["React", "REST APIs"],
      },
      {
        name: "Atmetha",
        kind: "باك إند",
        description:
          "تطبيق اختبارات يتيح للطلاب الاشتراك في اختبارات مجانية ومدفوعة وإنشاء اختباراتهم الخاصة، مع باك إند كامل للمحتوى والاشتراكات.",
        stack: ["Node.js", "MongoDB", "REST APIs"],
      },
      {
        name: "Booka",
        kind: "باك إند",
        description:
          "تطبيق لحجز الطاولات والأماكن في المقاهي، مع منطق توفّر الأوقات وإدارة الحجوزات.",
        stack: ["Node.js", "Express.js", "MongoDB"],
      },
      {
        name: "Nazar",
        kind: "باك إند وموقع",
        description:
          "متجر إلكتروني متخصص في بيع النظارات: طبية وشمسية وإطارات عصرية، مع كتالوج كامل وواجهة شراء.",
        stack: ["Next.js", "Node.js", "MongoDB"],
      },
      {
        name: "Accident Management",
        kind: "باك إند وموقع",
        description:
          "نظام لشركة ألمانية لتوثيق حوادث المرور وإدارتها: تقارير الحوادث، تفاصيل التأمين، ورفع الصور.",
        stack: ["Nest.js", "PostgreSQL", "REST APIs"],
      },
      {
        name: "Invoices Management",
        kind: "باك إند وموقع",
        description:
          "نظام لإدارة الفواتير يبسّط إنشاء الفواتير وتتبّعها وإدارتها للشركات، مع باك إند وواجهة استخدام سهلة.",
        stack: ["Node.js", "PostgreSQL", "Next.js"],
      },
      {
        name: "Massage Booking",
        kind: "باك إند",
        description:
          "باك إند لنظام حجز جلسات مساج لشركة ألمانية: المواعيد، الأوقات المتاحة، والدفع الآمن عبر PayPal.",
        stack: ["Node.js", "PayPal", "MongoDB"],
      },
      {
        name: "Clothing Tracking System",
        kind: "نظام متكامل",
        description:
          "حل لإدارة دورة حياة الملابس ولوجستياتها: تتبّع المخزون، تحديثات الشحنات، أدوار المستخدمين، ولوحات تحكم للمستخدمين والإداريين.",
        stack: ["React", "Node.js", "PostgreSQL"],
      },
      {
        name: "Cliniva",
        kind: "نظام متكامل",
        description:
          "منصة مؤسسية تربط العيادات بالشركات: حجز المواعيد، تتبّع الحالات، وإدارة البيانات بأمان وصلاحيات متعددة.",
        stack: ["Next.js", "Nest.js", "PostgreSQL"],
      },
      {
        name: "Health Hub",
        kind: "نظام متكامل",
        description:
          "منصة صحية قابلة للتوسّع تربط المرضى والعيادات والشركات، مع جدولة المواعيد وتتبّع الحالات والسجل الطبي ولوحات تحكم وتكاملات خارجية.",
        stack: ["Next.js", "Node.js", "MongoDB", "Auth"],
      },
      {
        name: "Sakani",
        kind: "منصة سكن جامعي",
        description:
          "منصة سكن جامعي مبنية على معمارية الخدمات المصغّرة. طوّرت خدمة المصادقة (Node.js + JWT RS256)، وخدمة الدفع بمعاملات idempotent ومحفظة رقمية، ولوحة تحكم Next.js للقبول متعدد الخطوات وتوزيع الغرف الجماعي وتتبّع دورة حياة السكن.",
        stack: ["Microservices", "Nest.js", "Next.js", "JWT", "API Gateway"],
        graduation: true,
      },
    ],
  },
  education: {
    kicker: "الخلفية",
    title: "التعليم والإنجازات",
    degree: {
      title: "بكالوريوس في هندسة المعلوماتية",
      org: "جامعة حلب — كلية الهندسة المعلوماتية",
      meta: "تخرّج 2026",
    },
    award: {
      title: "الميدالية البرونزية — مسابقة حلب للبرمجة",
      org: "حلب، سوريا",
      meta: "موسم 2026 – 2027",
    },
    languages: {
      title: "اللغات",
      items: [
        { label: "العربية", value: "اللغة الأم" },
        { label: "الإنجليزية", value: "B2" },
      ],
    },
  },
  contact: {
    kicker: "لنبنِ شيئاً معاً",
    title: "تواصل معي",
    subtitle: "لديك منتج تريد بناءه أو فريق يحتاج مطوّر فول ستاك؟ أنا على بُعد رسالة واحدة.",
    emailLabel: "أرسل بريداً",
    phoneLabel: "اتصل بي",
    socialsLabel: "تجدني هنا",
    socials: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/mohammad-al-ghareeb-3b5351232/",
      },
      { label: "GitHub", href: "https://github.com/Mohammad-Al-Ghareeb" },
      {
        label: "Codeforces",
        href: "https://codeforces.com/profile/MohammadAlGhareeb",
      },
      { label: "ICPC", href: "https://icpc.global/ICPCID/ABEPQS272LAM" },
    ],
  },
  footer: {
    tagline: "مصمّم ومبني بعناية.",
    built: "مبني بـ Next.js وTailwind CSS وFramer Motion.",
    rights: "جميع الحقوق محفوظة.",
  },
};

export const content = { en, ar };
export type SiteContent = typeof en;

export const profile = {
  email: "mhmdaghryba@gmail.com",
  phone: "+963954052578",
  phoneLabel: "+963 954 05 2578",
  github: "https://github.com/Mohammad-Al-Ghareeb",
};

export const marqueeItems = [
  "TypeScript",
  "Next.js",
  "React",
  "Nest.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "React Native",
  "Docker",
  "REST APIs",
  "Microservices",
  "JWT",
  "Clean Architecture",
];
