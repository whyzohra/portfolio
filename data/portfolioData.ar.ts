import type {
  Achievement,
  ArchiveProject,
  Certification,
  Education,
  EngineeringProject,
  Experience,
  LeadershipRole,
  NoteArticle,
  SkillCategory,
} from '@/types/portfolio';

export { withBasePath } from './portfolioData';

export const SITE_CONFIG = {
  name: 'زهرة أحمد',
  title: 'زهرة أحمد | مهندسة برمجيات',
  description:
    'زهرة أحمد مهندسة برمجيات متخصصة في هندسة الخلفية والأنظمة الموزعة والبنية السحابية والذكاء الاصطناعي والأمن السيبراني.',
  location: 'جدة، المملكة العربية السعودية',
  timezone: 'Asia/Riyadh',
  email: 'whyzohra@gmail.com',
  github: 'https://github.com/whyzohra',
  linkedin: 'https://www.linkedin.com/in/zohra-ahmad/',
  url: 'http://localhost:3000',
  portrait: '/images/zohra-ahmad.jpeg' as string | undefined,
} as const;

export const PERSONAL_INFO = {
  name: 'زهرة أحمد',
  taglineEngineer: 'مهندسة برمجيات',
  taglineEngineerShort:
    'مهندسة برمجيات • هندسة الخلفية • الأنظمة الموزعة • السحابة • الذكاء الاصطناعي • الأمن السيبراني',
  positioning:
    'مهندسة برمجيات متخصصة في هندسة الخلفية والأنظمة الموزعة والبنية السحابية والذكاء الاصطناعي والأمن السيبراني — أبني أنظمة إنتاجية موثوقة قابلة للتوسع تحل مشاكل حقيقية.',
  location: SITE_CONFIG.location,
  email: SITE_CONFIG.email,
  github: SITE_CONFIG.github,
  linkedin: SITE_CONFIG.linkedin,
};

export const EDUCATION: Education[] = [
  {
    degree: 'EXECUTIVE MASTER IN CYBERSECURITY',
    institution: 'King Abdulaziz University',
    period: '2026–الحاضر',
    grade: 'قيد التقدم',
    details:
      'الأمن السيبراني، ومخاطر الرقمنة، والأنظمة الآمنة، والحوكمة، وممارسات الأمان التطبيقية.',
  },
  {
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    institution: 'Indian Institute of Information Technology, Sonepat',
    period: 'تخرجت يوليو 2026',
    grade: 'المعدل التراكمي: 7.9/10',
    details:
      'مقررات ذات صلة: البرمجة كائنية التوجه، هياكل البيانات والخوارزميات، أنظمة إدارة قواعد البيانات، شبكات الحاسوب، هندسة البرمجيات',
  },
];

