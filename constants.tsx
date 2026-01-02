
import { SiteContent } from './types';

export const FB_LINK = "https://www.facebook.com/profile.php?viewas=&id=61558095912382&show_switched_toast=false&show_switched_tooltip=false&is_tour_dismissed=false&is_tour_completed=false&show_podcast_settings=false&show_community_review_changes=false&should_open_composer=false&badge_type=NEW_MEMBER&show_community_rollback_toast=false&show_community_rollback=false&show_follower_visibility_disclosure=false&bypass_exit_warning=true&locale=ar_AR";

export const DEFAULT_CONTENT: SiteContent = {
  nav: {
    home: "الرئيسية",
    about: "من أنا",
    services: "خدماتي",
    portfolio: "الأعمال",
    contact: "تواصل معي"
  },
  hero: {
    greeting: "مرحباً، أنا",
    name: "محمد نصر",
    title: "مبرمج مواقع محترف أقدّم حلول ويب حديثة وقابلة للتوسع",
    description: "أقوم ببناء تجارب رقمية متطورة تجمع بين الأداء العالي والتصميم العصري المبتكر.",
    cta: "ابدأ مشروعك الآن"
  },
  about: {
    title: "من أنا",
    description: "أنا محمد نصر، مبرمج مواقع متخصص في تحويل الأفكار إلى واقع رقمي ملموس. أركز على تقديم كود نظيف، أداء سريع، وتجربة مستخدم فريدة تهدف لنمو أعمالك."
  },
  servicesTitle: "الخدمات المهنية",
  services: [
    {
      id: 1,
      title: "تصميم مواقع احترافية",
      description: "تصميم واجهات عصرية وجذابة تتوافق مع هوية مشروعك وتجذب عملائك.",
      icon: "Layers"
    },
    {
      id: 2,
      title: "تطوير Frontend & Backend",
      description: "بناء تطبيقات ويب متكاملة، سريعة، وآمنة باستخدام أحدث التقنيات العالمية.",
      icon: "Code"
    },
    {
      id: 3,
      title: "تحسين الأداء وسرعة المواقع",
      description: "تحويل المواقع البطيئة إلى تجارب تصفح فائقة السرعة تزيد من رضا المستخدم.",
      icon: "Zap"
    },
    {
      id: 4,
      title: "تهيئة المواقع لمحركات البحث (SEO)",
      description: "تحسين هيكلية موقعك لضمان ظهور أفضل في نتائج البحث وجذب الزوار.",
      icon: "Search"
    }
  ],
  portfolioTitle: "أبرز الأعمال",
  portfolioComingSoon: "سيتم إضافة الأعمال والمشاريع قريباً. أنا حالياً أعمل على مشاريع مثيرة سأشاركها معكم هنا.",
  whyChooseMeTitle: "لماذا تختارني؟",
  whyChooseMeItems: [
    {
      id: 1,
      title: "جودة الكود",
      description: "ألتزم بأعلى معايير البرمجة لضمان موقع سهل الصيانة والتطوير مستقبلاً.",
      icon: "CheckCircle"
    },
    {
      id: 2,
      title: "الالتزام",
      description: "احترام المواعيد النهائية هو جزء أساسي من هويتي المهنية.",
      icon: "Clock"
    },
    {
      id: 3,
      title: "قابلية التطوير",
      description: "أبني مواقعك لتنمو مع نمو مشروعك، دون الحاجة لإعادة بنائها من الصفر.",
      icon: "TrendingUp"
    },
    {
      id: 4,
      title: "دعم مستمر",
      description: "علاقتي معك لا تنتهي بتسليم الموقع، بل أوفر دعماً تقنياً مستمراً.",
      icon: "ShieldCheck"
    }
  ],
  contactTitle: "لنبدأ العمل معاً",
  contactSubtitle: "أنا مستعد لمساعدتك في تطوير عملك وتحويل أفكارك إلى حقيقة رقمية واحترافية.",
  contactEmail: "mohamednasr127354@gmail.com",
  contactEmailLabel: "البريد الإلكتروني",
  formLabels: {
    name: "اسمك",
    subject: "الموضوع",
    message: "رسالتك",
    button: "إرسال عبر فيسبوك",
    messengerNote: "النقر على الإرسال سيحولك إلى مسنجر فيسبوك مباشرة للتواصل الفوري."
  }
};

export const COMMON_LANGUAGES = [
  { code: 'ar', name: 'العربية' },
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'de', name: 'Deutsch' },
  { code: 'it', name: 'Italiano' },
  { code: 'zh', name: '中文' },
  { code: 'ru', name: 'Русский' },
  { code: 'ja', name: '日本語' },
  { code: 'tr', name: 'Türkçe' },
];