export const EXPERIENCE: Experience[] = [
  {
    id: 'unikit',
    role: 'برنامج تدريب يونيكيت (UNIKIT)',
    program: 'برنامج تدريب يونيكيت (UNIKIT)',
    organization: 'UNIKIT',
    affiliation:
      'أُطلق برنامج يونيكيت بواسطة وادي جدة، ذراع الاستثمار لجامعة الملك عبد العزيز.',
    period: 'الحاضر',
    dates: 'الحاضر',
    location: 'جدة، المملكة العربية السعودية',
    primary: true,
    summary: 'ساهمت في تطوير منصة التجارة الإلكترونية لمنتجات جامعة الملك عبدالعزيز عبر بناء واجهة متجر مخصصة، وتصميم البنية الخلفية، وتنفيذ تدفقات قواعد البيانات. شمل العمل المصادقة عبر Google OAuth والتحكم في الوصول حسب الأدوار للعملاء والموظفين والمسؤولين، إلى جانب دعم ترحيل المنصة وتقييم خيارات البنية السحابية.',
    description: 'ساهمت في تطوير منصة التجارة الإلكترونية لمنتجات جامعة الملك عبدالعزيز عبر بناء واجهة متجر مخصصة، وتصميم البنية الخلفية، وتنفيذ تدفقات قواعد البيانات. شمل العمل المصادقة عبر Google OAuth والتحكم في الوصول حسب الأدوار للعملاء والموظفين والمسؤولين، إلى جانب دعم ترحيل المنصة وتقييم خيارات البنية السحابية.',
    responsibilities: ['تطوير واجهة متجر مخصصة وبنية خلفية لمنصة منتجات جامعة الملك عبدالعزيز، بما يشمل تدفقات قواعد البيانات.', 'تنفيذ المصادقة عبر Google OAuth والتحكم في الوصول حسب أدوار العملاء والموظفين والمسؤولين.', 'المساهمة في ترحيل المنصة وتقييم خيارات البنية السحابية.'],
    focus: ['تطوير واجهة متجر مخصصة وبنية خلفية لمنصة منتجات جامعة الملك عبدالعزيز، بما يشمل تدفقات قواعد البيانات.', 'تنفيذ المصادقة عبر Google OAuth والتحكم في الوصول حسب أدوار العملاء والموظفين والمسؤولين.', 'المساهمة في ترحيل المنصة وتقييم خيارات البنية السحابية.'],
  },
  {
    id: '90ways',
    role: 'مهندسة تطوير برمجيات',
    organization: '90ways',
    period: 'فبراير – يوليو 2026',
    dates: 'فبراير – يوليو 2026',
    location: 'المملكة العربية السعودية',
    primary: false,
    summary:
      'تطوير REST APIs للخلفية لنظام CRM لخدمة العميل شركة الخزف الفرسان (Al Forsan Ceramics) عبر 90ways، مع تحسين SQL وسير عمل هندسي بمساعدة الذكاء الاصطناعي.',
    description:
      'تطوير REST APIs للخلفية لنظام CRM لخدمة العميل شركة الخزف الفرسان (Al Forsan Ceramics) عبر 90ways، مع تحسين SQL وسير عمل هندسي بمساعدة الذكاء الاصطناعي.',
    responsibilities: [
      'طورت أكثر من 10 REST APIs للخلفية بـ Java و Python و Spring Boot لنظام CRM يخدم عميل الشركة (شركة الخزف الفرسان - Al Forsan Ceramics) عبر 90ways ويعالج أكثر من 1,000 طلب.',
      'حسّنت استعلامات SQL على MySQL/PostgreSQL، مما خفّض زمن الاستجابة بنسبة 30% عبر الفهرسة وضبط الاستعلامات.',
      'استخدمت أدوات برمجة بالذكاء الاصطناعي بما فيها Claude و Codex و Gemini عبر التطوير والاختبار، مما قلّص وقت التطوير بنسبة 25%.',
    ],
    focus: [
      'طورت أكثر من 10 REST APIs للخلفية بـ Java و Python و Spring Boot لنظام CRM يخدم عميل الشركة (شركة الخزف الفرسان - Al Forsan Ceramics) عبر 90ways ويعالج أكثر من 1,000 طلب.',
      'حسّنت استعلامات SQL على MySQL/PostgreSQL، مما خفّض زمن الاستجابة بنسبة 30% عبر الفهرسة وضبط الاستعلامات.',
      'استخدمت أدوات برمجة بالذكاء الاصطناعي بما فيها Claude و Codex و Gemini عبر التطوير والاختبار، مما قلّص وقت التطوير بنسبة 25%.',
    ],
  },
  {
    id: 'amazon',
    role: 'مهندسة تطوير برمجيات متدربة',
    organization: 'Amazon',
    period: 'يوليو 2025 – ديسمبر 2025',
    location: 'Gurugram، الهند',
    primary: false,
    summary: 'هندسة خلفية بدون خادم وقائمة على الأحداث على AWS.',
    focus: [
      'بنيت خلفية بدون خادم وقائمة على الأحداث باستخدام AWS Lambda و EventBridge و S3 تعالج أكثر من 10,000 حدث يومياً، مما خفّض زمن الاستجابة بنسبة 30%.',
      'أتمتت خطوط ETL باستخدام AWS Glue و DynamoDB، مما قلّص جهد التسوية اليدوي للبيانات بنسبة 40%.',
      'حللت بيانات CloudWatch لتحديد اختناقات خط الأنابيب، مما خفّض متوسط وقت الاكتشاف من 90 إلى 15 دقيقة.',
      'كتبت اختبارات وحدة/تكامل بلغة تغطية 90% عبر أكثر من 12 إصداراً دون تراجعات حرجة.',
    ],
  },
  {
    id: 'ihfc',
    role: 'متدربة ابتكار تقني',
    organization: 'IHFC – Technology Innovation Hub, IIT Delhi',
    period: '1 يونيو 2024 – 31 أغسطس 2024',
    location: 'الهند',
    summary:
      'برنامج تدريب عبر الدفاع بالطائرات بدون طيار والزراعة الذكية والروبوتات وإنترنت الأشياء والابتكار التقني.',
    focus: ['الدفاع بالطائرات بدون طيار', 'الزراعة الذكية', 'الروبوتات', 'إنترنت الأشياء', 'الابتكار التقني'],
  },
];

export const LEADERSHIP: LeadershipRole[] = [
  { title: 'نائبة الرئيس', organization: 'Entrepreneurship Club, IIIT Sonepat' },
  { title: 'رئيسة', organization: 'CEM Photography Club, IIIT Sonepat' },
  { title: 'عضوة', organization: 'Google Developer Student Club (GDSC)' },
  { title: 'عضوة', organization: 'Indigo Squad, Mood Indigo, IIT Bombay' },
];

export const ADDITIONAL_EXPERIENCE: Experience[] = [];
export const VOLUNTEERING: Experience[] = [];

const projectArchitecture = [
  {
    id: 'scope',
    name: 'النطاق',
    description: 'تحديد المشكلة',
    detail: 'حددت متطلبات النظام والنطاق التقني للتطبيق.',
  },
  {
    id: 'build',
    name: 'البناء',
    description: 'التنفيذ',
    detail: 'بنيت خدمات خلفية و APIs وواجهات عميل عبر المكدس.',
  },
  {
    id: 'operate',
    name: 'التشغيل',
    description: 'التسليم',
    detail: 'نشرت واختبرت وقست الأداء في سير عمل موجه للإنتاج.',
  },
];

export const FEATURED_ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: 'cold-chain-freshness',
    number: '01',
    title: 'محرك مؤقت النضارة الديناميكي لسلسلة التبريد',
    slug: 'cold-chain-dynamic-freshness-timer-engine',
    year: '2025',
    category: 'Backend Systems',
    purpose: 'تتبع النضارة القائم على الأحداث لخدمات لوجستية بسلسلة التبريد.',
    overview:
      'نظام خلفية لتوقيت النضارة الديناميكي ضمن عمليات سلسلة التبريد في Amazon، مبني كجزء من بنية AWS قائمة على الأحداث.',
    problem: 'نوافذ نضارة سلسلة التبريد تحتاج توقيتاً موثوقاً قائماً على الأحداث عبر تدفقات حاويات موزعة.',
    approach:
      'نُفّذ كجزء من مكدس خلفية على AWS باستخدام Lambda و DynamoDB و EventBridge وأدوات ملاحظة داعمة.',
    implementation: [
      'معالجة خلفية قائمة على الأحداث لسير عمل مؤقت النضارة.',
      'AWS Lambda و DynamoDB لمنطق الخدمة ذات الحالة.',
      'تكامل EventBridge لتوجيه الأحداث الموزعة.',
      'مراقبة CloudWatch ورؤية تشغيلية.',
      'تنفيذ نمط عام: طُوّر هذا المشروع ضمن عمل هندسي خاص. يتوفر تنفيذ شخصي منفصل يعرض أنماط بنية قائمة على الأحداث ذات صلة علناً.',
    ],
    methods: ['بنية قائمة على الأحداث', 'خلفية بدون خادم'],
    models: [],
    datasets: [],
    technologies: ['Java', 'Python', 'AWS Lambda', 'DynamoDB', 'EventBridge', 'CloudWatch'],
    architecture: projectArchitecture,
    featured: true,
    reports: [{ label: 'تنفيذ النمط العام', url: 'https://github.com/whyzohra/eventbridge-automation-pipeline' }],
  },
  {
    id: 'container-state-resolution',
    number: '02',
    title: 'محرك حل حالة الحاوية ومعالجة الانحرافات',
    slug: 'container-state-resolution-deviation-processing',
    year: '2025',
    category: 'Backend Systems',
    purpose: 'حل حالة الحاوية ومعالجة الانحرافات التشغيلية.',
    overview: 'محرك خلفية لحل حالة الحاوية ومعالجة الانحرافات ضمن تدفقات عمل تشغيلية موزعة.',
    problem: 'يجب حل حالة الحاوية باتساق ومعالجة الانحرافات بموثوقية في الأنظمة الإنتاجية.',
    approach: 'بُني على خدمات AWS بدون خادم وبيانات مع بنية تحتية للمراقبة والاختبار للهندسة الموجهة للإنتاج.',
    implementation: [
      'سير عمل حل حالة الحاوية.',
      'خطوط معالجة الانحرافات.',
      'تكامل AWS Lambda و DynamoDB و EventBridge و AWS Glue.',
      'بنية تحتية للاختبار والمراقبة.',
      'تنفيذ نمط عام: طُوّر هذا المشروع ضمن عمل هندسي خاص. يتوفر تنفيذ شخصي منفصل يعرض أنماط المعالجة الموزعة وغير المتزامنة ذات صلة علناً.',
    ],
    methods: ['إدارة حالة موزعة', 'معالجة قائمة على الأحداث'],
    models: [],
    datasets: [],
    technologies: ['Java', 'Python', 'AWS Lambda', 'DynamoDB', 'EventBridge', 'AWS Glue', 'CloudWatch'],
    architecture: projectArchitecture,
    featured: true,
    reports: [{ label: 'تنفيذ النمط العام', url: 'https://github.com/whyzohra/distributed-task-orchestrator' }],
  },
  {
    id: 'sentinel-iot',
    number: '03',
    title: 'SENTINELIOT',
    slug: 'sentinel-iot',
    year: '2026',
    category: 'Systems Engineering',
    purpose: 'مختبر عمليات أمنية محلي وخط أنابيب لمراقبة القياس عن بعد لبيئات OT/ICS المحاكاة.',
    overview:
      'مختبر معياري لعمليات أمن بيئات OT/ICS يحاكي القياس الصناعي عن بعد وفق نموذج بيردو (Purdue)، ويقيّم قواعد كشف التهديدات الحتمية، ويربط التنبيهات بـ MITRE ATT&CK، ويحسب مخاطر قابلة للتفسير مع لوحة تحكم SOC.',
    problem:
      'تجمع أنظمة التحكم الصناعية بين وحدات التحكم القديمة والشبكات التشغيلية حيث يعد اختبار المراقبة الأمنية والاستجابة للحوادث على المعدات الحية أمراً غير آمن وغير عملي.',
    approach:
      'بناء خط أنابيب محاكاة محلي مع مخططات موحدة، وكشف التسلل القائم على القواعد، وتطبيع سجلات FortiGate، وتخطيط MITRE ATT&CK، وتسجيل المخاطر، ولوحة SOC تفاعلية بـ React.',
    implementation: [
      'توليد قياس صناعي حتمي تركيبي لأصول PLC و HMI و SCADA عبر طبقات شبكة نموذج بيردو.',
      'هندسة قواعد كشف حتمية (DET-001–007) للاستطلاع، والقوة الغاشمة، والوصول غير المصرح، ودفقات المرور.',
      'ربط التنبيهات الأمنية بتكتيكات وتقنيات MITRE ATT&CK مع إسناد شفاف للأدلة.',
      'تنفيذ تسجيل مخاطر قابل للتفسير متعدد العوامل يقيّم الشدة وأهمية الأصول وثقة الكشف.',
      'إنشاء إدارة حوادث بـ SQLite لتتبع الجداول الزمنية وملاحظات المحلل ومسارات التدقيق وسيناريوهات الاستجابة.',
      'بناء لوحة تحكم SOC تفاعلية بـ React/TypeScript وواجهة برمجة تطبيقات للفحص وفرز التنبيهات.',
    ],
    methods: ['مراقبة أمان OT', 'كشف التسلل', 'تخطيط MITRE ATT&CK', 'نمذجة المخاطر', 'الاستجابة للحوادث'],
    models: ['Isolation Forest (كشف الشذوذ الاختياري)'],
    datasets: ['قياسات OT صناعية تركيبية', 'سجلات FortiGate'],
    technologies: ['Python', 'SQLite', 'React', 'TypeScript', 'FastAPI', 'MITRE ATT&CK', 'AWS CDK', 'Scikit-learn'],
    architecture: projectArchitecture,
    featured: true,
    github: 'https://github.com/whyzohra/SentineIoT',
  },
  {
    id: 'drone-orchard',
    number: '04',
    title: 'نظام ذكي بالطائرات بدون طيار لإدارة بساتين التفاح',
    slug: 'drone-apple-orchard-management',
    category: 'Computer Vision / 3D',
    purpose: 'نظام ذكي بالطائرات بدون طيار لإدارة البساتين.',
    overview: 'نظام ذكي بالطائرات بدون طيار لإدارة بساتين التفاح، يجمع بين الاستشعار والبرمجيات لرؤية تشغيلية.',
    problem: 'إدارة البساتين تستفيد من الاستشعار الجوي والتحليل الذكي لظروف الحقل.',
    approach: 'تصميم نظام يجمع عمليات الطائرات بدون طيار مع سير عمل تحليل مدفوع بالبرمجيات.',
    implementation: ['نظام إدارة بساتين بالطائرات بدون طيار.'],
    methods: ['أنظمة ذكية', 'استشعار جوي'],
    models: [],
    datasets: [],
    technologies: ['Python', 'C++'],
    architecture: projectArchitecture,
    featured: true,
  },
  {
    id: 'autonomous-vehicle-detection',
    number: '05',
    title: 'كشف المركبات المستقلة / الأجسام',
    slug: 'autonomous-vehicle-object-detection',
    category: 'Computer Vision / 3D',
    purpose: 'عمل كشف أجسام في سياق مركبة مستقلة.',
    overview: 'عمل كشف أجسام وإدراك متعلق بأنظمة المركبات المستقلة.',
    problem: 'كشف الأجسام الموثوق متطلب أساسي لمكدسات إدراك المركبات المستقلة.',
    approach: 'سير عمل رؤية حاسوبية وكشف مطبّق على سيناريوهات القيادة المستقلة.',
    implementation: ['كشف أجسام لسيناريوهات مركبة مستقلة.'],
    methods: ['رؤية حاسوبية', 'كشف أجسام'],
    models: [],
    datasets: [],
    technologies: ['Python', 'C++'],
    architecture: projectArchitecture,
    featured: true,
  },
  {
    id: 'meetmind-ai',
    number: '06',
    title: 'MEETMIND AI',
    slug: 'meetmind-ai',
    year: '2025',
    category: 'Full-Stack Application',
    purpose: 'منصة اجتماعات مدعومة بالذكاء الاصطناعي مع ملخصات تلقائية وأسئلة وأجوبة.',
    overview:
      'بنيت منصة اجتماعات باستخدام FastAPI و React و Next.js مع ملخصات اجتماعات مدعومة بـ OpenAI و REST APIs موثقة وطبقة استرجاع معلومات.',
    problem: 'متابعة الاجتماعات واسترجاع المعرفة تستغرق وقتاً دون ملخصات منظمة وسياق قابل للبحث.',
    approach: 'جمعت خلفية FastAPI وواجهة React/Next.js وتكامل OpenAI API ونشر GitHub Actions / Vercel.',
    implementation: [
      'بنيت منصة اجتماعات باستخدام FastAPI و React و Next.js مع ملخصات اجتماعات مدعومة بـ OpenAI.',
      'وفّرت نحو 15 دقيقة لكل اجتماع لـ 9 مستخدمين.',
      'صممت REST APIs موثقة وطبقة استرجاع معلومات.',
      'حسّنت صلة الأسئلة والأجوبة بنسبة 25% عبر هندسة المطالبات.',
    ],
    methods: ['تصميم REST API', 'استرجاع المعلومات', 'هندسة المطالبات'],
    models: ['OpenAI API'],
    datasets: [],
    technologies: ['FastAPI', 'React', 'Next.js', 'TypeScript', 'OpenAI API', 'REST', 'GitHub Actions', 'Vercel'],
    architecture: projectArchitecture,
    featured: true,
    github: 'https://github.com/whyzohra/meetmind-ai',
  },
  {
    id: 'atlas-traffic',
    number: '07',
    title: 'ATLAS – منصة ذكاء حركة المرور',
    slug: 'atlas-traffic-intelligence-platform',
    year: '2025',
    category: 'Machine Learning Project',
    purpose: 'منصة ذكاء حركة مرور مع لوحات معلومات مدعومة بالتنبؤ.',
    overview:
      'صممت REST/GraphQL API باستخدام PostgreSQL، وبنيت لوحات React/Next.js ودمجت نموذج تنبؤ حركة مرور مفتوح المصدر كطبقة بيانات خلفية.',
    problem: 'عمليات حركة المرور تحتاج لوحات سريعة ورؤية تنبؤية مدعومة بطبقة بيانات و API موثوقة.',
    approach: 'جمعت PostgreSQL و GraphQL ولوحات React/Next.js ونموذج PyTorch للتنبؤ بالحركة مع تسليم واجهة يركز على الأداء.',
    implementation: [
      'صممت REST/GraphQL API باستخدام PostgreSQL.',
      'بنيت لوحات React/Next.js عبر أكثر من 100 مسار.',
      'خفّضت وقت تحميل اللوحة بنسبة 45%.',
      'دمجت نموذج تنبؤ حركة مرور مفتوح المصدر كطبقة بيانات خلفية.',
      'حققت درجة F1 بقيمة 0.697.',
    ],
    methods: ['تصميم API', 'هندسة لوحات المعلومات', 'تكامل النماذج'],
    models: ['نموذج تنبؤ حركة مرور مفتوح المصدر'],
    datasets: [],
    technologies: ['Python', 'PyTorch', 'GraphQL', 'PostgreSQL', 'React', 'Next.js'],
    architecture: projectArchitecture,
    metrics: [{ label: 'درجة F1', value: '0.697' }],
    featured: true,
  },
  {
    id: 'smart-expense-tracker-api',
    number: '08',
    title: 'SMART EXPENSE TRACKER API',
    slug: 'smart-expense-tracker-api',
    year: '2026',
    category: 'Backend Systems',
    purpose: 'REST API لإدارة النفقات الشخصية.',
    overview: 'Spring Boot 3 REST API لإدارة النفقات الشخصية مبني بـ Java 21.',
    problem: 'تتبع النفقات الشخصية يحتاج API بسيط وموثوق لإدارة مالية يومية.',
    approach: 'بنيت خلفية Java 21 Spring Boot 3 تركز على إدارة نفقات شخصية عبر REST.',
    implementation: ['REST API لإدارة النفقات الشخصية.', 'خلفية Spring Boot 3 و Java 21.'],
    methods: ['تصميم REST API', 'هندسة الخلفية'],
    models: [],
    datasets: [],
    technologies: ['Spring Boot 3', 'Java 21', 'REST API'],
    architecture: projectArchitecture,
    featured: true,
    github: 'https://github.com/whyzohra/smart-expense-tracker-api',
  },
  {
    id: 'booking-api',
    number: '09',
    title: 'BOOKINGAPI',
    slug: 'booking-api',
    year: '2026',
    category: 'Backend Systems',
    purpose: 'واجهة برمجة تطبيقات REST إنتاجية لحجز المواعيد مع التحكم في التزامن وتحديثات فورية.',
    overview:
      'واجهة برمجة تطبيقات REST لحجز المواعيد قوية ومبنية بـ TypeScript و NestJS، وتتميز بالتحكم في تزامن PostgreSQL لمنع الحجز المزدوج، ومعاملات ذرية عبر Prisma ORM، وبث أحداث Socket.IO في الوقت الفعلي.',
    problem:
      'يمكن أن تؤدي طلبات الحجز المتزامنة لنفس الفترات إلى حجز مزدوج وتضارب في البيانات دون تحكم صارم على مستوى قاعدة البيانات.',
    approach:
      'تصميم مسار حجز ذري باستخدام معاملات Prisma التفاعلية وفهرس فريد جزئي في PostgreSQL، مع Socket.IO لمزامنة حالة العميل فورياً.',
    implementation: [
      'هندسة مسارات الحجز الذرية مع التحكم في التزامن باستخدام فهارس PostgreSQL الجزئية الفريدة.',
      'تكامل Prisma ORM مع معاملات تفاعلية لضمان الاتساق عبر حجز الفترات وإلغائها.',
      'بناء طبقة إشعارات في الوقت الفعلي تبث أحداث booking.created و booking.cancelled عبر Socket.IO.',
      'تنفيذ تحقق صارم من الحمولات باستخدام DTOs و class-validator وتوثيق تفاعلي بـ Swagger/OpenAPI.',
      'إنشاء مجموعات اختبارات آلية شاملة واختبارات وحدة باستخدام Jest و Supertest.',
    ],
    methods: ['التحكم في التزامن', 'المعاملات الذرية', 'تصميم REST API', 'WebSockets في الوقت الفعلي'],
    models: [],
    datasets: [],
    technologies: ['TypeScript', 'NestJS', 'PostgreSQL', 'Prisma ORM', 'Socket.IO', 'Swagger/OpenAPI', 'Jest'],
    architecture: projectArchitecture,
    featured: true,
    github: 'https://github.com/whyzohra/BookingAPI',
  },
];

export const SECONDARY_PROJECT_ARCHIVE: ArchiveProject[] = [
  {
    slug: 'cold-chain-dynamic-freshness-timer-engine',
    title: 'محرك مؤقت النضارة الديناميكي لسلسلة التبريد',
    domain: 'Backend / AWS',
    summary: 'تتبع نضارة قائم على الأحداث لخدمات لوجستية بسلسلة التبريد على AWS.',
    implementation: [
      'معالجة خلفية قائمة على الأحداث لسير عمل مؤقت النضارة.',
      'تكامل AWS Lambda و DynamoDB و EventBridge و CloudWatch.',
      'تنفيذ نمط عام: طُوّر هذا المشروع ضمن عمل هندسي خاص. يتوفر تنفيذ شخصي منفصل يعرض أنماط بنية قائمة على الأحداث ذات صلة علناً.',
    ],
    technologies: ['Java', 'Python', 'AWS Lambda', 'DynamoDB', 'EventBridge', 'CloudWatch'],
    report: { label: 'تنفيذ النمط العام', url: 'https://github.com/whyzohra/eventbridge-automation-pipeline' },
  },
  {
    slug: 'container-state-resolution-and-deviation-processing-engine',
    title: 'محرك حل حالة الحاوية ومعالجة الانحرافات',
    domain: 'Backend / distributed systems',
    summary: 'حل حالة الحاوية ومعالجة الانحرافات لسير العمل التشغيلي.',
    implementation: [
      'خطوط حل حالة الحاوية ومعالجة الانحرافات.',
      'AWS Lambda و DynamoDB و EventBridge و AWS Glue و CloudWatch.',
      'تنفيذ نمط عام: طُوّر هذا المشروع ضمن عمل هندسي خاص. يتوفر تنفيذ شخصي منفصل يعرض أنماط المعالجة الموزعة وغير المتزامنة ذات صلة علناً.',
    ],
    technologies: ['Java', 'Python', 'AWS Lambda', 'DynamoDB', 'EventBridge', 'AWS Glue'],
    report: { label: 'تنفيذ النمط العام', url: 'https://github.com/whyzohra/distributed-task-orchestrator' },
  },
  {
    slug: 'sentinel-iot',
    title: 'SentinelIoT',
    domain: 'Security operations / OT simulation',
    summary: 'مختبر عمليات أمنية محلي وخط أنابيب للقياس عن بعد لبيئات OT/ICS المحاكاة.',
    implementation: [
      'توليد قياس صناعي حتمي تركيبي لأصول PLC و HMI و SCADA.',
      'قواعد كشف التسلل مع تخطيط MITRE ATT&CK وتسجيل مخاطر قابل للتفسير.',
      'إدارة حوادث بـ SQLite مع لوحة SOC تفاعلية بـ React/TypeScript وواجهة loopback API.',
    ],
    technologies: ['Python', 'SQLite', 'React', 'TypeScript', 'FastAPI', 'MITRE ATT&CK', 'AWS CDK'],
    github: 'https://github.com/whyzohra/SentineIoT',
  },
  {
    slug: 'drone-based-intelligent-system-for-apple-orchard-management',
    title: 'نظام ذكي بالطائرات بدون طيار لإدارة بساتين التفاح',
    domain: 'Intelligent systems / vision',
    summary: 'نظام ذكي بالطائرات بدون طيار لإدارة بساتين التفاح، يجمع الاستشعار والبرمجيات لرؤية تشغيلية.',
    implementation: ['نظام إدارة بساتين بالطائرات بدون طيار.'],
    technologies: ['Python', 'C++'],
  },
  {
    slug: 'autonomous-vehicle-object-detection',
    title: 'كشف المركبات المستقلة / الأجسام',
    domain: 'Computer vision / robotics',
    summary: 'عمل كشف أجسام وإدراك متعلق بأنظمة المركبات المستقلة.',
    implementation: ['كشف أجسام لسيناريوهات مركبة مستقلة.'],
    technologies: ['Python', 'C++'],
  },
  {
    slug: 'meetmind-ai',
    title: 'MeetMind AI',
    domain: 'Full-stack / AI application',
    summary: 'منصة اجتماعات باستخدام FastAPI و React و Next.js مع ملخصات مدعومة بـ OpenAI واسترجاع معلومات.',
    implementation: [
      'بنيت REST APIs موثقة وطبقة استرجاع معلومات.',
      'حسّنت صلة الأسئلة والأجوبة بنسبة 25% عبر هندسة المطالبات.',
    ],
    technologies: ['FastAPI', 'React', 'Next.js', 'TypeScript', 'OpenAI API'],
    github: 'https://github.com/whyzohra/meetmind-ai',
  },
  {
    slug: 'atlas-traffic-intelligence-platform',
    title: 'Atlas – منصة ذكاء حركة المرور',
    domain: 'Data / ML platform',
    summary: 'منصة ذكاء حركة مرور مع APIs مدعومة بـ PostgreSQL ولوحات React/Next.js ونموذج تنبؤ مدمج.',
    implementation: ['بنيت REST/GraphQL APIs وأكثر من 100 مسار لوحة.', 'خفّضت وقت تحميل اللوحة بنسبة 45%.'],
    technologies: ['Python', 'PyTorch', 'GraphQL', 'PostgreSQL', 'React', 'Next.js'],
  },
  {
    slug: 'smart-expense-tracker-api',
    title: 'Smart Expense Tracker API',
    domain: 'Backend / REST API',
    summary: 'Spring Boot 3 REST API لإدارة النفقات الشخصية بـ Java 21.',
    implementation: ['REST API لإدارة النفقات الشخصية.', 'خلفية Java 21 و Spring Boot 3.'],
    technologies: ['Spring Boot 3', 'Java 21', 'REST API'],
    github: 'https://github.com/whyzohra/smart-expense-tracker-api',
  },
  {
    slug: 'booking-api',
    title: 'BookingAPI',
    domain: 'Backend / distributed systems',
    summary: 'واجهة برمجة تطبيقات REST إنتاجية لحجز المواعيد مع تحكم تزامن PostgreSQL وتحديثات فورية بـ Socket.IO.',
    implementation: [
      'مسارات حجز ذرية تمنع الحجز المزدوج باستخدام فهارس PostgreSQL الجزئية الفريدة.',
      'معاملات تفاعلية عبر Prisma ORM وتحقق صارم باستخدام class-validator.',
      'بث أحداث في الوقت الفعلي باستخدام Socket.IO وتوثيق تفاعلي بـ Swagger/OpenAPI.',
    ],
    technologies: ['TypeScript', 'NestJS', 'PostgreSQL', 'Prisma ORM', 'Socket.IO', 'Swagger/OpenAPI', 'Jest'],
    github: 'https://github.com/whyzohra/BookingAPI',
  },
];

export const ARCHIVE_PROJECT_DETAILS: Record<string, string[]> = {
  'محرك مؤقت النضارة الديناميكي لسلسلة التبريد': [
    'خلفية قائمة على الأحداث لتوقيت نضارة ديناميكي في لوجستيات سلسلة التبريد.',
    'مبني على AWS Lambda و DynamoDB و EventBridge و CloudWatch.',
    'تنفيذ نمط عام: طُوّر هذا المشروع ضمن عمل هندسي خاص. يتوفر تنفيذ شخصي منفصل يعرض أنماط بنية قائمة على الأحداث ذات صلة علناً على https://github.com/whyzohra/eventbridge-automation-pipeline.',
  ],
  'محرك حل حالة الحاوية ومعالجة الانحرافات': [
    'محرك خلفية لحل حالة الحاوية ومعالجة الانحرافات.',
    'مكدس AWS بدون خادم مع Glue ومراقبة وبنية تحتية للاختبار.',
    'تنفيذ نمط عام: طُوّر هذا المشروع ضمن عمل هندسي خاص. يتوفر تنفيذ شخصي منفصل يعرض أنماط المعالجة الموزعة وغير المتزامنة ذات صلة علناً على https://github.com/whyzohra/distributed-task-orchestrator.',
  ],
  'SentinelIoT': [
    'مختبر عمليات أمنية محلي لبيئات OT/ICS المحاكاة.',
    'كشف قواعد حتمي، وتخصيب MITRE ATT&CK، وتسجيل مخاطر قابل للتفسير.',
    'إدارة حوادث بـ SQLite ولوحة SOC تفاعلية بـ React/TypeScript.',
  ],
  'نظام ذكي بالطائرات بدون طيار لإدارة بساتين التفاح': ['نظام ذكي بالطائرات بدون طيار لإدارة بساتين التفاح.'],
  'كشف المركبات المستقلة / الأجسام': ['عمل كشف أجسام في سياق مركبة مستقلة.'],
  'MeetMind AI': [
    'بنيت منصة اجتماعات باستخدام FastAPI و React و Next.js مع ملخصات اجتماعات مدعومة بـ OpenAI.',
    'وفّرت نحو 15 دقيقة لكل اجتماع لـ 9 مستخدمين.',
    'صممت REST APIs موثقة وطبقة استرجاع معلومات مع أسئلة وأجوبة بهندسة مطالبات.',
  ],
  'Atlas – منصة ذكاء حركة المرور': [
    'صممت REST/GraphQL API باستخدام PostgreSQL مع لوحات React/Next.js عبر أكثر من 100 مسار.',
    'دمجت نموذج تنبؤ حركة مرور مفتوح المصدر كطبقة بيانات خلفية.',
    'حققت درجة F1 بقيمة 0.697 وخفّضت وقت تحميل اللوحة بنسبة 45%.',
  ],
  'Smart Expense Tracker API': ['Spring Boot 3 REST API لإدارة النفقات الشخصية مبني بـ Java 21.'],
  'BookingAPI': [
    'واجهة برمجة تطبيقات REST لحجز المواعيد مبنية بـ NestJS و TypeScript و PostgreSQL.',
    'تحكم في التزامن لمنع الحجز المزدوج باستخدام فهارس فريدة جزئية ومعاملات ذرية بـ Prisma.',
    'بث أحداث في الوقت الفعلي عبر Socket.IO وتوثيق بـ Swagger/OpenAPI.',
  ],
};

export const ARCHIVE_PROJECT_DETAILS_BY_SLUG: Record<string, string[]> = Object.fromEntries(
  SECONDARY_PROJECT_ARCHIVE.map((project) => [
    project.slug,
    ARCHIVE_PROJECT_DETAILS[project.title] ?? project.implementation,
  ]),
);

export const ABOUT_CHRONOLOGY_ORDER = ['90ways', 'amazon', 'ihfc'] as const;

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'البرمجة التنافسية',
    detail: 'حل أكثر من 555 مسألة خوارزمية عبر LeetCode (291) و CodeChef (264).',
  },
  {
    title: 'Guinness World Record',
    detail: 'شاركت في KANZ AI Hackathon، المعترف به رسمياً كأكبر هاكاثون AI في العالم.',
  },
  { title: 'LeetCode Knight', detail: 'رتبة Knight في البرمجة التنافسية على LeetCode.', url: 'https://leetcode.com/u/Zohra_10/' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  { category: 'البرمجة', items: ['Java', 'JavaScript/TypeScript', 'Python', 'C++', 'C#', 'SQL'] },
  {
    category: 'هندسة البرمجيات',
    items: ['OOP', 'MVC', 'Design Patterns', 'SOLID', 'Data Structures & Algorithms', 'System Design', 'REST APIs'],
  },
  {
    category: 'قواعد البيانات والشبكات',
    items: ['PostgreSQL', 'MySQL', 'RDBMS', 'TCP/IP', 'HTTP/HTTPS', 'Computer Networks'],
  },
  {
    category: 'الخلفية والسحابة',
    items: ['Spring Boot', 'AWS Lambda', 'EventBridge', 'S3', 'Glue', 'CloudWatch', 'DynamoDB'],
  },
  { category: 'الواجهة والأدوات', items: ['React', 'Next.js', 'Git', 'GitHub', 'CI/CD'] },
  {
    category: 'الذكاء الاصطناعي',
    items: ['OpenAI API', 'PyTorch', 'AI-assisted development', 'Claude', 'Codex', 'Gemini'],
  },
  {
    category: 'الأمن السيبراني (تركيز أكاديمي — ماجستير تنفيذي، جامعة الملك عبد العزيز)',
    items: [
      'الأنظمة الآمنة',
      'المخاطر الرقمية والحوكمة',
      'ممارسات الأمان التطبيقية',
      'أساسيات أمان الشبكات',
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  { title: 'FCA – Fortinet Certified Associate', issuer: 'Fortinet', category: 'professional', group: 'Cybersecurity', completionStatus: 'completed', source: 'Explicit user confirmation' },
  { title: 'Fortinet NSE 1 Certified in Cybersecurity', issuer: 'Fortinet', category: 'professional', group: 'Cybersecurity', issued: 'September 2026', expires: 'September 2028', credentialId: '1640751886ZA', completionStatus: 'completed', source: 'LinkedIn profile' },
  { title: 'Fortinet NSE 2 Certified in Cybersecurity', issuer: 'Fortinet', category: 'professional', group: 'Cybersecurity', issued: 'November 2026', expires: 'November 2028', credentialId: '5322581431ZA', completionStatus: 'completed', source: 'LinkedIn profile' },
  { title: 'Additional Fortinet NSE credential(s) — title(s) and count require confirmation', issuer: 'Fortinet', category: 'professional', group: 'Cybersecurity', completionStatus: 'completed', source: 'Explicit user confirmation; individual entries not found in accessible profile data' },
  { title: 'Microsoft professional certification(s) — title(s) and count require confirmation', issuer: 'Microsoft', category: 'professional', group: 'Technology', completionStatus: 'completed', source: 'Explicit user confirmation; individual entries not found in accessible profile data' },
  { title: 'Defend against cyberthreats with Microsoft Defender XDR', issuer: 'Microsoft', category: 'course', group: 'Cybersecurity', issued: 'October 2026', credentialId: '9690355315667B96', completionStatus: 'completed', source: 'LinkedIn profile' },
  { title: 'KAUST Academy Artificial Intelligence Specialization', issuer: 'KAUST Academy', category: 'academic', group: 'Artificial Intelligence', completionStatus: 'requires-confirmation', source: 'Requested recovery; no matching credential record found in accessible sources' },
  { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', category: 'professional', group: 'Cloud', issued: 'July 2026', completionStatus: 'completed', source: 'Portfolio data' },
  { title: 'Oracle Database SQL Certified Associate 1Z0-071', issuer: 'Udemy', category: 'course', group: 'Databases', issued: 'September 2024', completionStatus: 'completed', source: 'LinkedIn profile' },
  {
    title: 'Microsoft Power BI Data Analyst Specialization',
    issuer: 'Microsoft',
    category: 'academic',
    group: 'Data',
    issued: 'يوليو 2024',
    credentialId: 'E9FAH6XDP97F',
    completionStatus: 'completed',
    source: 'LinkedIn profile',
  },
  {
    title: 'JPMorgan Chase & Co. – Cybersecurity Job Simulation',
    issuer: 'Forage',
    category: 'simulation',
    group: 'Cybersecurity',
    issued: 'سبتمبر 2024',
    credentialId: 'FS2yi4nA2os7QBfqC',
    completionStatus: 'completed',
    source: 'LinkedIn profile',
  },
  { title: 'Google Project Management', issuer: 'Coursera', category: 'course', group: 'Professional', credentialId: '3TU9Q8A6V3KD', completionStatus: 'completed', source: 'Portfolio data' },
  {
    title: 'The Data Science Course: Complete Data Science Bootcamp 2024',
    issuer: 'Udemy',
    category: 'course',
    completionStatus: 'completed',
    source: 'Portfolio data',
    group: 'Data',
    issued: 'فبراير 2024',
  },
  {
    title: 'Google Cybersecurity Certifications',
    issuer: 'Coursera',
    category: 'professional',
    group: 'Cybersecurity',
    issued: 'أكتوبر 2023',
    credentialId: '2LGDXS8NHPEA',
    completionStatus: 'completed',
    source: 'LinkedIn profile',
  },
  {
    title: 'Google Certified Fundamentals of Digital Marketing',
    issuer: 'Google Digital Garage',
    category: 'course',
    group: 'Professional',
    issued: 'يوليو 2022',
    credentialId: 'KDY 4LN AJ9',
    completionStatus: 'completed',
    source: 'Portfolio data',
  },
];

export const FULL_TECHNICAL_INDEX: SkillCategory[] = SKILL_CATEGORIES;
export const NOTE_ARTICLES: NoteArticle[] = [];
